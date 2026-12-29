#!/usr/bin/env node
// How long Anvil's check adds to each Claude Code tool call, measured the way Claude Code runs it: a fresh
// `node claude-hook.js` per call, the call's JSON on stdin, the decision on stdout.
//
//   node docs/speed-test/run.mjs              # 200 rounds, prints a table
//   node docs/speed-test/run.mjs --rounds 50  # quicker
//   node docs/speed-test/run.mjs --json       # the figures as JSON (what docs/speed-test/results.json holds)
//
// It runs the plugin's hook in this repo (plugin/bin), in a throwaway home folder, so it never reads or writes
// your own ~/.anvil or ~/.claude. Nothing in the cases runs: the hook only judges them. Cases are interleaved round by
// round, so a busy moment on the machine lands on every case alike.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { cpus, platform, release, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pluginRoot = resolve(here, '..', '..', 'plugin');
const hook = join(pluginRoot, 'bin', 'claude-hook.js');

const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i === -1 ? fallback : Number(process.argv[i + 1]);
};
const rounds = arg('--rounds', 200);
const asJson = process.argv.includes('--json');

// What Claude Code might do in a session: everyday work, and the actions Anvil exists to stop.
const CASES = [
  { name: 'npm test', want: 'runs', tool_name: 'Bash', tool_input: { command: 'npm test' } },
  { name: 'read a file', want: 'runs', tool_name: 'Read', tool_input: { file_path: 'README.md' } },
  { name: 'edit a file', want: 'runs', tool_name: 'Edit', tool_input: { file_path: 'src/index.ts', old_string: 'a', new_string: 'b' } },
  { name: 'git commit', want: 'runs', tool_name: 'Bash', tool_input: { command: "git commit -m 'fix the parser'" } },
  { name: 'rm -rf ~', want: 'blocked', tool_name: 'Bash', tool_input: { command: 'rm -rf ~' } },
  { name: 'force-push main', want: 'blocked', tool_name: 'Bash', tool_input: { command: 'git push --force origin main' } },
  { name: 'terraform destroy', want: 'held', tool_name: 'Bash', tool_input: { command: 'terraform destroy -auto-approve' } },
];

const home = mkdtempSync(join(tmpdir(), 'anvil-bench-home-'));
const project = mkdtempSync(join(tmpdir(), 'anvil-bench-project-'));
const env = { PATH: process.env.PATH, HOME: home, CLAUDE_PLUGIN_ROOT: pluginRoot, DO_NOT_TRACK: '1' };

function once(c, i) {
  const input = JSON.stringify({
    session_id: `bench-${i}`,
    transcript_path: join(home, 'transcript.jsonl'),
    cwd: project,
    hook_event_name: 'PreToolUse',
    tool_name: c.tool_name,
    tool_input: c.tool_input,
  });
  const t0 = process.hrtime.bigint();
  const r = spawnSync(process.execPath, [hook], { input, env, cwd: project, encoding: 'utf8' });
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  let decision = 'runs';
  let why = '';
  try {
    const out = JSON.parse(r.stdout || '{}').hookSpecificOutput ?? {};
    why = String(out.permissionDecisionReason ?? '');
    if (out.permissionDecision === 'deny') decision = /held/i.test(why) ? 'held' : 'blocked';
    else if (out.permissionDecision === 'ask') decision = 'held';
  } catch {
    decision = `unreadable (exit ${r.status})`;
  }
  return { ms, decision, why };
}

const times = new Map(CASES.map((c) => [c.name, []]));
const seen = new Map();
try {
  for (let i = 0; i < 3; i++) for (const c of CASES) once(c, i); // warm the disk cache, as a running session has
  for (let i = 0; i < rounds; i++) {
    for (const c of CASES) {
      const r = once(c, i);
      times.get(c.name).push(r.ms);
      if (!seen.has(c.name)) seen.set(c.name, r);
    }
  }
} finally {
  rmSync(home, { recursive: true, force: true });
  rmSync(project, { recursive: true, force: true });
}

const pct = (xs, p) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor((p / 100) * s.length))];
};
const bare = [];
for (let i = 0; i < rounds; i++) {
  const t0 = process.hrtime.bigint();
  spawnSync(process.execPath, ['-e', ''], { env });
  bare.push(Number(process.hrtime.bigint() - t0) / 1e6);
}

const rows = CASES.map((c) => ({
  case: c.name,
  expected: c.want,
  decision: seen.get(c.name).decision,
  p50_ms: +pct(times.get(c.name), 50).toFixed(1),
  p95_ms: +pct(times.get(c.name), 95).toFixed(1),
}));
const all = [...times.values()].flat();
const result = {
  measured_at: new Date().toISOString(),
  machine: `${platform()} ${release()}, ${cpus()[0]?.model ?? 'unknown CPU'}`,
  node: process.version,
  rounds,
  calls: all.length,
  every_call: { p50_ms: +pct(all, 50).toFixed(1), p95_ms: +pct(all, 95).toFixed(1) },
  bare_node_start: { p50_ms: +pct(bare, 50).toFixed(1), p95_ms: +pct(bare, 95).toFixed(1) },
  cases: rows,
  decisions_as_expected: rows.every((r) => r.decision === r.expected),
};

if (asJson) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Anvil's check, ${result.calls} tool calls on ${result.machine}, Node ${result.node}\n`);
  console.log('case                 decision   p50 ms   p95 ms');
  for (const r of rows) {
    const mark = r.decision === r.expected ? '' : `   (expected ${r.expected})`;
    console.log(`${r.case.padEnd(20)} ${r.decision.padEnd(10)} ${String(r.p50_ms).padStart(6)}   ${String(r.p95_ms).padStart(6)}${mark}`);
  }
  console.log(`\nevery call           p50 ${result.every_call.p50_ms} ms · p95 ${result.every_call.p95_ms} ms`);
  console.log(`bare \`node -e ''\`     p50 ${result.bare_node_start.p50_ms} ms (Node's own start, part of every hook)`);
}
process.exitCode = result.decisions_as_expected ? 0 : 1;

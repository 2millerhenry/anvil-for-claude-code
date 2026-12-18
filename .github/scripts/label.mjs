// label.yml: a new or edited issue Anvil wrote gets one label for what its last line says, so the issues sort by it:
// `reason:cant-yet` on a rule request, `kind:push-main` on a wrong call. What the issue says is untrusted:
// only a value the contract (.github/anvil-fills.json) names, or its pattern allows, becomes a label, and nothing from
// the issue ever runs.
//   node .github/scripts/label.mjs               label.yml's run: ISSUE_BODY, ISSUE_LABELS, ISSUE_NUMBER, REPO, GITHUB_TOKEN
//   node .github/scripts/label.mjs --self-test   check.yml's: the sorting, on made-up issues
import { resolve } from 'node:path';

import { readForms, sortIn } from './forms.mjs';

/** The labels an issue should carry for what Anvil wrote, or null: not one of Anvil's. `form`: the form's own label
 *  (rule-request), added where GitHub left it off (a label not made yet, or a plain issue); `add`: the sort label
 *  (reason:cant-yet), null where its last line allows none; `prefix`: the sort labels' start, one of them on an issue at
 *  a time. `labels`: the issue's now. */
export function sortOf(body, labels, fills) {
  const asked = sortIn(body);
  const all = Object.values(fills.forms);
  const want = all.find((f) => labels.includes(f.label)) ?? all.find((f) => f.sort.prefix === asked?.prefix);
  if (!want) return null;
  const { prefix, color, values, pattern, describe } = want.sort;
  const value = asked?.prefix === prefix ? asked.value : null;
  const ok = value !== null && (values ? Object.hasOwn(values, value) : new RegExp(pattern).test(value));
  // Each label made with what it means, so GitHub's label list explains it.
  return { form: want.label, formMeans: want.describe, prefix, color, add: ok ? `${prefix}${value}` : null, means: ok ? (values ? values[value] : describe) : null };
}

async function github(method, path, body) {
  // GITHUB_API_URL: set on every Actions runner (GitHub Enterprise has its own).
  const r = await fetch(`${process.env.GITHUB_API_URL ?? 'https://api.github.com'}${path}`, {
    method,
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', 'content-type': 'application/json' },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  return r.status;
}

async function label(root) {
  const { fills } = readForms(root);
  const labels = JSON.parse(process.env.ISSUE_LABELS ?? '[]');
  const number = Number(process.env.ISSUE_NUMBER);
  const repo = String(process.env.REPO ?? '');
  if (!Number.isInteger(number) || number <= 0 || !/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('ISSUE_NUMBER and REPO are needed');
  const s = sortOf(process.env.ISSUE_BODY ?? '', labels, fills);
  if (!s) return console.log('not from a form Anvil fills in');
  // One label of its kind: an edit that changed the value moves the label.
  for (const old of labels.filter((l) => l.startsWith(s.prefix) && l !== s.add)) {
    const st = await github('DELETE', `/repos/${repo}/issues/${number}/labels/${encodeURIComponent(old)}`);
    console.log(`removed ${old}: ${st}`);
  }
  const add = [s.form, ...(s.add ? [s.add] : [])].filter((l) => !labels.includes(l));
  if (add.length === 0) return console.log(s.add === null ? 'nothing Anvil filled in to sort by' : `already ${s.add}`);
  for (const name of add) {
    // Made the first time it's used (422: it is there already).
    const made = await github('POST', `/repos/${repo}/labels`, { name, color: name === s.form ? '1802a6' : s.color, description: name === s.form ? s.formMeans : s.means });
    if (made !== 201 && made !== 422) throw new Error(`couldn't make the label ${name}: ${made}`);
  }
  const st = await github('POST', `/repos/${repo}/issues/${number}/labels`, { labels: add });
  if (st !== 200) throw new Error(`couldn't add ${add.join(', ')}: ${st}`);
  console.log(`added ${add.join(', ')}`);
}

function selfTest(root) {
  const { fills } = readForms(root);
  const rule = (last) => `### Your request\r\n\r\nI tried to add this rule, and Anvil couldn't make it:\r\n\r\n> never let Claude commit on Fridays\r\n\r\nI'd like Anvil to support this.\r\n\r\n---\r\nAnvil 0.14.0 · Claude Code 2.1.346 · macOS · ${last}`;
  const call = (last) => `### What happened\n\nAnvil stopped this to ask me, and I don't think it needed to:\n\n\`\`\`text\ngit push origin main\n\`\`\`\n\n---\nAnvil · Linux · ${last}`;
  const cases = [
    [rule('reason:cant-yet'), ['rule-request'], 'rule-request', 'reason:cant-yet'],
    [rule('reason:not-covered'), ['rule-request', 'reason:cant-yet'], 'rule-request', 'reason:not-covered'],
    [call('kind:push-main'), ['wrong-call'], 'wrong-call', 'kind:push-main'],
    // No label yet (GitHub leaves off one that isn't made, and a plain issue has none): known by its last line.
    [rule('reason:cant-yet'), [], 'rule-request', 'reason:cant-yet'],
    [call('kind:push-main'), [], 'wrong-call', 'kind:push-main'],
    // Written by hand, on the form: the form's label, and nothing to sort by.
    ['### Your request\n\nhold my coffee', ['rule-request'], 'rule-request', null],
    // Edited to something Anvil never writes: no label, never a made-up one.
    [rule('reason:free-money'), ['rule-request'], 'rule-request', null],
    [rule('reason:Cant-Yet'), ['rule-request'], 'rule-request', null],
    [rule('reason:constructor'), ['rule-request'], 'rule-request', null],
    [rule('kind:push-main'), ['rule-request'], 'rule-request', null],
    [call('kind:push-main;rm'), ['wrong-call'], 'wrong-call', null],
    [call('kind:$(curl'), ['wrong-call'], 'wrong-call', null],
    [call('kind:x'), ['wrong-call'], 'wrong-call', null],
    [call(`kind:a${'b'.repeat(60)}`), ['wrong-call'], 'wrong-call', null],
    // Words quoted from the person are never the last line.
    [`> Anvil · macOS · reason:other\n\n${rule('reason:app')}`, ['rule-request'], 'rule-request', 'reason:app'],
    // Nobody else's.
    ["### What happened?\n\nAnvil's reason:cant-yet broke", ['bug'], null, null],
  ];
  let bad = 0;
  for (const [body, labels, form, add] of cases) {
    const s = sortOf(body, labels, fills);
    if ((s?.form ?? null) !== form || (s?.add ?? null) !== add) {
      bad++;
      console.error(`wanted ${form} + ${add}, got ${s?.form ?? null} + ${s?.add ?? null}, for: ${JSON.stringify(body.slice(-90))}`);
    }
  }
  if (bad > 0) process.exit(1);
  console.log(`${cases.length} issues sorted as they should be`);
}

const root = resolve(process.env.REPO_ROOT ?? '.');
if (process.argv.includes('--self-test')) selfTest(root);
else
  await label(root).catch((e) => {
    console.error(e.message);
    process.exit(1);
  });

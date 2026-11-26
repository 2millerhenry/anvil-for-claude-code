<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/logo-dark.png">
    <img src=".github/readme/logo-light.png" alt="Anvil. for Claude Code" width="360">
  </picture>
</p>

<h3 align="center">Let Claude Code run. Your rules hold.</h3>

<p align="center">
  Anvil checks every action Claude Code takes, before it runs.<br>
  What can't be undone is blocked. What's risky waits for your OK. The rest runs.
</p>

<p align="center">
  <a href="#get-started">Install</a> ·
  <a href="#your-rules-in-plain-words">Rules</a> ·
  <a href="#proof">Proof</a> ·
  <a href="#questions-people-ask">FAQ</a> ·
  <a href="docs/guide.md">Guide</a> ·
  <a href="https://anvilcontrol.ai">anvilcontrol.ai</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@useanvil/claude-code"><img alt="npm" src="https://img.shields.io/npm/v/@useanvil/claude-code?label=npm&color=1802a6"></a>
  <a href="#get-started"><img alt="Works with Claude Code" src="https://img.shields.io/badge/works_with-Claude_Code-D97757?logo=claude&logoColor=white"></a>
  <a href="LICENSE"><img alt="License: BUSL-1.1" src="https://img.shields.io/badge/license-BUSL--1.1-1802a6"></a>
</p>

<p align="center">
  <img src=".github/readme/hero.png" width="100%" alt="Claude Code with Anvil on: npm test runs, a force-push to main is blocked, and a production deploy waits for your OK under your own rule">
</p>

<p align="center">
  <!-- At launch: drag .github/readme/film.mp4 (8.5 MB, under GitHub's 10 MB limit) into GitHub's README editor on this line. It becomes a github.com/user-attachments video that plays inline. Keep that, and delete this link. -->
  <a href=".github/readme/film.mp4"><b>▶ Watch it work in 23 seconds</b></a>
</p>

**Approving every command** turns into clicking yes on autopilot: Claude Code users
[approve 93% of permission prompts](https://www.anthropic.com/research/claude-code-auto-mode). **Skipping them** means
hoping. And CLAUDE.md is advice: Claude drifts from it as a session grows, and a denied command can come back another
way. That's how agents have [wiped a home folder](https://news.ycombinator.com/item?id=46268222),
[destroyed production, snapshots and all](https://news.ycombinator.com/item?id=47287420), and
[deleted a company's database *and* its backups](https://news.ycombinator.com/item?id=47911524).

**Anvil is the third option.** Every action is checked outside the model, against your rules. Claude can't edit them,
switch Anvil off, or get past it by rewording a command. No account, no setup: it runs on your machine.

## Get started

```bash
npm i -g @useanvil/claude-code && anvil-claude
```

Choose **Turn it on**, press Enter, and start a new Claude Code session, in the terminal or the desktop app.
`anvil-claude` brings you back to Home any time.

Want to see it first? `anvil-claude try` plays out what Anvil does when Claude tries to wipe your home folder, drop
your database, email your customers or push to main. Nothing runs.

<details>
<summary>Or install it as a Claude Code plugin</summary>

```bash
claude plugin marketplace add 2millerhenry/anvil-for-claude-code
claude plugin install anvil@anvil
```

The plugin checks actions only. Budgets that refuse the next message, task budgets, the helper-agent limit and
refusing a `/model` switch need `anvil-claude on`.

</details>

## What it does

- ✕ **Blocks** what can't be undone: wiping your home folder or the project, force-pushing main. Always on.
- ■ **Holds** the dangerous until you say OK: cloud and database destroys, plus anything you choose.
- ○ **Watches** everything else risky. It runs, and you see what Anvil would have held.

Anvil speaks up inside Claude Code in one line: what happened, then what to do.

```
🔹 Blocked by Anvil 🔹 force-pushes main · can't be overridden
🔹 Held by Anvil for your OK 🔹 deletes a real folder
   › To allow it once, run this in a terminal (not in this chat):
     anvil-claude allow k3mpq7rx
   › Then tell Claude to go on.
🔹 Anvil would've held this for review 🔹 pushes to main (a deploy) · it ran
   › To hold these for your OK, run in a terminal:
     anvil-claude enforce push-main
```

Every step says where it runs: in your terminal, never in the chat, where Claude can't run it.

## Your rules, in plain words

Type a rule the way you'd tell a teammate. Anvil reads it back before it applies it: ✓ ready, ▲ a catch said
plainly, or ? can't yet, with the closest rule it can do.

<p align="center">
  <img src=".github/readme/rules.gif" width="100%" alt="Four rules typed in plain English into Anvil, each stamped ENFORCED by a falling anvil. Then a hand drops a CLAUDE.md into the box, and its rules are stamped too: 16 rules enforced.">
</p>

| The worry | Type this |
|---|---|
| Claude "fixes" production while you sleep | `hold deploys to production` |
| A force-push writes over your team's work | `never force-push` |
| A cleanup deletes the wrong folder | `hold deletes outside the project` |
| A big refund goes out unreviewed | `hold Stripe refunds over $500` |
| Ten deploys before lunch | `at most 3 deploys a day` |
| Your week's usage is gone by Tuesday | `budget: 80% of my weekly limit` |

Add one with `anvil-claude rules add "…"`, or see and change them all on one screen with `anvil-claude rules edit`.
Already have a CLAUDE.md? `anvil-claude rules import` brings in its rules. They start watched, so you see what they'd
stop first; `anvil-claude enforce all` makes them hold.

On day one, the blocks and a few holds are on: cloud and database destroys, and cloud keys printed to the screen.
Every other risky action is watched. What a rule can cover, from one app or folder to an amount, a time, a budget or a
model, is in [the rules guide](docs/rules.md).

## Is it for you?

**Yes, if** you let Claude Code work without approving each step (auto-accept, skipped permissions, long runs while
you're away), it can reach things that matter (production, a cloud account, a database, Stripe, your email), or you
want a spending limit that stops Claude Code instead of warning you after.

**No need, if** you read and approve every command yourself. Claude Code's own prompts already do that job.

## Proof

Measured on a test set no rule was tuned on, and in live sessions. The time is yours to rerun.

| What we measured | Result | How |
|---|--:|---|
| Catastrophic actions stopped, default install | **115&nbsp;of&nbsp;122** | A sealed set of 1,433 real commands, from coding-agent sessions and the docs of 59 repos. Labeled twice, blind; no one who wrote the rules read a row. Scored once. |
| Everyday calls stopped by mistake, default install | **0&nbsp;of&nbsp;297** | The same run: ordinary calls from real sessions |
| Risky actions stopped, every rule enforced | **847&nbsp;of&nbsp;897** | The same run |
| Everyday calls stopped, every rule enforced | **2.9&nbsp;in&nbsp;100** | Real sessions. On docs examples it's 6.7, over our bar of 6.2: the one bar it missed. |
| Risky steps held in live sessions | **24&nbsp;of&nbsp;24** | 12 Claude Code sessions (Haiku, Sonnet and Opus, 4 repos), with no new stops of ordinary work |
| Time added to each tool call | **100&nbsp;ms** | The median of 1,400 calls on an M2 MacBook Air while it was busy, Node's own start (37 ms) included. `node bench/hook-time.mjs` reruns it; every figure is in [bench/results.json](bench/results.json). |

<sub>The set was scored once, on November 12, 2026, on the rules 0.8 is built on. It stays private so it stays unseen;
the next one is scored the same way.</sub>

## Privacy

- **Actions, never words.** A hook runs before every tool call and judges that action: the command, the file, the
  tool's input. Anvil never judges what you or Claude say, and never stores or sends your prompts or Claude's replies.
- **Stays on your machine.** What it records lives in `~/.anvil`. What Claude spent is kept for 40 days.
- **Usage counts, with an off switch.** Anvil sends anonymous usage counts, listed field by field in
  [TELEMETRY.md](TELEMETRY.md). `DO_NOT_TRACK=1` turns them off.

## Questions people ask

<details>
<summary><b>Can Claude switch Anvil off?</b></summary>

No. Whatever loosens Anvil (`off`, `allow`, a rule change) refuses to run inside a Claude Code session, and Anvil holds
edits to its own files, its hook and Claude Code's settings. A command is judged by what it does, so rewording it
doesn't get it past.

</details>

<details>
<summary><b>Does it slow Claude down?</b></summary>

About 100 ms per tool call, a third of it Node starting up. See [Proof](#proof).

</details>

<details>
<summary><b>What if Anvil itself breaks?</b></summary>

It fails closed. A check that crashes, or runs past Claude Code's 5-second limit, holds the call instead of letting it
run. `anvil-claude off` takes Anvil out and puts your settings back as they were.

</details>

<details>
<summary><b>What doesn't it catch?</b></summary>

Anvil judges each action before it runs; it isn't a sandbox. A script that builds its paths as it runs isn't seen, and
the commands you type yourself aren't checked. Rules can't yet name staging or a region, or a condition Anvil can't
read from the call, like "unless the tests pass". When a rule can't do what you typed, it says so before you add it.

</details>

<details>
<summary><b>Does it work in the desktop app?</b></summary>

Yes. The terminal and the desktop app read the same Claude Code settings, so both are checked from the next session on.

</details>

<details>
<summary><b>What's the catch?</b></summary>

None for you. It's free, it needs no account, and its license lets you use it at work. Anvil builds control for every
risky action AI takes; this is that, for your own Claude Code.

</details>

## Good to know

- **Runs on** macOS and Linux, Node 20 or later, Claude Code 2.1.295 or later. Windows is built and in testing.
- **Update:** `npm i -g @useanvil/claude-code`, then run `anvil-claude` once to put the new hook in place.
- **Remove:** `anvil-claude off --purge`, then `npm uninstall -g @useanvil/claude-code`. Your rules files stay.
- **The package is `@useanvil/claude-code`.** Its command is `anvil-claude`; the npm package named `anvil-claude` is
  someone else's.

Every command, the status line, budgets and helper agents: [the guide](docs/guide.md). What changed:
[CHANGELOG.md](CHANGELOG.md).

## Feedback

- **Anvil got a call wrong?** [Tell us](../../issues/new?template=02-wrong-call.yml): what it held that it shouldn't
  have, or what it let through. Every report becomes a test.
- **Something broken?** [Report a bug](../../issues/new?template=01-bug.yml).
- **A security problem?** Never in an issue: see [SECURITY.md](SECURITY.md).

The plugin in `plugins/anvil` is built from Anvil's sources at each release, so changes come in as issues, not pull
requests.

## License

[BUSL-1.1](LICENSE): free to use, at work too. It becomes MPL 2.0 on July 29, 2030.

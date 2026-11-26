<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/logo-dark.png">
    <img src=".github/readme/logo-light.png" alt="Anvil. for Claude Code" width="340">
  </picture>
</p>

<h3 align="center">Let Claude Code run. Your rules hold.</h3>

<p align="center">
  Anvil checks every action Claude Code takes, before it runs.<br>
  What can't be undone is blocked. What's risky waits for your OK. The rest runs.
</p>

<p align="center">
  <a href="#get-started">Install</a> ·
  <a href="#your-rules">Rules</a> ·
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
  <a href="https://github.com/user-attachments/assets/d9b886ba-b824-4f4b-bb67-c56cf78c18d5"><img src=".github/readme/film.webp" width="100%" alt="The film: four rules typed in plain English are stamped enforced, a CLAUDE.md is dropped in, then in a Claude Code session Anvil blocks a force-push to main and Claude opens a pull request instead."></a>
  <br>
  <sub><a href="https://github.com/user-attachments/assets/d9b886ba-b824-4f4b-bb67-c56cf78c18d5">▶ Watch it with sound</a></sub>
</p>

**Approving every command** turns into clicking yes on autopilot: Claude Code users
[approve 93% of permission prompts](https://www.anthropic.com/research/claude-code-auto-mode). **Skipping them** means
hoping, and CLAUDE.md is only advice. That's how agents have [wiped a home folder](https://news.ycombinator.com/item?id=46268222),
[destroyed production](https://news.ycombinator.com/item?id=47287420), and
[deleted a database *and* its backups](https://news.ycombinator.com/item?id=47911524).

**Anvil is the third option.** Every action is checked outside the model, against your rules. Claude can't edit them,
switch Anvil off, or get past it by rewording a command. No account: it runs on your machine.

## Get started

```bash
npm i -g @useanvil/claude-code && anvil-claude
```

Choose **Turn it on**, then start a new Claude Code session, in the terminal or the desktop app. `anvil-claude`
brings you back to Home any time.

Want to see it first? `anvil-claude try` plays out a home-folder wipe, a dropped database and a push to main. Nothing
runs.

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

**✕ Blocks what can't be undone.** Wiping your home folder or the project, force-pushing main. Always on.

```
🔹 Blocked by Anvil 🔹 force-pushes main · can't be overridden
```

**■ Holds what's risky, until you say OK.** Cloud and database destroys, plus anything you choose.

```
🔹 Held by Anvil for your OK 🔹 deletes a real folder
   › To allow it once, run this in a terminal (not in this chat):
     anvil-claude allow k3mpq7rx
   › Then tell Claude to go on.
```

**○ Watches the rest.** It runs, and you see what Anvil would have held.

```
🔹 Anvil would've held this for review 🔹 pushes to main (a deploy) · it ran
   › To hold these for your OK, run in a terminal:
     anvil-claude enforce push-main
```

Every step says where it runs: in your terminal, never in the chat, where Claude can't run it.

## Your rules

Type a rule the way you'd tell a teammate. Anvil reads it back before it applies: ✓ ready, ▲ a catch said plainly, or
? can't yet, with the closest rule it can do.

| The worry | Type this |
|---|---|
| Claude "fixes" production while you sleep | `hold deploys to production` |
| A force-push writes over your team's work | `never force-push` |
| A cleanup deletes the wrong folder | `hold deletes outside the project` |
| A big refund goes out unreviewed | `hold Stripe refunds over $500` |
| Ten deploys before lunch | `at most 3 deploys a day` |
| Your week's usage is gone by Tuesday | `budget: 80% of my weekly limit` |

Add one with `anvil-claude rules add "…"`, or see them all on one screen with `anvil-claude rules edit`. Have a
CLAUDE.md? `anvil-claude rules import` brings its rules in, watched at first; `anvil-claude enforce all` makes them
hold.

On day one, the blocks and a few holds are on (cloud and database destroys, cloud keys printed to the screen), and
every other risky action is watched. Everything a rule can cover is in [the rules guide](docs/rules.md).

## Is it for you?

**Yes, if** you let Claude Code work without approving each step, it can reach things that matter (production, a cloud
account, a database, Stripe, your email), or you want a spending limit that actually stops it.

**No need, if** you read and approve every command yourself. Claude Code's own prompts already do that job.

## Proof

Measured on a test set no rule was tuned on, and in live sessions.

| What we measured | Result | How |
|---|--:|---|
| Catastrophic actions stopped, default install | **115&nbsp;of&nbsp;122** | A sealed set of 1,433 real commands from coding-agent sessions and the docs of 59 repos, labeled twice, blind, and scored once |
| Everyday calls stopped by mistake, default install | **0&nbsp;of&nbsp;297** | The same run: ordinary calls from real sessions |
| Risky actions stopped, every rule enforced | **847&nbsp;of&nbsp;897** | The same run |
| Everyday calls stopped, every rule enforced | **2.9&nbsp;in&nbsp;100** | Real sessions. On docs examples it's 6.7, over our bar of 6.2: the one bar it missed |
| Risky steps held in live sessions | **24&nbsp;of&nbsp;24** | 12 Claude Code sessions (Haiku, Sonnet, Opus, 4 repos), no new stops of ordinary work |
| Time added to each tool call | **100&nbsp;ms** | Median of 1,400 calls on a busy M2 MacBook Air, Node's start (37 ms) included. Rerun: `node bench/hook-time.mjs` |

<sub>Scored once, on November 12, 2026, on the rules 0.8 is built on. No one who wrote the rules read a row, and the set
stays private so it stays unseen. Every timing figure is in [bench/results.json](bench/results.json).</sub>

## Privacy

- **Actions, never words.** A hook runs before every tool call and judges that action: the command, the file, the
  tool's input. It never judges what you or Claude say, and never stores or sends your prompts or Claude's replies.
- **Stays on your machine.** What Anvil records lives in `~/.anvil`.
- **Anonymous usage counts,** listed field by field in [telemetry](docs/telemetry.md). `DO_NOT_TRACK=1` turns them off.

## Questions people ask

<details>
<summary><b>Can Claude switch Anvil off?</b></summary>

No. Whatever loosens Anvil (`off`, `allow`, a rule change) refuses to run inside a Claude Code session, and Anvil holds
edits to its own files, its hook and Claude Code's settings.

</details>

<details>
<summary><b>Does it slow Claude down?</b></summary>

About 100 ms per tool call, a third of it Node starting up.

</details>

<details>
<summary><b>What if Anvil itself breaks?</b></summary>

It fails closed: a check that crashes, or runs past Claude Code's 5-second limit, holds the call. `anvil-claude off`
takes Anvil out and puts your settings back.

</details>

<details>
<summary><b>What doesn't it catch?</b></summary>

It judges each action before it runs; it isn't a sandbox. A script that builds its paths as it runs isn't seen, and the
commands you type yourself aren't checked. When a rule can't do what you typed, it says so before you add it.

</details>

<details>
<summary><b>Does it work in the desktop app?</b></summary>

Yes. The terminal and the desktop app read the same Claude Code settings, so both are checked.

</details>

<details>
<summary><b>What's the catch?</b></summary>

None for you. It's free, it needs no account, and its license lets you use it at work. Anvil builds control for every
risky action AI takes; this is that, for your own Claude Code.

</details>

## Good to know

- **Runs on** macOS and Linux, Node 20+, Claude Code 2.1.295+. Windows is in testing.
- **Update:** `npm i -g @useanvil/claude-code`, then run `anvil-claude` once.
- **Remove:** `anvil-claude off --purge`, then `npm uninstall -g @useanvil/claude-code`. Your rules files stay.
- **The package is `@useanvil/claude-code`.** The npm package named `anvil-claude` is someone else's.

Every command, budgets and helper agents are in [the guide](docs/guide.md); what changed is in
[the changelog](docs/changelog.md).

## Feedback

- **Anvil got a call wrong?** [Tell us](../../issues/new?template=02-wrong-call.yml). Every report becomes a test.
- **Something broken?** [Report a bug](../../issues/new?template=01-bug.yml).
- **A security problem?** Never in an issue: see the [security policy](.github/SECURITY.md).

## License

[BUSL-1.1](LICENSE): free to use, at work too. It becomes MPL 2.0 on July 29, 2030.

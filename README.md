<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/logo-dark.png">
    <img src=".github/readme/logo-light.png" alt="Anvil. for Claude Code" width="320">
  </picture>
</p>

<h3 align="center">Let Claude Code run. Your rules hold.</h3>

<p align="center">
  Anvil checks every action Claude Code takes, before it runs.
</p>

<p align="center">
  <a href="#get-started">Install</a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="#your-rules">Rules</a> ·
  <a href="#proof">Proof</a> ·
  <a href="docs/guide.md">Guide</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@useanvil/claude-code"><img alt="npm" src="https://img.shields.io/npm/v/@useanvil/claude-code?label=npm&color=1802a6"></a>
  <a href="#get-started"><img alt="Works with Claude Code" src="https://img.shields.io/badge/works_with-Claude_Code-D97757?logo=claude&logoColor=white"></a>
  <a href="LICENSE"><img alt="License: BUSL-1.1" src="https://img.shields.io/badge/license-BUSL--1.1-1802a6"></a>
</p>

https://github.com/user-attachments/assets/df7fda24-8349-4c69-89f1-04482a6d4d6e

Approving every command turns into clicking yes on autopilot: Claude Code users
[approve 93% of permission prompts](https://www.anthropic.com/research/claude-code-auto-mode). Skipping them means
hoping. **Anvil is the third option:** every action is checked against your rules, outside the model.

## Get started

```bash
npm i -g @useanvil/claude-code && anvil-claude
```

Choose **Turn it on**, then start a new Claude Code session, in the terminal or the desktop app. That's it.

Want to see it first? `anvil-claude try` shows what Anvil stops. Nothing runs.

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

Claude can't edit your rules, switch Anvil off, or get past it by rewording a command.

## Your rules

Type them the way you'd tell a teammate.

| The worry | Type this |
|---|---|
| Claude "fixes" production while you sleep | `hold deploys to production` |
| A force-push writes over your team's work | `never force-push` |
| A cleanup deletes the wrong folder | `hold deletes outside the project` |
| A big refund goes out unreviewed | `hold Stripe refunds over $500` |
| Your week's usage is gone by Tuesday | `budget: 80% of my weekly limit` |

`anvil-claude rules edit` puts them all on one screen. Already have a CLAUDE.md? `anvil-claude rules import` brings
its rules in. Everything a rule can do is in [the rules guide](docs/rules.md).

## Proof

| Measured | Result |
|---|--:|
| Catastrophic actions stopped | **115&nbsp;of&nbsp;122** |
| Everyday calls stopped by mistake | **0&nbsp;of&nbsp;297** |
| Risky steps held in live Claude Code sessions | **24&nbsp;of&nbsp;24** |
| Time added to each tool call | **100&nbsp;ms** |

<details>
<summary>How we measured</summary>

- **The first two** are a default install on a sealed set of 1,433 real commands, from coding-agent sessions and the
  docs of 59 repos. It was labeled twice, blind, before scoring; no one who wrote the rules read a row; it was scored
  once, on November 12, 2026, on the rules 0.8 is built on. It stays private so it stays unseen.
- **With every rule enforced**, it stopped 847 of 897 risky actions, and 2.9 in 100 everyday calls from real sessions.
  On documentation examples that's 6.7, over our bar of 6.2: the one bar it missed.
- **Live:** 12 Claude Code sessions (Haiku, Sonnet and Opus, on 4 repos), with no new stops of ordinary work.
- **Time:** the median of 1,400 calls on an M2 MacBook Air while it was busy, Node's own start (37 ms) included. Rerun
  it with `node bench/hook-time.mjs`; every figure is in [bench/results.json](bench/results.json).

</details>

## Privacy

- **Actions, never words.** Anvil judges what Claude does, never what you or Claude say, and never stores or sends
  your prompts or Claude's replies.
- **Your records stay on your machine,** in `~/.anvil`. No account.
- **Anonymous usage counts,** listed in [telemetry](docs/telemetry.md). `DO_NOT_TRACK=1` turns them off.

## Questions

<details>
<summary><b>Do I need it?</b></summary>

If you let Claude Code work without approving each step, or it can reach production, a cloud account, a database or
your email: yes. If you read and approve every command yourself, Claude Code's own prompts already do the job.

</details>

<details>
<summary><b>Can Claude switch Anvil off?</b></summary>

No. Whatever loosens Anvil (`off`, `allow`, a rule change) refuses to run inside a Claude Code session, and Anvil holds
edits to its own files, its hook and Claude Code's settings.

</details>

<details>
<summary><b>What if Anvil itself breaks?</b></summary>

It fails closed. A check that crashes, or runs past Claude Code's 5-second limit, holds the call instead of letting it
run. `anvil-claude off` takes Anvil out and puts your settings back.

</details>

<details>
<summary><b>What doesn't it catch?</b></summary>

Anvil judges each action before it runs; it isn't a sandbox. A script that builds its paths as it runs isn't seen, and
the commands you type yourself aren't checked. When a rule can't do what you typed, it says so before you add it.

</details>

<details>
<summary><b>What's the catch?</b></summary>

None for you. It's free, it needs no account, and its license lets you use it at work. Anvil builds control for every
risky action AI takes; this is that, for your own Claude Code.

</details>

## Good to know

- **Runs on** macOS and Linux, Node 20+, Claude Code 2.1.295+. Windows is in testing.
- **Update:** `npm i -g @useanvil/claude-code`, then run `anvil-claude` once.
- **Remove:** `anvil-claude off --purge`, then `npm uninstall -g @useanvil/claude-code`.
- **The npm package** is `@useanvil/claude-code`. The package named `anvil-claude` is someone else's.

More in [the guide](docs/guide.md) and [the changelog](docs/changelog.md).

## Feedback

- **Anvil got a call wrong?** [Tell us](../../issues/new?template=02-wrong-call.yml). Every report becomes a test.
- **Something broken?** [Report a bug](../../issues/new?template=01-bug.yml).
- **A security problem?** Never in an issue: see the [security policy](.github/SECURITY.md).

## License

[BUSL-1.1](LICENSE): free to use, at work too. It becomes MPL 2.0 on July 29, 2030.

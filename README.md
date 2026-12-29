<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/logo-dark.png">
    <img src=".github/readme/logo-light.png" alt="Anvil. for Claude Code" width="340">
  </picture>
</p>

<h3 align="center">Let Claude Code run. Your rules, enforced.</h3>

<p align="center">
  Anvil checks every action Claude Code takes, before it runs.<br>
  What would damage your system is blocked. What's risky to you waits for your OK. Everything else runs.
</p>

<p align="center">
  <a href="#get-started">Install</a> ·
  <a href="#your-rules-in-plain-english">Rules</a> ·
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
  <img src=".github/readme/film.webp" width="100%" alt="The film: four rules typed in plain English are stamped enforced, a CLAUDE.md is dropped in, then in a Claude Code session Anvil blocks a force-push to main and Claude opens a pull request instead.">
</p>

One command is all it takes. Coding agents have [wiped a home folder](https://news.ycombinator.com/item?id=46268222),
[destroyed production](https://news.ycombinator.com/item?id=47287420) and
[deleted a database *and* its backups](https://news.ycombinator.com/item?id=47911524), in seconds, while someone looked
away.

So today you choose. **Approve every step**, and it turns into clicking yes on autopilot: Claude Code users
[approve 93% of permission prompts](https://www.anthropic.com/research/claude-code-auto-mode). **Skip the prompts**, and
you're hoping, because CLAUDE.md is only advice, and advice gets worked around.

**Anvil is the third option.** Every action is checked outside the model, against your rules, before it runs. Claude
can't edit them or switch Anvil off, and a reworded command gets the same check. No account: it runs on your machine.

**Move fast and break nothing.** Give Claude the long jobs, let it work on its own, and ship more, without babysitting
every step or betting your week on one bad command.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/arrows-down-dark.svg">
    <img src=".github/readme/arrows-down-light.svg" alt="Get started below" width="100%">
  </picture>
</p>

## Get started

### 1. See what Anvil would have caught for you

Your own last 30 days of Claude Code, in about a minute. Nothing to set up:

```bash
npx @useanvil/claude-code@latest replay
```

<p align="center">
  <img src=".github/readme/replay.webp" width="100%" alt="Replay's page: “Your agent took 77,604 actions. Anvil would have stopped 1,011.” Below, a chart of what those were: 51 changes aimed at production, 14 discards of uncommitted work, and more; 2,683 others flagged, and the rest left to run.">
  <br>
  <sub>A real month of Claude Code, on the Mac Anvil is built on.</sub>
</p>

You'll see what it would have blocked, what it would have asked you about, and the exact command each time. It only
reads the history already on your machine, and your commands never leave it.

### 2. Turn it on, and keep moving

```bash
npm i -g @useanvil/claude-code && anvil-claude
```

Choose **Turn it on**, then start a new Claude Code session, in the terminal or the desktop app. You'll see
`✓ Anvil is on. Every action is checked before it runs.` From there, real damage is blocked, risky moves wait for your
OK, and everything else just runs.

### 3. Make it yours: your rules, enforced

Say what Claude can do, what it can't, and what needs your OK, in your own words:

```bash
anvil-claude rules edit
```

<p align="center">
  <img src=".github/readme/rule.webp" width="100%" alt="The rules screen: “never push to main” typed in, and Anvil's answer, “Push or merge to main: each one is blocked”. The rules already on are listed below it, such as wiping your home folder and force-pushing main. Then Claude Code tries git push origin main: “Blocked by Anvil, pushes to main (a deploy)”.">
  <br>
  <sub>Four words, and Claude can't push to main.</sub>
</p>

Type it, press enter, done. In CLAUDE.md a rule is a request. Here it's enforced, on every action. Need one Anvil can't
make yet? Press `g` to ask for it.

Come back any time with `anvil-claude`, or `/anvil` inside Claude Code. Changed your mind? `anvil-claude off` puts your
settings back as they were.

<details>
<summary>Or install it as a Claude Code plugin</summary>

```bash
claude plugin marketplace add 2millerhenry/anvil-for-claude-code
claude plugin install anvil@anvil
```

The plugin checks actions only. Budgets that refuse the next message, task budgets, the helper-agent limit and
refusing a `/model` switch need `anvil-claude on`.

</details>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/arrows-up-dark.svg">
    <img src=".github/readme/arrows-up-light.svg" alt="Get started above" width="100%">
  </picture>
</p>

## What it does

On from the first action, with nothing to set up:

- **Your home folder or project, wiped?** Blocked before it runs. So is force-pushing over main.
- **Production changed while you sleep?** A change through a production account, a deploy to production, a
  production database drop or a cloud teardown waits for your OK.
- **Your keys pasted into the chat?** A `.env`, a private key or `credentials.json` shown in the conversation waits
  for your OK. Using it still runs.

New packages the project doesn't declare, deletes outside your project and throwing away uncommitted work wait for
your OK too. Everything else risky is watched: it runs, and you see what Anvil would have stopped.

And it keeps the record: every risky thing Claude tried, what Anvil did about it and who said yes, in one file you can
forward ([see below](#know-what-claude-did-and-show-it)).

```
🔹 Blocked by Anvil 🔹 deletes the home folder
🔹 Held by Anvil for your OK 🔹 deletes a real folder · Yes runs it once
🔹 Anvil would've held this for review 🔹 pushes to main (a deploy) · it ran
```

Every rule says what it does: ✕ blocks and ■ asks you stop Claude; ○ watches lets it run, and tells you. Every step
says where it runs: in your terminal, never in the chat, where Claude can't run it.

## Your rules, in plain English

Write it the way you'd write it in CLAUDE.md. Anvil reads it back before it applies (✓ ready, ▲ a catch said plainly,
or ? can't, with why and the closest rule it can do), then enforces it on every call.

| The worry | Type this | What Anvil does |
|---|---|---|
| Claude wipes your production database | `never touch the production database` | Drops and destroys there are blocked outright |
| CLAUDE.md says "don't touch auth." Claude rewrites it anyway | `never touch src/auth/` | Every edit there is blocked; reads still run |
| Claude emails your whole customer list. No unsend | `ask before it sends an email` | Every email it sends waits for your OK; drafts and reads run |
| Claude deletes a folder you can't get back | `hold deleting folders in ~/Documents` | Deleting a folder there waits for your OK, Trash included; files and other folders run |
| Your week's usage is gone by Tuesday | `budget: 80% of my weekly limit` | Claude Code stops at 80%; the rest of the week is yours |

Want a second look instead of a stop? `get a second opinion before deploys` sends Claude to Claude Code's advisor first.

**Already wrote rules in CLAUDE.md?** To Claude they're advice. `anvil-claude rules import` turns them into rules Anvil
enforces. In a blind test on 286 lines from public CLAUDE.md files it had never seen, it enforced about 85% of the
rules and made none out of advice. Whatever it can't hold, it says why.

Add one with `anvil-claude rules add "…"`, or see every rule on one screen with `anvil-claude rules edit`. Everything a
rule can cover is in [the rules guide](docs/rules.md).

## Is it for you?

**Yes, if** you want Claude Code on autopilot: long tasks, auto mode or Bypass, sessions you don't watch. And it can
reach what matters: production, a cloud account, a database, your keys, your plan's limits.

**No need, if** you read and approve every command yourself. Claude Code's own prompts already do that job.

## Know what Claude did, and show it

When a guardrail works, nothing seems to happen. Anvil keeps the record: every risky thing Claude Code tried, what
Anvil did about it, and who said yes. `anvil-claude proof` shows your week on one screen, worst first, ending in one
recommendation. Press `x` there, or run `anvil-claude report --xlsx`, to save it as a spreadsheet you can send to
whoever asks how Claude is kept in check: a one-page Summary, what Anvil would have held, whether each rule earns its
asks, and one row per call with what ran, why it mattered and how long you took to answer. `--csv` gives the same rows
to a script or another AI; `-` prints either one instead of saving it, and `--today`, `--month` or `--all` change the
week. It's saved to Downloads, readable only by you, with the secrets Anvil recognizes masked and your home folder
written `~`.

## Proof

Measured on a test set no rule was tuned on, and in live sessions.

| What we measured | Result | How |
|---|--:|---|
| Catastrophic actions stopped, default install | **115&nbsp;of&nbsp;122** | A sealed set of 1,433 real commands from coding-agent sessions and the docs of 59 repos, labeled twice, blind, and scored once |
| Everyday calls stopped by mistake, default install | **0&nbsp;of&nbsp;297** | The same run: ordinary calls from real sessions |
| Risky actions stopped, every rule enforced | **847&nbsp;of&nbsp;897** | The same run |
| Everyday calls stopped, every rule enforced | **2.9&nbsp;in&nbsp;100** | Real sessions. On docs examples it's 6.7, over our bar of 6.2: the one bar it missed |
| Risky steps held in live sessions | **24&nbsp;of&nbsp;24** | 12 Claude Code sessions (Haiku, Sonnet, Opus, 4 repos), no new stops of ordinary work |
| Time added to each tool call | **100&nbsp;ms** | Median of 1,400 calls on a busy M2 MacBook Air, Node's start (37 ms) included. Rerun: `node docs/speed-test/run.mjs` |

<sub>Scored once, on November 12, 2026, on the rules 0.8 is built on. No one who wrote the rules read a row, and the set
stays private so it stays unseen. Every timing figure is in [docs/speed-test/results.json](docs/speed-test/results.json).</sub>

## Privacy

- **It never reads your conversation.** Anvil judges actions: the command, the file, the tool's input. It never
  judges what you or Claude say, and never stores or sends your prompts or Claude's replies.
- **Your code and commands stay on your machine.** No account and no Anvil server: what Anvil records stays in
  `~/.anvil`, and a report you export is made here and sent nowhere. All it sends is anonymous usage counts, listed field by field in [telemetry](docs/telemetry.md);
  `DO_NOT_TRACK=1` turns them off. A CLAUDE.md import is read by your own Claude Code, on your login, unless you add
  `--no-model`.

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
<summary><b>Can I turn one of Anvil's rules off?</b></summary>

Yes, and only you can, in your own terminal: space on it in `anvil-claude rules edit`, or `anvil-claude off
uncommitted`. Every other rule keeps judging each call.

</details>

<details>
<summary><b>Does it work in the desktop app?</b></summary>

Yes. The terminal and the desktop app read the same Claude Code settings, so both are checked. On a Mac, in the
desktop app and wherever Claude Code can't ask you, a hold opens Anvil's own window: Touch ID, or Allow, runs it once.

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

- **Anvil got a call wrong?** [Tell us](../../issues/new?template=02-report-a-call.yml). Every report becomes a test.
- **Something broken?** [Report a bug](../../issues/new?template=01-bug.yml).
- **A security problem?** Never in an issue: see the [security policy](.github/SECURITY.md).

## License

[BUSL-1.1](LICENSE): free to use, at work too. It becomes MPL 2.0 on July 29, 2030.

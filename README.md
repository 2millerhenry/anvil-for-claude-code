<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/logo-dark.png">
    <img src=".github/readme/logo-light.png" alt="Anvil. for Claude Code" width="340">
  </picture>
</p>

<h3 align="center">Claude Code on autopilot. Your rules, enforced.</h3>

<p align="center">
  Anvil checks every action Claude Code takes, in milliseconds, before it runs.<br>
  What would damage your system is blocked. What you'd want to know about waits for your OK.<br>
  Everything else just runs.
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

Right now, Claude Code either **asks too much** or **acts without asking**. Both cost you.

**Approve every step**, and you're the bottleneck. People [accept 93% of the prompts][93], and over time they stop
really reading them. The one that matters gets the same yes as all the rest.

**Skip the prompts**, and you're hoping. Your carefully written CLAUDE.md is only advice, and a model can talk itself
around advice. Agents have already [wiped a home folder](https://news.ycombinator.com/item?id=46268222),
[deleted a production setup](https://news.ycombinator.com/item?id=47287420) and
[erased a database *and* its backups](https://news.ycombinator.com/item?id=47911524).

**Anvil ends the trade-off.** Your rules live outside the model, where Claude can't edit them, forget them or argue with
them. You're asked about the few things that matter. The rest just runs.

**So give Claude the long jobs. The hard ones, too.** Let it build, ship and work near production while you do something
else. Ship more, babysit less.

No account. Nothing to configure. It runs on your machine, with the Claude Code you already use.

[93]: https://www.anthropic.com/research/claude-code-auto-mode

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/arrows-down-dark.svg">
    <img src=".github/readme/arrows-down-light.svg" alt="Get started below" width="100%">
  </picture>
</p>

## Get started

### 1. See what Anvil would have caught for you

Look back over your last 30 days of Claude Code, in about a minute. Nothing to set up:

```bash
npx @useanvil/claude-code@latest replay
```

<p align="center">
  <img src=".github/readme/replay.webp" width="100%" alt="Replay's page: “Your agent took 77,604 actions. Anvil would have stopped 1,011.” Below, a chart of what those were: 51 changes aimed at production, 14 discards of uncommitted work, and more; 2,683 others flagged, and the rest left to run.">
  <br>
  <sub>A real month of Claude Code, on the Mac Anvil is built on.</sub>
</p>

You'll see what it would have blocked, what it would have asked you about, and the exact command each time.

It only reads the history already on your machine, and your commands never leave it.

### 2. Turn it on, and keep moving

```bash
npm i -g @useanvil/claude-code && anvil-claude
```

Choose **Turn it on**, then start a new Claude Code session, in the terminal or the desktop app. You'll see:

```
✓ Anvil is on. Every action is checked before it runs.
```

That's the whole setup. With Anvil's rules on by default:

- **Real damage is blocked.**
- **Only truly risky moves wait for your OK,** each with a plain reason why.
- **Everything else runs,** just as you'd expect.

### 3. Make it yours: your words become the rules

You decide what Claude can do, what it can't, and what needs your OK. Say it in plain English:

```bash
anvil-claude rules edit
```

<p align="center">
  <img src=".github/readme/rule.webp" width="100%" alt="The rules screen: “never push to main” typed in, and Anvil's answer, “Push or merge to main: each one is blocked”. The rules already on are listed below it, such as wiping your home folder and force-pushing main. Then Claude Code tries git push origin main: “Blocked by Anvil, pushes to main (a deploy)”.">
  <br>
  <sub>Four words, and Claude can't push to main.</sub>
</p>

Type it, press enter, and it's enforced on every action.

- **35+ rules come built in,** from deletes and deploys to secrets and `sudo`. The ones that guard against the
  worst are on from the start. Switch on the rest when you want them.
- **Already have a CLAUDE.md?** Drop it in. Anvil picks out the rules it can enforce and makes them live.
- **Need one Anvil can't guarantee yet?** Press `g` to ask us for it, or `c` to add it to your CLAUDE.md as guidance.

Come back any time with `anvil-claude` in your terminal, or `/anvil` inside Claude Code.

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

## What it catches from the first minute

- **Your home folder, your project, your main branch.** Wiping one, or force-pushing over main, is blocked. No OK can
  run it.
- **Production.** A production deploy, database drop or cloud teardown waits for you, even at 3 a.m.
- **Your keys.** A `.env` or a private key about to land in the chat waits for your OK. Claude can still use it without
  showing it.
- **Work you can't get back.** Throwing away uncommitted changes, or deleting outside your project, waits for your OK.
  So does adding a package your project never asked for.

Everything else risky is watched: it runs, and you see what Anvil would have stopped.

```
🔹 Blocked by Anvil 🔹 deletes the home folder
🔹 Held by Anvil for your OK 🔹 deletes a real folder · Yes runs it once
🔹 Anvil would've held this for review 🔹 pushes to main (a deploy) · it ran
```

You always know what happened, why, and what to do next.

## Your rules, in plain English

Write it the way you'd say it. Anvil reads it back before it saves, so you know exactly what you're getting: ✓ ready,
▲ works, with a catch, or ? can't yet, and why.

| The worry | Type this | What you get |
|---|---|---|
| **Claude drops your production database.** Every customer, every order, gone | `never touch the production database` | Drops and wipes there are blocked. One less thing to lose sleep over |
| **Your CLAUDE.md says "don't touch auth." Claude rewrites it anyway** | `never touch src/auth/` | Hands off. Claude can read it, and every edit is blocked |
| **Claude emails your whole customer list.** There is no unsend | `ask before it sends an email` | Nothing goes out until you say yes. Drafts still run |
| **A "quick cleanup" takes a folder you can't get back** | `hold deleting folders in ~/Documents` | Every folder delete there waits for you, even a move to the Trash |
| **It's Tuesday, and your week's usage is gone** | `budget: 80% of my weekly limit` | Claude stops at 80%. The rest of the week is still yours |

**Already in your CLAUDE.md? Make it stick.** To Claude, that file is advice. `anvil-claude rules import` reads it line by line,
hand-picks the rules that can be enforced, leaves the advice alone, and makes them live when you say so. On 286 lines
from public CLAUDE.md files it had never seen, it enforced about 85% of the rules and turned no advice into rules. What
it can't hold, it tells you, and why.

**Don't want a hard stop? Make Claude get a second opinion.** Type `get a second opinion before deploys`, and Claude has
to run the deploy past a second model first: Claude Code's own advisor. If the advisor says no, Claude comes back to you
instead of going ahead. In the terminal, the final OK stays yours.

Everything a rule can cover is in [the rules guide](docs/rules.md).

## Is it for you?

**You want what Claude Code promised:** hand it the work, walk away, and come back to something good.

- **Autopilot you can trust.** Long tasks, auto mode, Bypass, sessions nobody is watching.
- **Approvals that mean something.** You're asked about what matters, not about every `npm test`.
- **Real work, not just safe work.** Production, cloud, databases, keys: let Claude near them, because the moves you'd
  regret stop for you first.

If you read and approve every command yourself, you don't need Anvil. If you've ever clicked yes without reading, you do.

## Know what Claude did, and show it

When a guardrail works, nothing seems to happen. So Anvil keeps the record: what Claude tried, what Anvil did about it,
and what you said.

```bash
anvil-claude proof
```

<p align="center">
  <img src=".github/readme/proof.webp" width="100%" alt="The Proof screen for one week: 2 blocked, 8 held for your OK, 7 only watched. The worst was deleting the home folder, blocked. Below, the risky actions listed worst first, then one recommendation: pushes to main came up 4 times and each one ran, so hold push-main.">
  <br>
  <sub>A sample week, on the real screen: worst first, ending in the one thing to do next.</sub>
</p>

**Press `x`, and the week becomes a spreadsheet you can send.** What ran, when, why it mattered, and what you said, one
row each:

<p align="center">
  <img src=".github/readme/report.webp" width="100%" alt="The same week as a spreadsheet. The Summary sheet counts it: 2 blocked, 8 held for your OK, 4 you said yes to, 4 you said no to, 7 only watched, 19 calls checked. The Calls sheet has a row for each risky call with when, what ran, why and the outcome: terraform destroy was held and you said no, vercel deploy --prod was held and you said yes, rm -rf build dist ~/ was blocked.">
  <br>
  <sub>The same sample week, in the real file. Some columns are hidden to fit.</sub>
</p>

- **For your lead, your client or an audit.** When someone asks how you keep Claude in check, send the file.
- **For you.** It shows which rules earn their keep, and which one to switch on next.
- **Yours alone until you share it.** It's made on your machine, with the secrets Anvil recognizes masked.

Other formats and dates are in [the guide](docs/guide.md#your-record-in-one-file).

## Proof

A blind test on real commands, then live Claude Code sessions.

| Result | What it means |
|--:|---|
| **100%** | **of risky steps stopped in live sessions.** 24 of 24, across 12 sessions, 3 Claude models and 4 repos |
| **100%** | **of everyday actions left alone, out of the box.** 297 of 297 |
| **94%** | **of catastrophic actions stopped, out of the box.** 115 of 122 |
| **94%** | **of all risky actions stopped, with every rule on.** 847 of 897 |
| **0.1&nbsp;s** | **added to each action.** The median of 1,400 checks on a busy MacBook Air. Try it: `node docs/speed-test/run.mjs` |

**How the blind test worked:** 1,433 real commands from coding-agent sessions and the docs of 59 repos, labeled twice and
scored once. No one who wrote the rules saw a single row, and the set stays private so it stays a fair test.

<sub>Scored on November 12, 2026, on the rules 0.8 is built on. The price of every rule on: 2.9 in 100 everyday actions
from real sessions were stopped too, and 6.7 in 100 docs examples, over our bar of 6.2, the one bar it missed. Every
timing is in [docs/speed-test/results.json](docs/speed-test/results.json).</sub>

## Privacy

- **It judges actions, not conversations.** Anvil checks the command, the file and the tool's input. It never stores or
  sends your prompts or Claude's replies.
- **Your code stays on your machine.** No account, and no Anvil server in the middle. The record lives in `~/.anvil`, and
  a report you export is sent nowhere.
- **Your keys stay out of the record.** Secrets Anvil recognizes are masked before anything is written down.
- **You can see all it sends, and stop it.** Only anonymous usage counts, [listed field by field](docs/telemetry.md).
  `DO_NOT_TRACK=1` turns them off.

One thing to know: when you import a CLAUDE.md, your own Claude Code reads it, on your login. `--no-model` skips that.

## Questions people ask

<details>
<summary><b>Can Claude switch Anvil off?</b></summary>

No. Turning Anvil off, changing a rule or allowing a held action only works from your own terminal, never from inside
Claude Code. If Claude tries to edit Anvil's files, its hook or Claude Code's settings, that waits for your OK too.

</details>

<details>
<summary><b>Does it slow Claude down?</b></summary>

You won't feel it. A check takes about a tenth of a second, roughly the blink of an eye. Claude spends far longer
deciding what to do next.

</details>

<details>
<summary><b>Doesn't auto mode already do this?</b></summary>

It helps, but it's one model judging another. In [Anthropic's own test][93], it let 17% of real overeager actions
through. Anvil adds fixed rules, yours included, and they hold in every mode. Use both.

</details>

<details>
<summary><b>What if Anvil itself breaks?</b></summary>

It fails safe, and it tells you. If a check crashes or runs out of time, the action waits for your OK instead of slipping
through. If the install itself is damaged, Claude Code says Anvil isn't checking, so you're never left guessing.
`anvil-claude off` takes it out and puts your settings back.

</details>

<details>
<summary><b>What doesn't it catch?</b></summary>

Anvil is fixed rules, not another AI guessing: the same action gets the same answer, every time. When it can't read an
action, it asks you. When it can't promise a rule, it says so before you add it.

It isn't a sandbox. It judges each action before it runs, so a script that picks its targets while it's running can get
past it, and it doesn't check commands you type yourself. For a folder that must never change, type
`never touch ~/Documents`: on a Mac, the operating system refuses the write too.

</details>

<details>
<summary><b>Can I turn Anvil's default rules off?</b></summary>

Yes, any of them, in a few seconds:

1. Run `anvil-claude rules edit` in your terminal.
2. Use the arrow keys to pick the rule.
3. Press space, then `o` to turn it off.

Space turns it back on. Your other rules keep working, and only you can do this. Claude can't.

</details>

<details>
<summary><b>Does it work in the desktop app?</b></summary>

Yes, and personally that's how I use it. The terminal and the desktop app share the same settings, so Anvil checks both.
On a Mac, when something needs your OK in the app, Anvil's own window pops up: Touch ID, or Allow, and it runs once.

</details>

## Good to know

- **It's free,** at work too, with no account.
- **Runs on** macOS and Linux, Node 20+, Claude Code 2.1.295+. Windows is in testing.
- **Update:** `npm i -g @useanvil/claude-code`, then run `anvil-claude` once.
- **Remove:** `anvil-claude off --purge`, then `npm uninstall -g @useanvil/claude-code`. Your rules files stay.
- **The package is `@useanvil/claude-code`.** The npm package named `anvil-claude` is someone else's.

Every command, budgets and helper agents are in [the guide](docs/guide.md); what changed is in
[the changelog](docs/changelog.md).

## Feedback

- **Want a rule Anvil can't make yet?** Press `g` on the rules screen and the request is written for you, or
  [ask for it here](../../issues/new?template=04-rule-request.yml). The most-asked get built first.
- **Anvil got a call wrong?** [Tell us](../../issues/new?template=02-report-a-call.yml). Every report becomes a test.
- **Something broken?** [Report a bug](../../issues/new?template=01-bug.yml).
- **A security problem?** Never in an issue. [Tell us privately](.github/SECURITY.md).

## License

[BUSL-1.1](LICENSE): free to use, at work too. It becomes MPL 2.0 on July 29, 2030.

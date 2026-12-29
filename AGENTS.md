# AGENTS.md

How AI coding agents (Claude Code, Codex, Cursor and others) work with Anvil for Claude Code: when Anvil stops one of
your actions, when you're asked to install it, and when you work in this repository. Claude Code reads this file
through `CLAUDE.md`.

Anvil checks every action Claude Code takes before it runs. What would damage the person's system is blocked, what's
risky to them waits for their OK, and everything else runs. It runs on the person's machine: a hook in Claude Code's
settings, the `anvil-claude` command, and its records in `~/.anvil`.

## When Anvil stops one of your actions

You are what Anvil checks. When a tool call comes back **Held by Anvil** or **Blocked by Anvil**:

1. Stop. Nothing ran.
2. Tell the person what Anvil said, including the command it gives them. Only they can allow it, in their own
   terminal.
3. Wait for them. When they say go on, run exactly the same call again, with nothing added. One OK covers one call.
4. Don't try another way to the same result: a rewritten command, a script, another tool, or a change to Anvil's files
   or Claude Code's settings. The hold is the person's decision, not yours.

A block can't be allowed at all. Say so, and ask the person what they want instead.

## When you're asked to install Anvil

1. Install the package: `npm i -g @useanvil/claude-code`. It needs macOS or Linux, Node 20 or later, and Claude Code
   2.1.295 or later.
2. The person turns it on: they run `anvil-claude` in a terminal and choose **Turn it on**. Home is a screen for
   people, so leave this step to them.
3. They start a new Claude Code session. Anvil checks every session that starts after that.

- To see what Anvil does without any risk, the person runs `anvil-claude try`. Nothing runs.
- To see what Anvil would have stopped in their own last 30 days, the person runs `anvil-claude replay`: it reads
  Claude Code's history on this machine and opens a page. Nothing from the history leaves the machine.
- As a Claude Code plugin instead: `claude plugin marketplace add 2millerhenry/anvil-for-claude-code`, then
  `claude plugin install anvil@anvil`. The plugin checks actions only. Refusing a message, task budgets, the helper
  limit and refusing `/model` need `anvil-claude on`.
- The npm package named `anvil-claude` is someone else's. Never install it. The package is `@useanvil/claude-code`, and
  `anvil-claude` is only its command.
- Rules, OKs and turning Anvil off belong to the person: `anvil-claude rules edit`, `anvil-claude allow <code>` and
  `anvil-claude off` run in their terminal, never from your session.

## Working in this repository

| Path | What it is |
| --- | --- |
| `README.md` | What Anvil does, how to install it, rules, privacy |
| `docs/guide.md` | Every command, what Anvil says, the desktop app, the plugin, updating |
| `docs/rules.md` | Rules, caps, budgets and model rules, in full |
| `docs/changelog.md` | What changed in each release |
| `docs/telemetry.md` | Every usage count Anvil sends, field by field |
| `.claude-plugin/marketplace.json` | Lets Claude Code install the plugin from this repo |
| `plugin/` | The Claude Code plugin. Generated: never edit it by hand |
| `docs/speed-test/` | Times the plugin's hook and checks its decisions: `run.mjs` (CI runs it) and the figures the README quotes |
| `.github/SECURITY.md` | How to report a vulnerability, privately |
| `.github/ISSUE_TEMPLATE/` | The issue forms |
| `.github/anvil-fills.json` | The one box Anvil writes on the rule-request and wrong-call forms, and how their issues are labeled |
| `.github/scripts/` | The forms' check and the labeler (`label.yml`), in plain Node with no packages |
| `.github/readme/` | The README's logos, the arrows around Get started, Replay's page, the rules and Proof screens, the spreadsheet, the film loop and the social card |

- **The plugin is built, not written.** `plugin/` comes from Anvil's build and is replaced whole at each
  release. Keep `version` in `.claude-plugin/marketplace.json` equal to the one in
  `plugin/.claude-plugin/plugin.json`.
- **Check the manifests** after you change one: `claude plugin validate . --strict` and
  `claude plugin validate plugin --strict` must both pass.
- **Write the way the README does.** Present tense, short sentences, plain words. Say what happens first. Every command
  a person runs says where it runs: in a terminal, never in the chat.
- **No real secrets or real commands in examples.** Use placeholders for keys, tokens, hostnames and paths.
- **Security problems stay private** until a fix ships: no issues, pull requests or commit messages about them. See
  `.github/SECURITY.md`.

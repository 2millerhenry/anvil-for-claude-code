# Using Anvil for Claude Code

Everything past the README: every command, what Anvil says and where, the terminal and the desktop app, the plugin,
and keeping it up to date. Your own rules, caps, budgets and models have a guide of their own: [rules.md](rules.md).

## Every command

Run these in your own terminal (in the desktop app, its Terminal panel). Whatever loosens Anvil refuses to run inside
a Claude Code session, so Claude can't switch it off.

| Command | What it does |
|---|---|
| `anvil-claude` | Home: where it stands, and what to do next |
| `anvil-claude on` | turn it on, for every project (`--project` for this folder only) |
| `anvil-claude off` | turn it off and put your settings back (`--purge` removes Anvil from this machine) |
| `anvil-claude try` | examples of what it stops; nothing runs |
| `anvil-claude replay` | what it would have stopped in your last 30 days, as a page (`--all`: all time) |
| `anvil-claude report` | what it stopped this week, and what Claude spent |
| `anvil-claude proof` | each stop, and why (`--today`, `--week`, `--month`, `--all`); on a call, `w` reports it as a wrong call |
| `anvil-claude rules` | every rule, and what it does now |
| `anvil-claude rules edit` | your rules on one screen: type one to add it; where Anvil can't make it, `g` asks for it |
| `anvil-claude rules add "…"` | a rule in your own words |
| `anvil-claude rules import` | your rules from CLAUDE.md, starting watched |
| `anvil-claude enforce <rule>` | hold one kind of action for your OK, like `deploy` or `push-main` |
| `anvil-claude enforce all` | hold every rule |
| `anvil-claude ghost <rule>` | just watch it again |
| `anvil-claude allow <code>` | let one held action run, once |
| `anvil-claude sync` | apply a rules.md you edited by hand |
| `anvil-claude statusline` | Anvil's line, for your own status bar |
| `anvil-claude help rules` | the [rules guide](rules.md), in your terminal |

Through npx, each one works as `npx @useanvil/claude-code …` too.

## What Anvil says

Anvil's lines in Claude Code lead with what happened, between two 🔹, then what to do.

**Every session starts** with a ✓, in the terminal and the desktop app.

```
✓ Anvil is on. Every action is checked before it runs.
```

**Blocked** never runs, and can't be allowed.

```
🔹 Blocked by Anvil 🔹 force-pushes main
```

**Held** waits for you. Claude Code asks, and Yes runs that one call.

```
🔹 Held by Anvil for your OK 🔹 deletes a real folder · Yes runs it once
```

On a Mac, in the desktop app and wherever Claude Code can't ask you (a background run, Bypass), a hold opens Anvil's
own window, showing what Claude wants to do: Touch ID, or Allow, runs it once. Elsewhere you get a code. One `allow`
covers that one call: tell Claude to go on, and it runs the same call again.

```
🔹 Held by Anvil for your OK 🔹 deletes a real folder
   › To allow it once, run this in a terminal (not in this chat):
     anvil-claude allow k3mpq7rx
   › Then tell Claude to go on.
```

**Would've held** ran. It's a watched kind: hold it next time with the command on the line, or let Home offer the one
it saw most as a single Enter.

```
🔹 Anvil would've held this for review 🔹 pushes to main (a deploy) · it ran
   › To hold these for your OK, run in a terminal:
     anvil-claude enforce push-main
```

**A budget spent** stops Claude Code until you say go on.

```
🔹 Today's budget is spent 🔹 $50.12 of $50 · resets at midnight
   › To keep going, run this in a terminal (not in this chat):
     anvil-claude allow 7k2m9xqa
   › Then send your message again.
```

## In the terminal and the desktop app

- **Both are checked.** They read the same Claude Code settings, so every session that starts after `on` is checked.
- **The status bar.** In a terminal, Claude Code's bottom line keeps Anvil in view, with what Claude spent today:
  `✓ Anvil on · 14 checked · 2 stopped · $3.10 today`. On a Claude plan it shows your week instead: `… · 41% of week`.
  If you have a status line of your own, `on` keeps it and adds nothing there; `anvil-claude statusline` gives you
  Anvil's line to add yourself.
- **Your plan's share.** The terminal's status line hands it to Anvil after every reply. Where nothing does (the desktop
  app, or your own status line), Anvil asks Claude Code's own `/usage` in the background: no model call, nothing spent.
- **Notifications.** On a Mac, a held action Claude Code can't ask you about (in the desktop app, or a background run)
  sends one.
- **`/anvil`**, inside Claude Code: where Anvil stands, your rules, and the last holds and how each ended.

## Your record, in one file

`anvil-claude proof` shows your week on one screen, worst first. Press `x` there, or run a command, to save it:

| Command | What you get |
|---|---|
| `anvil-claude report --xlsx` | a spreadsheet: a one-page Summary, what Anvil would have held, whether each rule earns its asks, and one row per call with what ran, why it mattered and how long you took to answer |
| `anvil-claude report --csv` | the same rows, for a script or another AI |
| `anvil-claude report --csv -` | prints it instead of saving it (`--xlsx -` too) |

Add `--today`, `--month` or `--all` to change the week. The file is saved to Downloads, readable only by you, with the
secrets Anvil recognizes masked and your home folder written `~`.

## The plugin

Installed as a Claude Code plugin instead of with `anvil-claude on`, Anvil checks every action the same way, with the
same blocks, holds and rules. It doesn't hear messages or helper agents starting, so budgets that refuse the next
message, task budgets, the limit on helpers at once and refusing a `/model` switch need `anvil-claude on`.

```bash
claude plugin marketplace add 2millerhenry/anvil-for-claude-code
claude plugin install anvil@anvil
```

Without the npm package, the plugin's messages name `npx @useanvil/claude-code` for each command. Where both are set
up, the plugin steps aside, so a call is never checked twice. `/anvil` shows Anvil's status, your rules and the last
holds.

## What each limit needs

| Limit | Needs |
|---|---|
| rules, caps, budgets, a helper's model, `model: never …` | Claude Code 2.1.295 or later |
| `model: opus for deploys` | Claude Code 2.1.304 or later |
| helpers at once (`5 helper agents at once`) | Claude Code 2.1.318 or later |
| a plan budget (`80% of my weekly limit`) | a reading of your plan: the terminal's status line, or Claude Code's `/usage` |

An older Claude Code on the machine is named on the screens, by version and path, with what updating it adds and the
command for how it was installed; every action is checked meanwhile. Every screen shows each limit as it stands here: one Anvil can't measure or hear says why,
with the fix, and never claims it stops anything.

## Update, remove, and the SDK

- **Update:** `npm i -g @useanvil/claude-code`, then run `anvil-claude` once to put the new hook in place. For the
  plugin, `claude plugin update anvil@anvil`.
- **Remove:** `anvil-claude off --purge`, then `npm uninstall -g @useanvil/claude-code`. Your rules files stay.
- **Beside the SDK:** this package's command is `anvil-claude`, and `@useanvil/sdk` keeps its own `anvil`, so the two
  install side by side. The SDK's `anvil claude …` is the same Anvil for Claude Code, with the same files in
  `~/.anvil/claude`: use either.
- **Windows** is built and in testing. Until it has run on Windows machines, the npm package installs on macOS and
  Linux only.

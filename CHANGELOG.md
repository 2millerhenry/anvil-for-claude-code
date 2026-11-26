# Changelog

What changed in each release of Anvil for Claude Code (`@useanvil/claude-code`, and the plugin in `plugins/anvil`).

## 0.8.1 — a security review's fixes

A review (November 23, 2026) looked for every way the agent could switch Anvil off, approve itself, or show you
something other than what you approve. Each fix has a test that fails on 0.8.0.

- **A copy or an unpack into the home folder is a change to Anvil's own controls.** `ditto -x -k payload.zip ~`,
  `python3 -m zipfile -e a.zip ~`, `rsync -a dir/ ~/` and `cp -R dir/. ~` could replace Anvil's hook unseen, in every
  mode. They are held by the always-on floor now; copying one folder by its own name (`cp -R dir ~`) still runs.
- **A block stays a block.** A command named like one of JavaScript's built-ins (`toString; rm -rf ~`) crashed the
  check, and the block became a hold one Yes released. So did a 13,000-deep JSON body read by an amount rule.
- **Anvil answers before Claude Code gives up on it.** A named pipe called `.gitattributes`, a 200 MB patch, or an
  amount 110,000 digits long kept the hook past Claude Code's 5 s limit, and the plugin then ran the command. Those are
  held at once now, and the plugin's hook fails closed, as `anvil-claude on`'s does.
- **Only you can approve or switch Anvil off.** A command left running after the session (a Makefile or a git hook
  with `nohup … /usr/bin/time anvil-claude ghost all &`, or a terminal made by `script`) passed as you. Now it must
  run under your own terminal.
- **An OK is for that exact call.** An OK for an edit or an MCP call released a different edit of the same file; now
  it releases only what was held.
- **What you approve is what runs.** A held command, a file name or an MCP argument could carry terminal escapes that
  drew a different command in the list you approve from. Such characters are shown, never acted on, everywhere Anvil
  prints them, and a rules.md line that has one is never applied.
- **A project's rules.md is applied by `sync` only.** The rules screen applied a cloned repository's never-applied
  `.anvil/rules.md` on Enter without showing it. Enter now applies only your own file's edits.
- **`anvil-claude status` runs nothing a repository wrote.**
- **Secrets stay out of reports and the hold list:** `aws ssm put-parameter --value`, `az keyvault secret set`,
  `twine -p`, `echo … | sudo -S`, `--password-stdin`, httpie headers, and `anv_`, `hf_`, `dop_v1_` and PyPI tokens.
- **A workspace key goes only over https**, and never comes back in an error.
- **The hook's own git calls run no program a repository configures** (fsmonitor, git hooks).

## 0.8.0 — budgets, helper and model rules, and rules in plain words

The first release of `@useanvil/claude-code` on npm, with its own command, `anvil-claude`.

- **Budgets that stop Claude Code.** By the day, the week or the task; in dollars, new tokens, or a share of your plan
  (`budget: 80% of my weekly limit`), in the terminal and the desktop app. A budget stops at its number, not a few
  replies past it, and every session on your computer counts toward a day's.
- **Helper agents.** Run them on the model you name (`model: haiku for exploring`), cap how many run at once or in an
  hour, and runaway helpers are held from the first call.
- **The main chat's model.** `model: opus for deploys` holds a deploy made on another model; `model: never haiku`
  refuses a switch to it.
- **Rules in plain words.** A box on the rules screen: type a rule, and Anvil says what it will do before you add it
  (✓ ready, ▲ a catch, ? can't yet with the closest rule it can do). Four keys; space turns a rule up or down.
- **Rules that name part of an action.** One app, one file or folder, one target (`hold deploys to production`), and
  conditions: an amount (`hold Stripe refunds over $500`), who a send reaches, part of an app (`hold Slack posts in
  #general`), a time (`hold deploys on Fridays`), and money caps (`at most $2,000 of Stripe refunds a day`).
- **Every screen says what each limit can do here**, and never claims a stop it can't make.
- **Windows** is built and in testing.

# Changelog

What changed in each release of Anvil for Claude Code (`@useanvil/claude-code`, and the plugin in `plugin`).

## 0.18.0 — see your rule work

You type a rule and get a ✓. Now you also see what it does: one command it stops, one that still runs, and how often it
would have stopped Claude in your last 30 days.

**See it work**

- **What a new rule stops, and what still runs.** Save "never use npm, use pnpm" and under its ✓ you read
  `Stops   npm install lodash` and `Runs    pnpm install`. Both are tried on the rule first.
- **Your last 30 days, one key away.** Press tab after a save. It reads your Claude Code history on this computer, and
  nothing leaves it. `anvil-claude replay --rule <number>` does it for a rule you already have.
- **Try any command.** `anvil-claude try` has a box: type a command, and see what Anvil would do and which rule decides.
  Nothing runs, and nothing is saved.
- **Proof, `report` and the spreadsheet say how each call ended**: ran, refused, hit an error, or not known. Days Anvil was
  off are named.

**Rules hold the thing itself, however it's done**

- **More ways to do it are covered**: in a script Claude just wrote, in inline Python or Node, in a container, through a
  `Makefile` or `package.json`, through a connected app, or with `curl`. This is for paid compute, secrets, pushes and merges to main,
  databases, stopped programs, Slack posts, Linear issues, Stripe refunds and email.
- **A rule on a folder follows the scripts Claude runs.** Under "never touch migrations/", a script, a patch, a pattern or a
  loop that writes there is stopped. One that only reads it runs. It can say why, too: "never edit migrations/, they have
  been run".
- **"Never delete `.sql` files"** holds scripts, patterns, `git clean`, and names kept in a settings file or a list. A cleanup
  that takes only other files runs.
- **"Ask before publishing" knows more than 100 publishing tools**, and scripts that publish through a library (npm, PyPI,
  Hugging Face, Docker, VS Code, semantic-release).
- **Say what your production is called.** "Production is orion" saves the name, and the rule on production holds it from
  then on.
- **A rule on one repository, table, database or cloud account** leaves the others alone.
- **A rule on a command can say where, when and how**: "never run `terraform apply` in envs/prod/", "never run `make all`
  after 6pm", "never run `X` without `--dry-run`".
- **A cap on money works from one sentence**: "at most $2,000 of Stripe refunds a day".
- **New kinds of rules**: migrations, services, containers, uploads, config vars, dev servers, firewalls, package upgrades,
  worktrees, co-author lines, app store releases, and any one act in an app you've connected.
- **Importing your CLAUDE.md brings in more of it**, and tries each rule on the line it came from.

**Loops and repeats**

- **A loop on one line counts.** A line that deletes more than 20 folders, starts more than 20 helpers, or makes more than 20
  changes at a service asks first, and says how many.
- **The same change made twice asks**: the same `gh issue create`, or the same post with `curl`, within ten minutes.
- **A folder of keys copied or packed asks**, as one key does.

**Changed**

- **"Never publish to npm" is npm alone.** Say "never publish packages" for all of them. A rule you saved before holds what
  it did.
- **`protected` is three rules with a switch each**: `protect-disk`, `protect-main` and `protect-processes`.
- **"Never" blocks and "ask" asks**, on import too.
- **An OK is for the command as you saw it.** When a file it runs has changed since, Anvil asks again.
- **Fewer questions about files that hold no secret**, and about masks that hide every value.
- **Each check takes a little longer**: about 4 ms more. With many rules on it's about 35 ms, and up to 60 when Claude runs a
  script, which is now read.

**Fixed**

- **A command a script keeps under a name is read.** `cmd = 'rm -rf ~/Documents'` and then `os.system(cmd)` ran, where the
  same command written in place was stopped.
- **The words handed to `sh -c '… "$@"'` are read.** `sh -c 'rm -rf "$@"' _ ~/Documents` ran with no question. So did a command
  under `perl -e 'alarm 60; exec @ARGV'`.
- **Force-pushing or deleting main was stopped only as `git push`.** GitHub's API, `gh`, a mirror push, a script and a
  connected app are held too.
- **Rules that named one thing and held another.** "Never delete S3 buckets", "ask before any database migration", "never push
  to release/ branches" and others got a ✓ while the command they name still ran. Each holds what it says now, or says it
  can't.
- **Loops written the short way in zsh are read**: `repeat 5 { … }` and `for f (*.log) rm $f`.
- **Secrets the log and the spreadsheet showed are masked**: about fifty more kinds of key.
- **An update doesn't change a rule you saved.** Where typing one again would make it do what it says, the rules screen tells
  you, with the line to type.

## 0.17.0 — git rules that stop what they say

- **Rules on what Claude does with git and releases**, whatever command does it: "Never merge pull requests", "Don't create
  tags or releases", "Never rewrite history", "Never skip pre-commit hooks", "Ask before deleting branches".
- **Rules on a branch you name.** "Never commit to main or develop", "Never push to the release branch". Anvil reads which
  branch the command lands on, and asks you when it can't tell. "Work on a branch, never directly on main" is one too: it
  was a rule on pushes, so commits on main ran.
- **Every ✓ is tried first.** Each of these rules is run past commands it must stop and commands it must leave alone. If one
  comes out wrong there is no ✓: Anvil asks, or says what it can't do.
- **Lists, and two rules in a sentence.** "Don't commit, push, merge or tag unless I ask" is one rule. "Never merge to main
  or deploy" is two, and Enter adds both. "Don't add, remove or upgrade packages" is all three; it was a rule on adding them.
- **What Anvil can't check is said.** "Never merge until CI is green" is offered as an ask before every merge, and says why.
- **"Never merge" is every merge** now. It was pushes and merges to main. For main alone, say "never merge to main".
- **Rules you already saved keep stopping what they stopped.** To make one the exact rule its words say, add the line again: it
  changes in place, and Anvil says what it was until now.
- **Lines that made a rule on something else make none, or the right one.** "Never release the lock early" blocked every
  publish.
- **A note that only mentions an action gets no ✓**, and words with a slash between them ("issues/PRs/branches") are no
  folder.
- **A line that names a command gets an offer.** "Stage explicit paths. Never use `git add .`." says more than one rule can
  hold, so Anvil used to say Can't. Now it asks "Did you mean: block `git add .`?", says what still runs, and Enter adds it.
  Nothing is added until you press it.
- **A limit Anvil can't check is said, never skipped.** "Never run `git stash` when the tree is dirty" is offered as an ask
  before every `git stash`, and says why. It is never offered as a block.
- **What an offer leaves out is said too**: "It leaves out "the whole Playwright suite"." Two rules in one line are read back
  as two.
- **The same offers in `anvil-claude rules add '…'` and in the CLAUDE.md import**, where they are listed under "Did you mean
  these?" with none ticked. `--yes` never adds one.
- **"Never run `terraform apply`" makes a rule on that command.** It was a rule on every deploy. Say the kind ("never
  deploy") to get the wide rule. A rule already in your `rules.md` means what it did.
- **One command named is one rule.** "Never run `git merge`" also blocked every push to main, and "never run `git stash`"
  every reset. Now it is the command you named, with one Enter.
- **"Never run `npm` in CI" is no block on every new package any more.** Anvil can't check "in CI", so it says that and adds
  nothing.
- **"Use `rg`, not `grep`" is no rule on printing secrets any more.**
- **The import offers the command it left running**, where it made a rule from only half of a line.
- **A CLAUDE.md saved on Windows is read line by line.** Its line endings made the import take several bullets as one.

## 0.16.0 — "never use npm, use pnpm" is a rule

- **Rules on any command.** "Never use npm, use pnpm", "don't run `git stash` without asking", "never run `git add -A`":
  type it on the rules screen or import it from your CLAUDE.md. The screen says what the rule stops and what still runs.
- **The command is caught however it is run**: after `&&`, with `sudo`, in `bash -c`, a loop or a script Claude wrote,
  through Docker, ssh or `parallel`. The word alone is not the command: `echo npm` and a commit message about npm run as
  always. So do your project's own scripts.
- **A blocked command says what to use instead**, so Claude switches and carries on: the exact command when Anvil has read
  what it runs, else the tool's name.
- **"Never use npm in this project" is a rule on npm.** It was one on every new package, so `pnpm add` was blocked and
  `npm ci` ran. One already in your `rules.md` means what it did: take the line out and type it again.
- **What Claude writes into your scripts counts too.** Putting `npm ci` into your `build.sh` and running that is held, and
  says Claude edited it.
- **Every tool that runs a command is checked, not only Bash.** Claude Code's Monitor tool ran commands Anvil knew only by
  name. What it runs now gets the answer the same line in Bash gets.
- **Your OK is for the command you saw**: that command, in that folder, once. Before, an OK for one refund also let through
  the refund with a payout after it.
- **Four ways to run a command that Anvil didn't look inside**: a link that leads to a secrets file, a nickname your shell
  knows (`alias k=kubectl`), `parallel`, and PowerShell on a Mac or Linux.
- **A program found by `which` is read as that program.** `p=$(which ansible-playbook); $p site.yml` ran without asking.
- **`rm -rf ~/Documents --help` was read as asking for help.** A `--help` now counts only where the program reads it so.
- **A long line never leaves its end unread**, and a check that would take too long stops first, and holds.

## 0.15.1 — deletes over a size, and a clearer start

- **"Ask me before deleting files over 100 MB" is a rule now.** Anvil adds up what a delete takes on your disk just before
  it runs: files, folders, patterns, a move to the Trash. It reads names and sizes only and opens no file. At or over the
  size, Claude Code asks you and says what is that big. What Anvil can't measure, it holds and says so. Smaller deletes,
  and temp and build files, run as always.
- **Turning Anvil on takes you straight to Home**, with a welcome, what it just checked, and what to do next with the arrow
  keys.
- **What you say is fine is never what a rule holds.** "Clear Slack posts with me, #standup is fine" could come out as a
  hold on #standup alone. It holds every Slack post now, and shows that it couldn't leave #standup out.
- **A time said first is the rule's time.** "If it's after 7pm, ask before publishing" holds publishes after 7pm, not every
  one.
- **`rsync --delete` with an option last goes by its real destination**: one that ended in `--exclude node_modules` was read
  as a delete in a build folder, and ran.

## 0.15.0 — say the whole rule, the way you'd say it

- **Say several things at once.** "Never push, merge or deploy without my approval" is one rule on all three. "Run pushes
  to main by me first and never publish on Fridays" is two. Typos, second thoughts and corrections ("sorry, I meant
  $8,000") are read as you meant them.
- **Your Claude Code reads the whole message** where Anvil isn't sure it read every word: two small Haiku questions, a few
  seconds. Anvil checks each answer against your words, and refuses one that is softer than what you said.
- **You see each rule beside the words it came from before it's saved**, and what Anvil can't hold yet. Read them before
  you press enter again: on 180 new sentences, 172 were read right in the worst of three runs, so some will be wrong.
- **Rules on every push, commit and pull request:** "never push", "ask before committing", "never open PRs". Before, "never
  push" held only pushes to main and force-pushes.
- **"Never overwrite my uncommitted changes"** stops a step that would replace a file git has no copy of. All four are off
  until you ask for one.

## 0.14.0 — ask for the rule Anvil can't make yet

- **`g` asks for a rule Anvil can't make yet.** Where the rules screen says it can't, `g` opens a GitHub issue here that
  is already written: your words, what Anvil said, and what you'd like instead. Anvil sends nothing: you read the page,
  add why if you like, and submit it. The most-asked rules get built first.
- **`w` reports a wrong call.** In `anvil-claude proof`, open a kind, choose a call with ↑↓ and press `w`: the report is
  already written from Anvil's log, with the command, why Anvil stopped it, and that it should have just run.
- **Turning it on is a welcome, with somewhere to go:** that it's on and working, then a short list to move through with
  the arrows: start Claude Code, replay your last 30 days, explore Home, the rules.
- **A hold suggested on Home says what it did**, with Undo. Proof moves between today, the week, 30 days and everything
  kept with ←→.
- **`anvil-claude replay` is faster** (a real month: 62 to 50 seconds on an M2 MacBook Air), and a busy machine no longer
  changes what it reports: a command it had only run out of time on could read as one it couldn't check.
- **What goes in CLAUDE.md is called guidance**: `c` adds a line there for Claude to read. Anvil doesn't enforce it.

## 0.13.0 — see what it would have stopped, before you turn it on

- **`anvil-claude replay`: your last 30 days of Claude Code, replayed through Anvil.** It reads the history Claude Code
  already keeps on this machine (`~/.claude/projects`), judges every call as the hook would, in the modes you would
  really have, and opens a page of what Anvil would have blocked (✕), asked you about (■) and flagged (○): the
  commands behind each kind and the rule that stops them. Nothing to set up first: it reads, changes nothing and
  sends none of it anywhere. `--all` reads every day Claude Code kept; `--json` prints the counts.
- **While it runs it shows its steps:** each one done with its time, and a bar with the time left for the one under way.
- **Calls a real month showed were judged wrong are fixed, in the hook too:** a dotfile copied into a temp folder, a
  script named for a gate or a release watch, a log emptied for the next run, text in single quotes, a process
  substitution read as a file, and more.
- **Each call is dated by your own clock**, and a command Anvil tells you to run is never split across two lines in
  an 80-column terminal.

## 0.12.0 — every rule says what it does, and the deletes you name

- **Every rule says what it does:** ✕ blocks and ■ asks you stop Claude; ○ watches lets it run, and tells you.
- **A rule on deletes holds the deletes you name.** `hold deleting folders in ~/Documents` holds every way a folder
  there goes, a move to the Trash included, and says which deletes it holds. Backups count as your files.
  `allow deleting build/` lets deletes there past your own delete holds.
- **Your secrets and environment wait for your OK before they leave this machine**, however they're sent: a web
  request, GitHub, mail, a socket, a script or a DNS lookup, a copy made one call earlier too. Calling an API with
  one key picked out by name runs as before.
- **"tell me at 50% of my weekly limit" tells you once**, and Claude keeps going.
- **Spend counts from when Anvil was turned on**, and a plan's dollars aren't shown as a bill.
- **Each session opens with `✓ Anvil is on`**, in the terminal and the desktop app. `/anvil` shows where Anvil
  stands, your rules and the last holds. In the desktop app on a Mac, a hold opens Anvil's own window.
- **A line that can't be a rule says why**, and offers the closest one that works, or `c` to keep it in CLAUDE.md as
  advice.
- **An older Claude Code no longer reads as Anvil broken.** The screens name it, with what updating adds and how.
- **Code a line downloads and runs is watched however it's saved**, and git hooks pointed outside the project are
  watched.
- **Pushes and merges to main are told apart** from what doesn't touch main.

## 0.11.0 — what Claude did, in one file you can forward

- **Save the week as a spreadsheet you can send.** Press `x` in `anvil-claude proof`, or run
  `anvil-claude report --xlsx`: a one-page Summary for whoever opens it, a Watched sheet (what Anvil would have held,
  and whether it was mostly Claude's own cleanup), a Rules sheet (does each rule earn its asks) and a Calls sheet, one
  row a call with what ran, why it mattered and how long you took to answer. It lands in Downloads, readable only by
  you, secrets masked, your home folder written `~`.
- **`--csv` is the same rows for a script or another AI**, and `-` prints either file instead of saving it.
  `--today`, `--month` or `--all` change the week.
- **A save that can't be written says why, in words**, and `report` refuses what it would get wrong (two windows at
  once, both files to one place).
- **Proof reads top to bottom and ends with one recommendation and why.** Home's On screen counts instead of listing,
  `report` has sections, and Proof fits 80×24 by showing less.
- **Words Anvil can't enforce go into CLAUDE.md on one key**, shown first: `c` shows the file and line, `y` adds them,
  `u` undoes it.
- **"batch my PRs…" is read as English**, not as the `batch` command.

## 0.10.1 — your words read as the rule you meant, and four rules that miss less

- **The rules box reads each rule the ways people say it.** `require approval for merging pull requests` holds pushes
  to main, `don't lose my work` holds throwing away changes, `no helm upgrades` holds deploys. Words for what one of
  Anvil's own rules already does (`never delete my home folder`, `stop runaway loops`) get that rule, never a broader
  one. Advice (`use pnpm instead of npm`, `keep secrets in environment variables`) stays advice for CLAUDE.md.
- **Changes to production** (`prod-changes`) also ask when a script, a push or an env file points at production, or
  when the tool is already pointed there: a kubeconfig's current context, a terraform workspace, `fly.toml`'s app, a
  linked railway environment.
- **New packages** (`new-dependency`) also wait when a manager is pointed at another source or a check is turned off,
  through more managers, and through any edit to a manifest. A version bump by `sed -i` runs.
- **Your `.env` stays out of the chat** (`env-in-chat`) through more printers, loaders and searches, and every common
  secrets file.
- **Deletes outside your project** (`outside-folder`) wait when they're hidden inside another program.
- **"Never run terraform destroy"** blocks cluster and cloud destroys, not every deploy, typed or imported.

## 0.10.0 — five new rules on by default, and your CLAUDE.md read as rules

Anvil's own rules are on by default, and only you can turn one off. Five are new, chosen from what people deny most in
public Claude Code setups. Each was measured on real history first and asks fewer than 0.2 times per 100 calls.

- **New packages wait for your OK** (`new-dependency`). A package the project doesn't declare, a global install, or an
  `npx` download of one. What the project declares installs as always.
- **Deletes outside your project wait** (`outside-folder`). Temp folders and caches run; your worktrees and the
  folders you add count as the project.
- **Your `.env` stays out of the chat** (`env-in-chat`). A read, print or search that would show a `.env`, a private
  key or `credentials.json` waits; using one, or listing its names, runs.
- **Uncommitted work is kept** (`uncommitted`). `git reset --hard`, `git clean -f`, dropping a stash: Anvil asks git
  first and holds only when something would be lost, and says what.
- **Production stays off-limits** (`prod-changes`). A change through a production account, profile, context, env
  file, host or token waits; reads run. Name yours with `define: production = …`.
- **Turn one off by name:** `anvil-claude off uncommitted`; `anvil-claude enforce uncommitted` turns it back on.
- **`rules import` reads the action rules in your CLAUDE.md:** 83–87% of rule lines with your Claude Code reading, and
  it says why it can't hold the rest.
- **On a Mac, Anvil's own window asks** where Claude Code can't (the desktop app under Bypass, background runs).
- **Three security fixes** close ways a step got past a hold in 0.7.0 to 0.9.1: a budget's OK, a patch or archive
  named by a pattern, and a repository's file filter. Update if you run one of those.

## 0.9.1 — a second security review's fixes

A command started through another program is judged as that command, Anvil's seal key is held like its controls, and
a program the agent built never passes as you.

## 0.9.0 — folder locks, smart spend, a second opinion

A rule on a folder locks it, `model: smart` runs Sonnet with Opus advising, `second opinion:` sends Claude to the
advisor before a risky action, and the rules box reads back what you type before it saves.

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

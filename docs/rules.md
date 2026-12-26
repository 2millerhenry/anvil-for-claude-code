# Your rules, caps, budgets and model rules

Anvil checks every action Claude Code takes. This guide covers the rest: your own rules in plain words, limits on what
the agent does and spends, and the model each kind of work runs on. You change all of it in your own terminal, never
from inside Claude Code.

| To | Run |
|---|---|
| see every rule and limit, and what each does now | `anvil-claude rules` |
| change them one by one, with arrow keys | `anvil-claude rules edit` |
| add one in plain words | `anvil-claude rules add "hold: deploys"` |
| turn your CLAUDE.md into rules | `anvil-claude rules import` |
| remove one | `anvil-claude rules remove <id>` |
| apply a rules.md you edited | `anvil-claude sync` |
| turn one of Anvil's own rules off, or back on | `anvil-claude off <name>` · `anvil-claude enforce <name>` |
| see where each limit stands this week | `anvil-claude report` |
| print this guide | `anvil-claude help rules` |

Through npx, every command here works as `npx @useanvil/claude-code …` too. `anvil-claude help rules` prints this guide
in your terminal.

## What a rule covers, and what it doesn't

A rule is about a **kind of action** Claude takes: pushes to main, deploys, new dependencies, deletes, production
accounts, database destroys, force-pushes, throwing away uncommitted work, `.env` files, publishing, app changes,
writes to other services, changes outside the project, printing secrets, helper agents, paid compute, background jobs,
running as root, killing processes, tunnels, copying a database here, and crypto transactions. On each you can hold,
block, watch or switch off; cap how often it happens; or tie it to a model. Budgets limit what Claude Code spends,
whatever it does.

**Pushes, commits and pull requests** are daily work, so Anvil stops none of them until you ask:

| You write | It covers |
|---|---|
| `never push` · `ask before pushing` | every push, to any branch, with pushes and merges to main and forced ones |
| `never push to main` | pushes and merges to main; a push to another branch runs |
| `never commit without asking` | every commit: `git commit`, `--amend`, `git revert`, `git cherry-pick`, `git am` |
| `ask before opening a PR` | every pull request opened (`gh pr create`, `glab mr create`); merging one has [a rule of its own](#rules-on-git-and-releases) |

Anvil sees that one is made, and on which branch ([Rules on git and releases](#rules-on-git-and-releases)), not what is in
it. So `never commit generated files` and `never push broken code` can't be held by themselves: it says so, and offers the
rule on every one. It doesn't see a pull request finished in the browser (`gh pr create --web`), and a commit in a temp
folder outside your project isn't counted.

**Your uncommitted work, file by file.** Anvil asks before every change is thrown away at once (`git reset --hard`,
`git checkout .`) from the start. Losing one file is stopped only when you ask:

| You write | It covers |
|---|---|
| `never overwrite my changes` · `ask before overwriting files` | a file of yours replaced whole (`cp`, `mv`, `>`, `tee`, inline code, Claude's Write tool) or put back as git has it (`git checkout -- app.ts`, `git restore app.ts`) |
| `never revert my changes` · `protect my uncommitted work` | the same, and everything else that throws git work away, deleted branches too |

It stops one only when two things are true: git doesn't have what is in the file now (changed since you committed or
staged it, never added, ignored, or in no repository), and that isn't only Claude's own work from this session. So new
files run, and so do edits to part of a file, files git has a copy of, build output, logs, temp files, and Claude
starting over on a file only it has changed. When git can't say, it stops it, and says so.

- **Not seen:** what a script file or a program writes by itself (`python build.py`), a folder copied or unpacked over
  yours (`cp -r`, `rsync`, `tar`, `unzip`), files a command finds as it runs (`xargs`, `find -exec`, `parallel`, `git
  submodule foreach`), a file inline code names only as it runs (`for f in files: open(f, 'w')`), a connected app's file
  tool other than a file server on this Mac (filesystem, Desktop Commander, Serena, a JetBrains IDE), and a file you
  change while a command of Claude's, or a hook of yours, is running.
- **Taken for yours:** work left uncommitted by an earlier session of Claude's, or from before `/clear`, and a file some
  other program changed (a dev server's generated file). It asks when it needn't.

Words are read three ways, and the first that places them wins, in the box, `rules add` and rules.md alike:

1. **A command** (`docker push`, `kubectl delete`, `crontab -e`) is read by the hook's own classifier, so the rule
   holds what the hook will see when Claude runs it.
2. **Plain words** are read by each kind's names and the phrases people use: "deploys", "delete the database" (a
   database destroy, not every delete), "copy the production database" (a copy, not a destroy).
3. **Anything else** goes once to your own Claude Code (Haiku, through your login), unless you run with `--no-model`.

The reading is kept with the line, so a later `sync` never changes what an unchanged line means.

**Say it however you'd say it.** The box takes the asking off and reads the rule inside; your words set the verb:

| Said | Becomes |
|---|---|
| "hold …", "ask before …", "ask first", "unless I say ok", "only when I ask", "until I've reviewed it", "need my approval", "check with me", "wait for me", "without asking", "without my OK", "nothing goes to main without me", "show me the diff before you commit" | a hold |
| "block …", "never …", "don't …", "don't let Claude …", "make sure it doesn't …", "stop it from …", "stay out of …", "leave … alone", "leave … to me", "shouldn't", "no pushes …", "aren't allowed anymore" | a block |
| "watch …", "keep track of them", "a heads up whenever …" | a watch |
| "off …" | off |

Asking for your OK wins wherever it sits: `never deploy to live without asking` is a hold; "even with my OK" keeps a
block. In the box, other words hold. An amount, a recipient, a part or a time said inside the asking is read as if said
plainly, never dropped: "I'd like Stripe refunds over $500 to wait for me" holds refunds over $500.

**One approval covers the list it closes:** `never push, merge or deploy without my approval` is one hold on all three.
What says its own verb is its own rule: `never force push, and never deploy without my approval` blocks one and holds the
other. An item on another app, or one Anvil can't hold, is never left out: it becomes a rule beside the first, or is
shown as not covered. Apps named together share what is said of the last one: `no Stripe or PayPal refunds over $500`
is a rule on each one's refunds over $500.

**Words that take a stop back never make one:** `stop asking about deploys` and `you can push` add nothing. The box
says how to turn a rule off; `rules add` says what holds that step now (a line of yours, one of Anvil's rules and its
`off` command, or nothing) and what still waits whatever the words say.

**Said the messy way:** a slip in a step's word reads as the word (`dont comit`, `drop the databse`). A change of mind
later takes the earlier rule back for the step it changes: `no commits. ok fine, commits are allowed, prs arent` blocks
pull requests alone. A yes or a no beside each step is its verb (`commits yes, pushes ask me, force pushes no`), and
`anything but sudo` blocks sudo. Why you want a rule (`customers read that channel`) and what a step sets off (`every
merge to main publishes a release, so ask before merging`) add nothing to it. `make sure …` said alone is care for Claude
to take, and is shown as not read as a rule.

A rule corrected as you say it is read as corrected: `Hold Stripe refunds above $800. Sorry, typo, I meant $8,000.`
holds refunds over $8,000, `no wait, #announcements` moves a rule on #general there, `On second thought, just flag them`
makes a block a heads-up, and `Actually, make that every repo` widens it. A permission with one thing kept back is the
rule on that thing: `push wherever you like, just not main` blocks pushes to main, `run whatever scripts you need but
sudo needs my ok` holds sudo, and `refund small stuff in Square whenever, anything over $750 I wanna approve` holds
Square refunds over $750. An app said first (`gmail: dont send a single email w/o me seeing it first`) or pointed back
to (`Half the team is on Outlook, so ping me whenever you send an email through it`) is the app the rule is on. `i mean
it` is said for emphasis, never as a correction, and a sentence of two rules (`you can commit freely but never push to
main and ask before any deploy`) is read as two. A correction said after two rules that could each be the one
(`Hold refunds over $8,000, block payouts over $5,000. Sorry I meant $800.`) is shown, whole, as not held: Anvil can't
tell which rule it's of, so say that rule again. So is one Anvil can't read (`block slack, no wait, slack is fine, I
meant email`): what you changed it to is shown, never dropped. An apology (`sorry for the hassle`) takes nothing back.

**Not a rule, and said so:** an everyday command typed alone (`npm ci` "runs as always", with the words that make it a
rule), an everyday step (`running tests`: "it isn't one of the risky kinds"), guidance (`write tests first`: "guidance for Claude goes in CLAUDE.md"), a file it can't place as
a path (`modifying config files`: "name the file or folder as a path"), and every file (`touch any file`: "that's every
file: hold a kind instead"). `npm install` typed alone is the rule on new dependencies. A kind named with no verb (`deploys`) asks which one. Words for
what one of Anvil's own rules already does (`never delete my home folder`, `stop runaway loops`) get that rule, on or
off as it is now, never a broader rule of yours.

### Rules on a command

Name a command, and the rule is on that command, however it is run:

| Typed | What it stops | What still runs |
|---|---|---|
| `never use npm, use pnpm` | every `npm`: `npm ci`, `cd web && npm test`, `sudo npm i`, `bash -c 'npm ci'` | `pnpm`, `npx`, `echo npm`, `grep npm README.md` |
| ``never run `git add -A` `` | `git add -A`, `git add --all` | `git add src/app.ts` |
| `never use --no-verify` | a commit or a push that skips the hooks, `git commit -n` too | every other commit |
| ``never run `npm run build` `` | that script, by any spelling npm takes | `npm run build:web`, `npm test` |
| ``never run `pytest` directly, use `uv run pytest` `` | `pytest`, `python -m pytest` | `uv run pytest` |
| `never use python, use .venv/bin/python` | `python a.py`, `python3 a.py` | `.venv/bin/python a.py` |
| ``never run `git stash` without asking`` | asks before every `git stash` | `git status`, `git diff` |

In a terminal, put a rule that has backticks in single quotes: inside double quotes your shell runs what is between them.

**What to use instead.** Say it in the rule, and Claude is told it and carries on. It gets the exact command (`npm ci` is
`pnpm install --frozen-lockfile`) where Anvil knows the two do the same work and has read what it runs, else the tool's
name, with a note when not every script was checked. With no replacement in the rule, Claude is told to go on without
the command. Anvil never offers one that another rule of yours stops.

**Whose command it is.** The rule is on what Claude runs. Your project's own scripts run as they always did: `never use
npm` leaves a `build.sh` that calls npm alone. A line Claude writes into a script is Claude's: running that script is
stopped, and the message says Claude edited it.

**Said shorter.** A ban said in fewer words is read too, and shown back as a question before it is a rule:
``no `--no-verify` ``, ``never raw `cargo test`, use `make unit` ``, ``Off limits: `docker system prune` ``. Enter adds what
the question says, and nothing is a rule until then.

**The name.** After "use" it must be a program Anvil knows, since `never use any` is about code. A name Anvil doesn't know
may be a script: it says so, and `` never run the `acmectl` CLI `` makes the rule on a program. A command with a kind of
its own keeps it: `never run git push` is the rule on pushes. Where that kind reaches past the command, the rule is on the
command alone: ``never run `terraform apply` `` blocks `terraform apply`, and `never deploy` is still every deploy. Where the
line says more than that, it is asked: "Did you mean: block `terraform apply`?". In a CLAUDE.md, `rules import` keeps the wider rule. A command that only makes a commit or adds a package on its
way is that command alone: `never run git rebase` leaves `git commit` be. One use of a command ("in CI", "while the server runs")
is one Anvil can't tell apart, so it offers to ask every time ("Did you mean: ask before every `cargo update`?") and says
which words it can't check. Where that would stop Claude all day (every `npm`), it says so and offers nothing.

**What it can't see:** a line a program puts into a script by itself (`git apply`, a Python script that edits files), what
a compiled program runs inside, and a script over 64 KB. A command whose name is only made as it runs is held where Anvil
can tell that much.

### Rules on git and releases

Say what Claude shouldn't do, and the rule is on that, whatever command does it:

| Typed | What it stops | What still runs |
|---|---|---|
| `never merge pull requests` | `gh pr merge`, `glab mr merge`, the same through `gh api` | opening one, `git merge` |
| `never commit to main or dev` | commits, merges and pushes there | all of it on any other branch |
| `never push to the release branch` | pushes to `release` and to any branch named `release/…` or `release-…` | pushes to any other branch |
| `never force push to develop` | force-pushes there | plain pushes, and force-pushes of your own branch |
| `never create tags or releases` | `git tag v1`, `gh release create`, `npm version patch` | `git tag --list`, commits |
| `never rewrite history` | rebases, amended commits, force-pushes, `git filter-branch` | new commits, merges |
| `never skip pre-commit hooks` | `--no-verify`, `HUSKY=0`, another `core.hooksPath` | commits that run them |
| `never upgrade or remove dependencies` | `npm update`, `pip install -U`, `pnpm remove` | `npm ci`; adding one has its own rule |
| `ask before deleting branches` | asks before `git branch -D`, `git push --delete`, `gh pr merge --delete-branch` | listing them |

The others: closing, approving and commenting on pull requests, auto-merge, issues, making and switching branches, version
bumps, rebasing, amending, squashing, cherry-picking, reverting, resetting, stashing. A list is one rule (`don't commit, push,
merge or tag unless I ask`), and two different rules in a sentence are two (`never merge to main or deploy`).

- **Tried before the ✓.** Anvil runs the rule past commands it must stop and commands it must leave alone. Where one comes
  out wrong there is no ✓: it asks, or says what it can't do.
- **The branch is the one checked out where the command runs.** Anvil reads the line (`git checkout main && git commit`),
  then the repository. Where neither says, it asks you. Which branch a pull request goes to is on GitHub, so `never merge
  to main` stops every one, and a rule on another branch's merges or commits asks.
- **What limits a rule and no command shows is said.** `never merge your own PR`, `never merge until CI is green`: "Did you
  mean: never merge pull requests without asking? Anvil can't check "your own", so it asks every time."
- **Your project's `package.json` scripts are read for these.** `npm run release` that runs `git tag` is stopped by
  `never create tags`. A `Makefile` isn't read.
- **What to use instead still runs.** `never force push, use --force-with-lease instead` stops `git push --force` alone.
- **A rule saved before 0.17 keeps stopping what it stopped.** `block: merge PRs` was every push to main too. Add the line
  again and it becomes the rule above, in place: "until now a rule on: push or merge to main".

### Narrowed rules: one app, one file or folder, one target

A rule can name part of a kind. It only adds a stop: it never makes another rule, one of Anvil's own, a cap or a budget
weaker. What it can't read, it holds, and the held message says why ("Anvil can't tell which environment this deploys
to"). Before you add it, the box shows what it matched and what still runs. The conditions below work the same way.

| Typed | What it holds | What still runs |
|---|---|---|
| `hold Stripe changes` | Stripe's MCP tools that change something, writes to `api.stripe.com`, the `stripe` CLI | Stripe reads, every other app |
| `never send email through Gmail` | sends, replies and forwards through Gmail | drafts (a draft is a change too: `hold Gmail changes` holds them) |
| `at most 5 Stripe refunds a day` | the sixth Stripe refund that day | everything else, uncounted |
| `don't touch migrations/` | Write, Edit, MultiEdit and NotebookEdit there; `>`, `tee`, `sed -i`, `cp`, `mv`, `rm` into it | reads, writes elsewhere |
| `hold deploys to production` | `vercel --prod`, `railway up -e production`, `fly deploy` (its default may be production), any deploy it can't place | `vercel deploy` (a preview), `fly deploy -a api-staging` |
| `never run terraform destroy` | cluster and cloud destroys: `terraform destroy`, `pulumi destroy`, `cdk destroy`, `kubectl delete namespace`, `gcloud projects delete` | `terraform apply`, `vercel --prod`, every other deploy |
| `hold pushes to main in billing-api` | pushes to main and `gh pr merge` in that repository, read from the checkout's remotes | pushes to main elsewhere |
| `hold deletes outside the project` | `rm -rf ../other-project` | `rm -r src/old` |
| `ask me before deleting files over 100 MB` | `rm render.mov` when it is 100 MB or more, `rm *.mov` when they add up to it, a folder that holds that much | smaller deletes, temp and build files |

**Deletes over a size** are measured on your disk, just before the delete runs: names and sizes only, no file is
opened. Everything one command takes counts together (files, folders, patterns, `find … -delete`, a move to the
Trash), with what it moved there first (`mv render.mov old/ && rm -rf old`). The size can be said anywhere ("if it's
over 1 GB, ask before deleting it"), with a place ("over 5 GB in ~/Movies"), for folders alone, or for permanent
deletes alone. 1 GB is what a Mac shows as 1 GB, and "over" includes a file of exactly that size. What Anvil can't
measure within a second, or can't see (a remote machine, a name only a script knows), it holds, and says so. Only
"this big or bigger" is a rule: "under 10 MB", "between 10 and 100 MB" and a size on database tables or cloud storage
are Can't yet. Replay can't count these: how big a past delete was isn't in your history.

An app is known by its MCP server's name, the claude.ai and Claude app connectors you've connected, its API's host and
its CLI: names only, never a server's command, settings or key. A secrets file (`.env.production`) is already covered
by the secrets kinds, and the line says so. Claude Code's own `Edit(…)` and `Read(…)` rules cover files too, without
the one-time OK. Neither sees a script that builds its paths as it runs; a `block:` on a folder also locks it at the
operating system (Locked folders, below).

### Every rule you type gets one of three answers, said first

The box, `rules add`, the rule's row and `sync` all answer in these words:

| State | What it means | Enter in the box, or `rules add` |
|---|---|---|
| ✓ **Ready** | it does what you asked; under it, what still runs | adds it |
| ▲ **Catch** | it works, with one difference, said before anything else | adds it anyway; its row keeps the catch |
| ? **Can't yet** | Anvil can't do part of it, and offers the closest rule it can. On a command it asks: "Did you mean: block `git add .`?" | adds what it offers. On a command, `rules add` asks first ("Add it?"); in a script, or for any other rule, it prints the command to run. With nothing near, adds nothing |

Words the box adds nothing for (guidance, or a rule with nothing near) can go where Claude reads them: once enter has
said why, c (or tab) shows the file and line first: the project's CLAUDE.md (made if it has none), or
`~/.claude/CLAUDE.md` outside a project. y adds them, once, under "Added from Anvil", and u undoes it while the file
is as Anvil left it. Claude reads it; Anvil doesn't enforce it, and the screen says so.

**Ask for a rule Anvil can't make yet:** where the box says it can't, g opens a GitHub issue in your browser,
already written: your words, what Anvil said, and what you'd like instead. Anvil sends nothing: you read the page, add
why if you like, and submit it, or close it. The most-asked rules get built first. On a read-back that
covered only part of what you typed, g asks for the rest. With no browser here (over SSH, or Linux with no display),
the screen shows the link to open anywhere. In `anvil-claude proof`, ↑↓ chooses one of a row's calls and w reports it
as a wrong call the same way. Words about what is in a
pull request say why they can't be a rule (Anvil sees the command that opens or merges a PR, not what's in it); enter
adds the closest, holding every pull request opened (or every one merged, for words about merging).

**Catches**, each said first:

| Typed | Said first |
|---|---|
| an app not connected here: `hold Shopify refunds` | "Shopify isn't connected to Claude Code here: this covers its API now, and its tools once you connect it." Its row says "not connected yet" until you connect it. |
| a category: `never send emails` | "It covers the 23 email apps Anvil knows, not just Gmail, and mail sent from the terminal." |
| production: `hold deploys to production` | "A deploy that doesn't say where it goes waits for your OK too: Anvil can't tell it isn't production." |
| a destroy's command: `terraform destroy` | "It covers every cluster and cloud destroy, not only terraform's." |
| a command: `kubectl delete` | "It holds every deploy, not only "kubectl delete": Anvil's rules are per kind." |

**Can't yet**, and the closest rule offered. A rule only stops what it names: words that let part of it through ("don't
hold refunds under $50") or stop everything but one thing ("Claude may only deploy") are Can't yet, never read as a
stop on the part they leave out. A condition Anvil can't read yet is left out of the closest, so it is never narrower
than what you typed: `hold Stripe refunds over 10%` offers `hold: Stripe refunds`.

| Typed | Said | Closest |
|---|---|---|
| `hold changes to the Roadmap database in Notion` | Anvil can't narrow Notion changes to one database (Roadmap). | `hold: Notion changes` |
| `hold Stripe changes except refunds` | Anvil can't leave "refunds" out of a rule on Stripe. | `hold: Stripe changes`, refunds included |
| `hold Gmail and Slack changes` | One app per rule. | `hold: Gmail changes` and `hold: Slack changes` |
| `hold Strype changes` | No app called "Strype" is connected here. | `hold: Stripe changes` |
| `never more than 5 Stripe refunds a day` | A rule doesn't count, a cap does. | `cap: at most 5 Stripe refunds a day` |
| `never more than 100 deploys a day` | A rule doesn't count, a cap does (typed; a line written by hand in rules.md keeps the rule on every deploy). | `cap: at most 100 deploys a day` |
| `hold deploys to staging` | Anvil holds by production, not staging. | `hold: deploy` |
| `no sudo on the build box` | Anvil can't check "on the build box" when Claude acts: a rule holds every one. | `block: sudo`, every one |
| `hold Zorblax invoices` | Anvil doesn't know an app called "Zorblax", and none by that name is connected here: connect it to Claude Code, then add the rule. | none |
| `hold Stripe reads` | Anvil holds what Stripe changes: its reads always run. | none |
| `hold emails to clients`, with no clients defined | Say who your clients are in rules.md first (their domains or addresses) ("clients"). | `hold: emails Claude sends` |

A rules.md line you write by hand is never changed for you: one Anvil can't do stays an error that `sync` names, and
one applied before on its whole kind ("hold: deploys on Fridays", from before Anvil read times) keeps holding every
one after an update, and says how to narrow it: add the line again (`rules add`).

**Definitions.** Define a word once, on a line of its own: `- define: clients = @acme.com, @globex.com`. The rules
screens list definitions under your rules; a project's rules read yours, the project's own winning. Anvil reads some
itself: `my company = acme.com` (for "anyone outside the company"), `my currency = USD` (the currency a refund is read
in), and `production` and `project folders` (used by two of Anvil's own rules: The screen).

#### Enter reads it back

Where Claude Code is installed, enter reads what you typed back before anything is saved. "Block deploys. Publishes
too." is two rules; what Anvil can't make a rule of is listed as "Not covered yet" beside your words. Enter again adds
the rules (`e` edits, `a` adds one more, esc drops it). One rule read whole, with nothing else said, is added at once.

The box reads it first, by itself. One thing said plainly, a plain list ("never commit, push or deploy") and a rule in
each sentence are read at once. Where it isn't sure it read every word ("never deploy, in France we rest on Sundays": a
rule, and words that may be part of it or not), or one sentence says two things ("ask me before any refund, no
payouts"), enter asks your Claude Code about the whole message, in two small calls at the same moment: one says which of
your words each rule comes from, the other says the rules it hears. That takes a few seconds; esc stops it. The rules are
built from your own words, never from words Claude adds, and checked against them:

- a rule softer than your words (asking where you said never, watching where you said ask) isn't offered;
- nor is one with a limit you didn't say, or on less than you said;
- what one answer hears and the other doesn't, and every condition, exception or second rule no rule holds, is shown as
  not covered.

No reading of plain words is perfect, and the check can miss: on 180 new sentences it left out one hour without saying
so, and once read "#standup is fine without me" as a rule on #standup. Read the rules it shows before you press enter
again. One rule to a sentence is read best.

With no Claude Code, no answer in time, or `--no-model`, the box reads it alone, shows what it couldn't read, and says to
check the rules it made of a sentence that says two things. One rule to a sentence avoids that.
`ANVIL_READBACK=0` turns the read-back off.

**The box shows it before enter.** Once you pause typing (300 ms: `ANVIL_PREVIEW_MS` sets it, 0 turns it off), words
holding more than one rule are shown under the box: each rule ✓ beside its words, and what Anvil can't hold yet as not
covered. Words your Claude Code will read are marked "Your Claude Code reads this at enter", never guessed at. One rule
the box reads by itself looks as it always has.

#### Your Claude Code rewrites what the box can't say (off by default)

`ANVIL_REWRITE_STEP=1` turns this on. It is off by default: it doesn't yet read enough lines right, and crafted input
can still draw a softer rewrite from it. With it on, words the box can't do, can't place, or isn't sure it read whole
go to your Claude Code (one call, no tools, from an empty folder) for one rules.md line, which the box reads as if you
typed it and shows before adding ("✓ Your Claude Code rewrote it: hold: slack posts in #deploys"). It is offered only
when no softer than your words (the same verb or stronger, every condition kept, nothing narrower, no other app, kind,
part or target, nothing left out but a story or a reason); otherwise the box's own answer stays. Where the box doubts
its own reading, it says "Anvil isn't sure it read all of that": enter asks your Claude Code, tab adds what it read.

### Conditions: an amount

A rule on a money app's money changes (refunds, charges, payments, payouts, transfers) can hold only the big ones.

| Typed | What it holds | What still runs |
|---|---|---|
| `hold Stripe refunds over $500` | a refund over $500 ("a $900.00 refund is over your $500 line") | refunds of $500 or less |
| `ask before Stripe charges of $1,000 or more` | a charge of $1,000 or more | smaller charges |
| `block PayPal payouts above €1,000` | a payout over €1,000 | smaller payouts in euros |

- **Read from the call:** Stripe's, PayPal's and Square's tools, APIs (through curl) and CLIs, and Shopify's refunds
  through its Admin API, in the currency's smallest unit (Stripe's `5000` is $50.00, or ¥5,000 in yen).
- **Held, saying why:** a full refund (it names no amount), another currency (Anvil has no exchange rates), a variable
  or a script, a batch, a URL curl expands into many requests. A refund moves its payment's currency (a Shopify
  refund, its order's), which the call doesn't name, so it is read in yours only once you define it
  (`define: my currency = USD`); typed, the box offers the line.
- **Invoices** are read by their whole total where a call carries it all (PayPal's draft and its full update); sending
  one, or any other call on it, waits.
- **Can't yet:** a share ("over 10%"), an amount on what isn't money ("deploys over $500"), Stripe's and Square's
  invoices (their totals are added up apart from any one call), Shopify's other changes, amounts in tokens.

### Conditions: who a send reaches

| Typed | What it holds | What still runs |
|---|---|---|
| `never email bob@acme.com` | emails Claude sends to bob@acme.com | emails to anyone else |
| `hold emails to anyone at globex.com` | an email to an address at globex.com or its subdomains (never acme.com.evil.io) | emails elsewhere |
| `hold emails to clients`, with `define: clients = @globex.com, @initech.com` | an email to any of them | emails elsewhere |
| `never email anyone outside the company`, with `define: my company = acme.com` | an email with any recipient outside acme.com | emails only to acme.com |
| `ask before inviting john@acme.com on Google Calendar` | an invite naming him | invites to others |

- **Read from the call:** an email's and an invite's to, cc and bcc, from the app's own tools and APIs.
- **Held:** a reply or draft sent by its id (it reaches whoever the thread or draft names), a list or relay that may
  reach anyone, an address built when the line runs, an address in letters from another alphabet.
- **Your company is never guessed.** Typed, the box offers the one in your git email when it is a work address; by
  hand, a line needs `define: my company`. By hand, what Anvil can't read yet holds every send, its catch said first.
- **Can't yet:** a word you haven't defined, and who a text or a chat post reaches.

### Conditions: a time

Any rule (a kind, an app, a target, files) can hold only at some times, by this Mac's clock and time zone.

| Typed | What it holds | What still runs |
|---|---|---|
| `hold deploys on Fridays` | deploys on Fridays, all day | deploys on other days |
| `never push to main after 6pm` | pushes and merges to main from 6pm to midnight | the same before 6pm |
| `watch deploys at night` | deploys from 10pm to 6am, said with its hours | deploys in the day |
| `block force-pushes on weekends` | Saturday and Sunday | weekdays |
| `hold deploys outside work hours`, with `define: work hours = Mon–Fri 9am–6pm` | evenings, nights and weekends | work hours |

- A night crosses midnight ("between 10pm and 6am" is the evening of one day and the morning of the next); a
  daylight-saving day reads as the wall clock does. Typed, a time you haven't defined ("work hours") is offered with
  the line.
- **Held:** a call with no time, or a time zone the clock can't read (a `TZ` Node doesn't know, or an abbreviation like
  `PST` that Node names while reading UTC).
- **Can't yet:** an event ("during the launch"), a date ("on December 3rd"), a time with another condition beside it
  ("on Fridays if it's a big change").

### Conditions: part of an app

A rule on an app can name one part of it, and then holds only what happens there; what it can't place, it holds,
saying why ("Anvil can't tell whether channel C0UNSEEN11 is #general").

| Typed | What it holds | What still runs |
|---|---|---|
| `hold Slack posts in #general` | posts, replies and uploads to #general, by its name or its id | a channel Anvil knows is another, a DM |
| `hold GitHub changes in billing-api` | gh and GitHub's tools acting there: `-R`, `owner`/`repo`, a pull request's URL; a gh command that names no repository, by the checkout it runs in | any other repository |
| `watch Linear issues in the Payments team` | issues in it, by its name, key, id, or an issue's key (`PAY-12`) | another team's |
| `hold Jira issues in the PAY project` | issues in it, by its key, id or name, or an issue's key | another project's |

Slack and Linear send ids (`C04Q8…`, a team's UUID), not names. Anvil learns them from replies Claude Code has already
seen here (Claude listing channels or teams) in its session logs on this Mac, sends nothing, and keeps them in
`~/.anvil/claude/state/part-ids.json`, read and applied again, unasked, on `sync` and when the screen opens. Until it
has seen a part's id, the catch comes first ("Anvil hasn't seen #general's ID yet: a Slack post it can't place waits for
your OK until it has"). A renamed channel is held by either name. A project's `.anvil/rules.md`, which may be
committed, keeps no other channel's id.

- **Held, not run:** an id Anvil hasn't seen, a field it can't or doesn't read, a gh command outside a checkout, a
  Slack webhook (made for one channel its URL doesn't name). By hand, a part Anvil can't read keeps the app's rule,
  its catch said first.
- **Can't yet, typed:** `#general and #random` (one per rule), `except #random`, `the main channel` (name it).

## What each limit needs

Where a limit can't work, every screen that shows it says why ("can't be measured", "can't count helpers", "not checked
here"), names the Claude Code by version and path, and gives its update command.

| Limit | Needs |
|---|---|
| your rules, caps, a helper's model | Claude Code 2.1.295 or later |
| a model rule (`model: opus for deploys`) | Claude Code 2.1.304 or later; before it, only where replies are written as they stream (the desktop app, headless runs), never in the terminal |
| a budget that refuses the next message, a task budget | Claude Code 2.1.153 or later, on every Claude Code `anvil-claude on` finds |
| `model: never …` refusing a switch | Claude Code 2.1.251 or later; a message on that model is refused from 2.1.153 |
| a cap on helpers at once | Claude Code 2.1.318 or later (it reports helpers starting and stopping) |
| a plan budget (`80% of my weekly limit`) | a reading of your plan: Claude Code's status line, or its `/usage`, which Anvil asks (Budgets) |

- **An older Claude Code keeps the newer entries out.** `on` adds the entries a budget, a helper cap and a `never` rule
  listen to only where every Claude Code it finds is 2.1.153 or later (which skips an event it doesn't know). An older
  one, or one whose version can't be read, keeps them all out, and the screens name it.
- **The desktop app** reads the same settings, so everything here works there; a plan budget is read from `/usage`.
- **The Claude Code plugin** (instead of `anvil-claude on`) checks actions, refuses a message on a `never` model and a
  `/model` switch to it, and starts task budgets, but can't count helpers at once. Beside `on`, it steps aside for each
  event `on` hears, so each is answered once.

## The file: `.anvil/rules.md`

Your own rules live in `~/.anvil/rules.md`; a project's live in its `.anvil/rules.md`, which adds to yours.

```markdown
# Anvil rules for this repo
- hold: push or merge to main
- block: force-pushes
- watch: deploys
- off: sudo
- cap: at most 3 deploys a day
```

- **Format.** One rule per line: a verb, a colon, then plain words. A list marker (`-`, `*`, `1.`) is optional; other
  lines are notes, and `#` headings are fine. A line that looks like a rule but isn't read as one (`**hold:**`,
  `holds:`, `-hold:`, `> hold:`, `hold deploys`) is reported with its number. Lines inside a code block or an HTML
  comment are never rules, as the rendered file shows them.

  | Verb | What it does |
  |---|---|
  | `block:` | stops the kinds the line names, outright: no OK lets it through |
  | `hold:` | stops them until you say OK, once |
  | `watch:` | records what they would have stopped; nothing is stopped. A watched line keeps what its words say for when its kind is switched on ("Never …" blocks) |
  | `off:` | not even watched |
  | `cap:` | a limit on what the agent does (Caps, below) |
  | `budget:` | a limit on what Claude Code spends, in your own rules.md only (Budgets, below) |

- **What sync shows, and refuses.** `sync` shows every line and what it became, out of its real output:

  ```
  .anvil/rules.md in ~/code/app · 4 rules, 1 cap
    line 2   hold: push or merge to main
             → hold · push or merge to main (push-main)
    line 5   off: sudo
             → off · run as root, or run code it cannot read (sudo)
    line 6   cap: at most 3 deploys a day
             → cap · 3 deploys a day
  ```

  It refuses, by line number and with the reason, a kind Anvil can't see ("hold: tidy commit messages"), a `watch:` or
  `off:` line on one of Anvil's own rules ("protected is Anvil's own rule: switch it in anvil-claude rules edit"), and a
  cap it can't count exactly (two numbers for one window, one window twice, money in words). It says when a stronger
  line owns a line ("deploy is held by line 8") and when a line narrower than its kind covers every one.
- **Nothing applies without a yes,** or `--yes`. Without a terminal and without `--yes`, `sync` shows the change,
  applies nothing, and exits 1. With `--yes`, the lines that can be enforced are applied, and `sync` exits 1 naming the
  rest. Anvil's policy validator checks the result before it is offered.
- **The hook enforces a sealed copy.** Applying keeps the compiled rules, sealed, under `~/.anvil/claude/applied/`: all
  the hook enforces for a place with a rules.md. The `.anvil/rules.json` beside the file is the same, for reading; one
  committed, pulled or switched by git is never enforced as it is. A sealed copy changed outside Anvil stops the
  compile, and the previous rules stay until `sync` re-applies it. A rules.json from before rules.md moves into
  rules.md, every rule as it ran, on the first write or apply there.
- **Each folder needs its own yes.** A fresh clone, a second clone or another git worktree needs its own `sync` and
  yes. Until then the hook says its rules.md "isn't applied yet in this folder", never that rules hold.
- **A changed file never silently stops protecting.** A `rules.md` that changed, was removed, or can't be read keeps
  the rules applied from it before, and every call is still judged. The hook says so once per session, and `status`
  says the same:

  ```
  ▲ .anvil/rules.md changed · the rules applied before still hold
    › apply it: anvil-claude sync
  ```

- **Quick saves never apply what nobody saw.** `rules add`, `rules import`, `rules remove` and the screen's save each
  apply the whole file, so while it has edits nobody applied, each saves nothing and says "~/.anvil/rules.md has
  changes that aren't applied yet, so nothing was saved. Review and apply them first: anvil-claude sync".
- **The agent can't change the rules.** Its edits to either rules.md, either rules.json, the applied copies or the caps
  ledger, and its runs of `sync`, `rules add`, `rules import`, `rules remove`, the bare `anvil-claude` (Home) or
  `rules edit`, are changes to Anvil, held by Anvil's own rule Change Anvil (on by default; with it off, Claude could).

### Import, add and remove

`rules import` reads your CLAUDE.md files; Anvil's CLAUDE.md reader decides which lines are rules (with your Claude
Code, unless `--no-model`). A line that names a file or folder ("never hand-edit `src/gen/*.ts`") becomes a rule on it.

- **It shows each rule beside its line**, as `sync` reads the line it writes:
  `→ block: force push · blocks every force-push`, or `▲ hold: deploying to production · holds deploys to production`
  with its catch. A line rules.md can't take as written ("name the repository") is `?`, with the reason and the closest
  rule (`block: push-main`). A ✓ is only for a rule Anvil tried on real commands first: one on a command you named, or on
  [git and releases](#rules-on-git-and-releases).
- **Then it asks:** enter ("Enforce them now") writes their own `block:` and `hold:` lines, on at once; `w`
  ("Watch them first") writes `watch:` lines; esc or `q` saves nothing. A narrow or plain terminal asks in one line:
  `↵ hold these N now · w watch first · q save nothing`.
- **With no terminal** it saves nothing, and says how. `--yes` writes `watch:` lines (a script never holds unasked),
  except on a kind Anvil holds part of from the start or one of its own rules covers: there "never" saves `block:` and
  "ask before" saves `hold:`, so a line never leaves Anvil weaker than its default, and the output says why.
- **Each rule once.** Two lines with the same words keep the stronger verb; a rule on a whole kind covers a narrower
  one with the same verb (the skipped line names it); a line that gives a block and a hold adds both. A rule already in
  rules.md is never added again; one there with a weaker verb is named, to change there.
- **After `w`**, turn on a rule narrower than its kinds in `rules edit`, or by changing `watch:` to `block:` or `hold:` (each
  row says which its line asked for) and running `sync`, never
  `enforce` (that holds the whole kind).
- **What stays in CLAUDE.md:** advice, counted ("Not enforced: N lines are guidance"); lines Anvil can't hold yet, with
  why ("Anvil can hold every commit, not only these"); and a list of what may go ahead ("Fine without asking: …").
- **Reading each line with the rules box** (✓ ▲ ?) is off by default: on real CLAUDE.md files it found too few rules
  and made some weaker. `ANVIL_REWRITE_STEP=1` turns it on.

`rules add "…"` reads a sentence as the rules screen does: every rule in it, each with the verb you said ("never"
blocks, "ask before" holds, "watch" watches), and what it can't hold, with the nearest rule as a command. It shows them
and asks; `--yes` adds them unasked. `rules remove <id>` removes the line that makes that rule.

## The precedence, written once

When more than one thing speaks to a kind, this decides it:

1. **Anvil's own rules**, whatever anything says, until you turn one off on the rules screen or with
   `anvil-claude off <name>`. One that is off is left out; everything below still judges the call.
2. **The strongest explicit choice for a kind**, block > hold > watch > off: a `rules.md` line in scope (a project's
   adds to yours); a switch on this machine (`anvil-claude enforce` / `ghost` for the kind, the screen, or the
   dashboard); or `anvil-claude enforce` for every kind, which counts as a choice for each, so a later `watch:` or
   `off:` line never quietly weakens it.
3. **Anvil's default (watch)**, only where nothing says anything. So `off: sudo` silences a kind only watched by
   default, but can't override `anvil-claude enforce sudo` or `enforce` for every kind, and says so when applied.
4. **The kill switch** makes every rule at most watched. Anvil's own that are on still stop. Caps and budgets keep
   counting but stop nothing, model rules stop nothing, and no helper's model is switched; the screens say so.

## Caps

A cap lets the agent do something, just not too often or too much. Under the limit, the call runs with no prompt. At
the limit, the next one is held like any hold: Yes/No in the terminal, or a deny and one-time code elsewhere. An OK
lets that one call through, counted, without raising the limit.

| Kind | Written | Counts | Resets |
|---|---|---|---|
| Count | `cap: at most 3 deploys a day` · `cap: 1 release a week` | each action of those kinds a call runs that Anvil let run | local midnight; Monday 00:00 |
| Burst | `cap: 20 deletes a minute` · `cap: 3 force-pushes an hour` | the same, in a rolling window | rolling |
| Paid compute | `cap: 2 GPU hours a day` · `cap: 4 cloud machines at once` · `cap: $50 a day of paid compute, GPU hour = $2` | what paid-compute starts name | local midnight |
| Money | `cap: at most $2,000 of Stripe refunds a day` · `cap: no more than €1,000 in Stripe payouts per week` | what each call moves, in the cap's currency, read as a rule's amount is (Conditions: an amount) | local midnight; Monday 00:00 |
| Two limits | `cap: 2 deploys a day and 1 an hour` · `cap: 3 force-pushes a day, 10 a week` | each limit on its own, as two caps | each its own |

A money cap catches many small refunds that add up, which a threshold can't. It adds every amount a line moves, each
refund once; an amount it can't read holds the call, saying so, and takes no place. One you OK counts the whole cap, so
what is left is never overstated. The screens say it in money ("$1,200 of $2,000 used"), never as an estimate.

- **What counts.** Each capped action Anvil reads in a call: `vercel --prod && vercel --prod` is 2 deploys, as is the
  pair joined by `;`, `&` or `||` (`a || a` is 2: Anvil can't know which runs), inside `bash -c` or `ssh`, or in a
  literal list (`for e in a b`). Calls let through, approved, or answered Yes all count. A line that would cross a cap
  partway is held whole: "cap reached: 2 deploys a day (1 used today + 2 in this call; resets at midnight)".
- **What can't be counted is held,** saying so, and takes no place; one you OK counts the whole cap. That is a line of
  16 actions or more, an MCP tool's shell line of several commands, and a line that repeats something a number of
  times Anvil can't read, even when the loop isn't around the capped part
  (`for f in *.yml; do lint "$f"; done && vercel deploy` waits too): a `for` over `{1..50}`, `$(…)`, a glob or a
  variable, `while`, `until`, `select`, zsh's `repeat`, `xargs`, `parallel`, `watch`, `find -exec`, or a function
  written `name() { … }` that calls itself, also inside a quoted word a shell runs (`bash -c '…'`, `eval`, `ssh`).
- **Not counted:** a call held with a code. One asked in Claude Code's prompt counts until it is answered.
- **A refused call gives its place back:** a No at Claude Code's prompt (Anvil's or its own, anywhere), a deny by a
  permission rule or another hook, or auto mode's refusal. Anvil reads it from Claude Code's own record beside the
  call's result, never from words a command prints. Under Bypass nothing of Claude Code's own asks, so a call counts as
  it runs. A place given back is checked again for 6 hours; a count with no answer after 6 hours keeps its place.
- **Two limits on one line:** a hold names the one reached, or both; a limit that names nothing counts what the one
  beside it does ("1 an hour" counts deploys). One window twice is refused. Helpers at once stay on a line of their own.
- **Numbers** are digits ("1,000") or words ("a hundred", "a dozen"). Money is written in digits ("$2,000"); in words
  it is refused, never read as that many calls.
- **Held for another reason too:** the one reason names both ("…; and cap reached: 1 deploy a day"), so one OK covers
  both, and the approved call counts.
- **Safe across sessions.** Counts live in an append-only ledger under `~/.anvil/claude/caps`, one file per local day;
  each call reserves its place first, so two sessions can't both take the last one. A ledger that can't be written or
  read, or a day's count over 4 MB, holds the call ("couldn't check your cap …"): it never runs on a part count.
- **Each file's caps are its own.** A project's "2 deploys a day" counts only that project's calls.
- **Paid-compute caps are estimates, and say so** in `status`: Anvil sees the command, never the bill. It reads
  machines (`--count`, `--num-nodes`, gcloud's instance names), hours (`--max-run-duration`, `--hours`) and a GPU
  (`--gpus`, `--accelerator`, a GPU machine type); what a start doesn't state counts as 1, and a line with several
  starts counts each at its largest figures. A GPU cap counts every start, since a type Anvil doesn't know (p4d, g5,
  ND) may have one. A dollar cap needs your price ("GPU hour = $2"); Anvil never guesses one. "At once" counts machines
  per day (helpers at once are counted live).
- **Where caps show.** `status` shows each cap that applies where it runs, its use and when it resets; `/anvil` shows
  yours. Replay replays each cap over your history ("cap 2 force-pushes a day: reached on 1 day, 1 call would have
  waited for your OK").

## Budgets

A budget limits what Claude Code itself spends: model use in dollars, new tokens or a share of your plan. It is yours,
so it lives in `~/.anvil/rules.md`; a project's file can't hold one, and says so.

| Written | Counts | Resets |
|---|---|---|
| `budget: $50 a day` · `budget: $250 a week` | dollars at API prices: Claude Code's own figure where its status line runs, or once a session ends; until then, Anvil's estimate at list price (the desktop app) | local midnight; Monday 00:00 |
| `budget: $20 a task` | the same, for one message and everything Claude does until it stops (a helper reporting back continues it); set mid-task, it counts from your next message | your next message |
| `budget: 5M new tokens a day` | input, output and cache writes (cache reads left out) | as dollars |
| `budget: 80% of my weekly limit` · `budget: 90% of my 5-hour limit` | the share Claude Code reports: to its status line in the terminal, and to its `/usage`, which Anvil asks where no status line feeds it (the desktop app) | when the plan's window does |

- **Adding one.** `anvil-claude rules add 'budget: $50 a day'` (it shows the line and asks first; `--yes` skips the
  question), the rules screen's box, or a line in `~/.anvil/rules.md` and then `anvil-claude sync`.
- **Every session counts.** A day's or week's budget covers every Claude Code session on this computer: their spend and
  the work each has in progress (replies under way, helpers running, launches being made), so two sessions can't pass
  it together. A task's budget is its own session's.
- **At 80%**, Claude Code says so once a window: `🔹 Anvil 🔹 $40 of today's $50 used`.
- **It holds a little early, so it stops at its number.** A reply under way always ends, so each check also counts
  what's running: two more replies of the main chat and of each running helper, priced as their latest, and at a
  helper's launch its first reply (mostly the cache write of its instructions) and the launches just before it. A helper
  is priced as Claude Code will cache it (about half when another on the same model replied in the last 5 minutes);
  before any has run here its size is a guess, and the hold says so. When what's spent and what's running could pass
  the budget, it holds now ("today's budget is nearly spent: 15K of 20K new tokens, and what's running could pass it";
  a refused message says "the next replies could pass it"). The guess for running replies counts for at most half the
  budget, so nothing is held before half is used; a launch counts whole. A budget can still end over by about a reply.
- **Spent**, the next message is refused before it reaches the model, and the next action is held, each with a
  one-time code:

  ```
  🔹 Today's budget is spent 🔹 $50.12 of $50 · resets at midnight
     › To keep going, run this in a terminal (not in this chat):
       anvil-claude allow 7k2m9xqa
     › Then send your message again.
     › To change the budget instead, run in a terminal:
       anvil-claude rules edit
  ```

  `anvil-claude allow <code>`, in your own terminal, lets that task go on: send the message again, or let Claude retry,
  and Claude is told you allowed it. The OK covers this window only (a new day, week or plan window asks again), up to
  one more budget's worth and an hour at most; then the next action is held with a new code. Another budget spent still
  stops the task, and your next message is a new task. A held action gets a code, never Claude Code's Yes/No prompt, so
  the stop is the same everywhere (under Bypass, the desktop app runs a call the hook asks about). Other holds the
  budget left waiting go with the OK.
- **A model Anvil has no price for still counts,** at the newest model of its family (a new Opus at Opus 5.5's
  prices), else the most expensive Anvil knows, and every total and hold says so: "~$3.30 of $1 (claude-opus-6:
  estimated at Opus 5.5's prices)".
- **What can't be measured is said, and never enforced.** Where Claude Code can't report a plan's share (an API key, a
  Claude Code without `/usage`) or the meter can't be read, Claude Code shows "your budget … can't be measured here: …
  · not enforced" once a session, and `rules add`, Home, `report`, `anvil-claude rules` and the rules screen say so
  with the fix, never "Claude stops".
- **Your plan's share** reaches Anvil's status line after every reply in the terminal. Elsewhere (the desktop app, or
  your own status line kept by `on`), Anvil asks Claude Code's `/usage` in the background: a few seconds, no model call,
  nothing spent, at most every 5 minutes (2 near your budget), only while a plan budget is set. Anvil never reads your
  sign-in; a reading counts only for the account Claude Code signed in as (an API key's session is never held by your
  plan). A first message after an hour away goes on while the reading comes. `rules add` and `report` ask at once.
- **A day too large to count holds.** A meter day over 32 MB (about 100,000 replies) holds, as "can't be counted".
- **Nowhere to keep the OK, nothing stopped.** If the hold can't be recorded (a full disk), the budget says so and lets
  the message or action through rather than leave you with no way on.
- **Claude can't feed the meter.** Anvil's hook files run by hand and `anvil-claude statusline` run by Claude are always
  held: Claude Code runs both itself. An agent that copies Anvil's files elsewhere, or reads its seal key, can still
  forge what they record: budgets are a spending guard, not a security boundary.
- **Your messages are never read.** The message hook reads the session's id, file and folder, never the message. Where
  a Claude Code older than 2.1.153 is found, `on` writes no message hook: a spent budget holds the next action only, an
  OK lasts an hour, and Claude learns of an OK only from you. The Claude Code plugin has the message hook too.
- **Where budgets show.** Home's state line (`On · $12 of $50 today · 9 checked today`), `anvil-claude report`,
  `anvil-claude rules`, the rules screen, the screen `on` ends with, and Proof (stops by "your budget").
- **A budget is not a cap.** A cap counts what the agent does; a budget, what Claude Code spends. A line that reads as
  the other says which to write: `cap: $50 a day` gets "what Claude Code spends is a budget: write budget: $50 a day".

## Helper agents

The agents Claude launches (the Agent tool) have rules of their own:

| Written | Does |
|---|---|
| `model: sonnet for helper agents` | every helper runs on Sonnet, whatever Claude asks for |
| `model: haiku for exploring` | Explore helpers only (also `planning`, or a type in backticks: `` `reviewer` ``) |
| `cap: at most 5 helper agents at once` | the next launch waits for your OK while 5 run in the session |
| `cap: 20 helper agents an hour` | an ordinary cap (above) |
| `hold: helper agents` | every launch waits for your OK |

- Claude Code takes sonnet, opus, haiku or fable. A rule naming a type wins over one for every helper; a project's over
  yours. A fork helper always keeps the session's model, and Anvil says so once a session. Only a launch's type and
  model are read, never its prompt or a helper's reply; each switch is kept 40 days for Proof.
- Where your own permission rules deny helper launches, Anvil adds nothing; where they ask first, the switch rides on
  that ask, and the at-once cap still counts the launch.
- **Counting helpers at once** needs Claude Code 2.1.318 or later; under an older one, or the plugin alone, Anvil says
  it can't count, and never holds. A launch waiting at Claude Code's prompt keeps its place until you answer (a No
  gives it back; 30 minutes at most); a workflow's helpers count too. A helper that never reports stopping (Esc, a
  crash) stops counting 30 minutes after it last did anything.
- **With no rule at all**, more than 20 helper launches in 10 minutes in one session wait for your OK (Anvil's own
  **Launch helpers in a burst**, on by default). Your OK lets that burst go on, and the next 20 run without asking;
  past a cap of yours, each launch needs its own OK.

## The main chat's model

No tool can switch the main chat's model, and its `model` setting is your choice, so Anvil never switches it: a model
rule holds an action made on the wrong model, or refuses a switch. (Helpers differ: Claude Code lets a hook rewrite a
launch, so `model: haiku for exploring` switches them.)

| Written | Does |
|---|---|
| `model: opus for deploys` | a deploy is held unless the model making it is Opus (any kind of action: `for pushes to main`, `for publishing a package`) |
| `model: never opus[1m]` | a switch to Opus 1M is refused, and so is a message in a session on it (started there by the desktop app's picker or `claude --model`); `model: never opus` refuses Opus in any form |

- **Held on the wrong model:** "deploys need Opus; this session is Sonnet · switch: /model opus". Switch with
  `/model opus` and ask Claude to try again, or let it run once on the model it is on: Yes in Claude Code's prompt, or
  `anvil-claude allow <code>` where the hold has a code (the desktop app, Bypass).
- **Which model made the call** is read from Claude Code's session file: its latest request line (2.1.304 or later)
  and the reply, which names the model that answered. Two readings that differ hold the call, naming both. With
  neither, the call isn't held: every call the rule names says Anvil can't hear the model, and so do the rules screen,
  Home and the status line, for a week. A helper's call is judged by the helper's model, from its own file.
- **A switch refused** is refused wherever Claude Code switches (`/model`, the desktop app's picker, an SDK's
  `set_model`): Claude Code says "Model switch blocked by a PreModelSwitch hook" with the rule. Where Claude Code is too
  old for it (What each limit needs), `rules add` and the screens say a `never` isn't refusing yet.
- **A session already on a model your rules say never** (it started there: no hook can stop that) is told at its first
  action: "this session runs on Opus 1M, which your rules say never · switch with /model".
- **What the words cover.** A model rule holds the kinds its words name, and `rules add` says which: "pushes need Opus"
  covers every push, to any branch, and merges to main; "pushes to main need Opus" leaves the other branches alone.
- **Writing them.** One model rule per kind, and one `never` per model; a `never` that forbids what a guard needs is
  refused, naming the line it contradicts. Name a model as `/model` does, `opus` rather than a version:
  `never claude-opus-4-8` is refused, since a rule on Opus would also refuse the Opus you run. For an action, never
  `opus[1m]`. Words that only say where ("in this repo") are the file's to decide; a project's model rules apply inside
  it only, and win over yours there. Two rules no one model meets (`model: opus for deploys` beside
  `model: sonnet for pushes to main`) are said as the second is added; where no switch could run a held call, the hold
  offers only to allow it once (the kinds always stopped can't take one).
- **Where they show:** `anvil-claude rules` (by kind), the rules screen, Proof (`your model rule`) and `report`.
- **Claude's writes to its session files are held** from the first call, by any tool or command Anvil can read, as
  changes to the agent's controls; memory notes, reading, copying out and month-old housekeeping stay open. A script
  that finds the path itself can still write one, but the request line and the reply then still have to agree.

## Locked folders, smart spend and a second opinion

Three more things a rule can say, as the line or in your own words: `rules add` and the box show the line and what it
does, and save nothing until you say yes. `anvil-claude off` takes each out again and puts every settings byte back.

| Say | It becomes | What it does |
|---|---|---|
| "never touch ~/Documents" | `block: edits to ~/Documents/` | the hook blocks writes there, and the OS refuses Bash writes there too |
| "use smart spend", "Sonnet does the work, Opus advises" | `model: smart` | new terminal sessions: Sonnet works, Opus advises |
| "get a second opinion before deploys", "check with Opus before publishing" | `second opinion: deploys` | Claude asks the advisor before the first deploy in a task |

Who approves decides: "ask me before deploys" stays a hold, "use opus for deploys" is a model rule, "never use opus" is
`model: never opus`, and "keep spending under $50 a day" is a budget. Words about the advisor or Opus that Anvil can't
place are never saved as a watch: Anvil offers the exact line ("Did you mean second opinion: deploys?") and saves
nothing without it. Your Claude Code, where it is here, may pick the form, never add a kind your words don't name.

### A rule on a folder locks it

```
- block: edits to ~/Documents/
```

Nothing to turn on. A `block:` on a file or folder is kept twice: the hook blocks every write to it that it can read,
and Claude Code's sandbox has the operating system refuse a Bash write there that the hook can't read, such as a
script that builds its path as it runs. Proof names the rule:
`locked by your rule: <rule> · the sandbox refused a write to <path>`.

- **Approval prompts stay as they were**, in every permission mode: Anvil turns off "auto-allow inside the sandbox"
  and adds no folder to its write list. A command that writes outside the project and its temp folders (a global
  install, a cache in your home folder) is refused in the sandbox, then rerun outside it and asked as usual (bypass
  mode just reruns); a rerun right after a refusal on a locked path is held.
- **The rules listing says, per rule,** `locked`, `partly locked: <why>`, or `held by Anvil, not locked: <why>`.
- **The hook alone covers** a pattern (`*.lock`, `migrations/` at any depth), a `hold:` (a lock would refuse the write
  your OK lets run), a `watch:` or a rule with a condition, a folder at a project's root in your own file, native
  Windows, and a sandbox you turned off yourself (it stays off, and the screens say so).
- **Linux needs bubblewrap and socat**, and on Ubuntu an AppArmor that lets bubblewrap run; the screens say what to
  install. Without them the hook still blocks what it can read.
- **Network, git, Docker and localhost work as before.** The sandbox covers only Bash and what it starts.
- **A project's own sandbox settings:** where they turn it off, your locks hold there by the hook alone
  (`held by Anvil only in this project`); where they set one up, Anvil's open network settings merge in, and the
  screens say how to keep it as set.

### `model: smart`: Sonnet works, Opus advises

```
- model: smart
```

Anvil writes `model: "sonnet"` and `advisorModel: "opus"` into Claude Code's settings, so Sonnet asks Opus mid-task
through Claude Code's advisor tool. Anthropic's figure: about 12% cheaper per coding task, and slightly better than
Sonnet alone.

- **New sessions only**, and **your own file only**: in a project's rules.md it is refused, as a budget is, and so is a
  `model: never sonnet` or `never opus` beside it.
- **The desktop app keeps its own model**: it starts every session on the model picked in its menu, so pick Sonnet
  there. The advisor setting still reaches it, and the screens say so.
- **"On" only once a session shows it** (`advisor: Opus · set: seen at your next session` until then). If Claude Code
  doesn't attach the advisor for your account (its rollout, your plan's credits, or a telemetry setting), every screen
  then says "Claude Code didn't attach the advisor for this account: smart runs Sonnet alone", with how to have your
  own model back; Anvil never switches it back for you. A `claude -p` or Agent SDK run can show it on, never off.
- **A setting that keeps it off is named** on `/anvil` and the status line: `DISABLE_TELEMETRY` or
  `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` (any value, "0" too), `DO_NOT_TRACK`, `CLAUDE_CODE_DISABLE_FEATURE_FLAGS`,
  `DISABLE_GROWTHBOOK`, `CLAUDE_CODE_DISABLE_ADVISOR_TOOL`, `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS`, or a cloud that
  doesn't offer it.
- **What it replaced is said:** `Was Opus: Sonnet works now, Opus advises; remove the line to get Opus back.` A
  project whose `.claude/settings.json` sets `model` wins there, and the screens say to take `model` out of that file.
- **What it costs is counted.** The advisor's tokens count at Opus's rates, so budgets include them; Proof's Spend line
  and `report` show its share (`· advisor $0.12`).
- **Removing the line gives your own values back**, byte for byte when nothing else changed the file. A value you
  change after Anvil set it (`/model` saves one) is yours from then on.
- A `budget:` or `model:` line, and a budget's 80% note, suggest it in one line where it isn't on. It is never a switch.

### `second opinion: <kind>`: ask the advisor before a risky action

```
- second opinion: deploys
```

Any kind Anvil names: deploys, publishing, deletes, database changes, pushes, commits, force-pushes, sudo, and the rest
`anvil-claude rules` lists. The first such action in a task is refused, and Claude reads: "Ask the advisor about this
deploy first. If it advises against it, don't rerun: tell the user. Nothing ran." The rerun runs once Claude Code's
own record shows the advisor asked and answering after the refusal; then that kind is done for the task. A rerun
without the advisor's answer is refused once more, then waits for your OK with a one-time code. Each thread is its
own: a helper asking the advisor never lets the main session's deploy through, nor the reverse.

- **In the terminal, every such action waits for your OK.** The terminal writes Claude's reply only after Anvil checks
  the call, so Anvil can't see the advisor's answer: Claude asks the advisor and tells you what it advises, and you
  decide. The desktop app, `claude -p` and the SDK write the reply as it streams, so there Anvil sees the answer.
- **No advisor in the session** (a reason above): each such action waits for your OK. You are the second opinion.
- **Your budget comes first.** The advisor reads the whole conversation uncached: about $0.64 at 150K tokens with Opus
  advising, twice that with Fable. A budget already spent, or one that ask would pass (with what's running), holds the
  action by the budget, and Claude is told not to ask. A plan's share doesn't count the advisor's price.
- **A hold on the same kind still holds:** beside `hold: deploys`, Claude asks the advisor first, then the deploy waits
  for your OK. Adding a hold on deploys, publishing, database changes or pushes to main, `rules add` suggests a second
  opinion in one line, once per kind.
- **Name the kind as Anvil does** in the exact line (`database changes`, not `migrations`); in your own words,
  `rules add` maps it. If no advisor is set, the rule sets Opus; one you set yourself stays.
- Proof lists each rerun as `advisor asked, then let through` or `rerun without the advisor: held`. The pause before
  it is no stop: no count of what Anvil stopped includes it.

## The screen: `anvil-claude rules edit`

This is real output at 80×24: your own `~/.anvil/rules.md` holding `hold: push or merge to main`,
`block: force-pushes`, `budget: $50 a day` and `cap: at most 3 deploys a day`, the cursor on push-main:

```
 Anvil.  Claude Code  ·  Rules                    this week: 0 checked · 0 held

 ╭─ Add a rule ──────────────────────────────────────────────────────────────╮
 │ › Type a rule in plain English, or drop CLAUDE.md here                    │
 ╰───────────────────────────────────────────────────────────────────────────╯
   ↑ Import your CLAUDE.md
     Try  "ask before deploys"  "$50 a day"  "block edits to ~/Documents"

 ── Rules ───────────────────────────────────── 24 on · 13 watching · 4 off ─

   On
   ✕ Force-push other branches         blocks · line 2
 › ■ Push or merge to main             asks you · line 1
   ■ 3 deploys a day                   asks you · 0 of 3 used
   ■ $50 a day                         past it, Claude's next action waits for
                                       your OK (messages aren't refused here)
                                       $0.00 of $50 · resets at midnight
   ✕ Wipe your home folder or project  blocks
   ↓ 36 more

   Push or merge to main: each one waits for your OK.

 ↑↓ choose   space change   ⌫ remove   esc done               ~/.anvil/rules.md
```

- **One cursor, in one place.** It starts in the Add a rule box; ↓ goes to Import, then the rules, ↑ comes back, and
  it goes round. The footer names the keys that work there: enter adds what you typed or opens Import, space changes a
  rule. Esc is done (typed words are cleared first), as is Ctrl-C. A letter typed anywhere goes in the box; there, space
  and ⌫ never change a rule. **Each change is saved as it is made**, through its own command's path, and leaving says
  what changed.
- **One list, in three parts.** On, Watching and Off. Each row says what it does: `blocks`, `asks you`,
  `watches` or `off`, and yours name their line. Blue stops Claude, grey doesn't. The line under the list says the
  chosen row in full.
- **Rules about one thing are together.** Under On: yours, then your limits (caps, budgets, model and helper
  rules), then Anvil's own; in each, files, git, data and what is live, secrets, this machine, runaway loops, and Anvil
  itself. Watching and Off keep the same order.
- **Off until you ask:** pushes to any branch, commits, pull requests opened, overwrites of your uncommitted work, and
  temp or build files deleted. Anvil stops and notes none of them until a rule of yours, or space on the row, turns one
  on.
- **Anvil's own rules are on by default.** The ones that matter most first, each by its name on the screen and the
  name the commands take:
  - **Wipe your home folder or project**, **Force-push main** and **Kill every process** (`protected`): blocked
    outright, never held for an OK.
  - **Add a new dependency** (`new-dependency`): asks before a package the project's manifests don't declare is added,
    installed globally, or downloaded by `npx`, `pnpm dlx`, `bunx` or `uvx`. What the project declares, an install
    from the lockfile (`npm ci`) and the project's own tools run. It is a kind Anvil holds from the start, not one of
    its own rules: space offers `h` hold all, `w` watch all and `o` off, and `off new-dependency` writes `off:
    new-dependency` in your rules.md. `never install anything globally` holds every new one, not only global installs,
    and says so: a local one still runs on your OK.
  - **Delete outside your project** (`outside-folder`): asks before a delete or move lands outside the project, its
    worktrees and the folders you add (`define: project folders = ../shared-lib`). Temp folders and caches run. Writes
    and edits outside are their own kind (`outside-project`), watched. A line of yours, "never delete anything outside
    the project", blocks every delete and move there, with this rule on or off.
  - **Show secrets files in the chat** (`env-in-chat`): asks before a read, print or search shows a `.env`, a private
    key or `credentials.json`, and tells Claude how to list the names alone, which runs. Using one runs. A line of
    yours on one secrets file covers every secrets-file read, and says so. "Hold anything that opens .env.production"
    is your own line: this rule never holds a copy.
  - **Throw away uncommitted work** (`uncommitted`): asks before `git reset --hard`, discarding every change, `git
    clean -f`, a forced checkout or switch, or dropping a stash, only when git says there is something to lose, and
    names it ("would throw away 3 changed files"). With a submodule in reach, `git rm -rf .` and `git worktree remove
    --force` always ask. One file replaced or put back is a rule of its own, off until you ask: `never overwrite my
    changes`.
  - **Change production** (`prod-changes`): asks before a change through a production account, profile, context, env
    file, host or token, named on the line or saved as the tool's own choice (a kubeconfig's current context, a
    terraform workspace, `fly.toml`'s app, a linked railway environment), and before a deploy or destroy whose target
    reads production. Reads run. Name your own with `define: production = acme-main, 123456789012`.
  - **The worst of a kind, from the start:** cluster and cloud destroys, remote and production database destroys,
    printing cloud credentials, deleting a database's data folder, deleting a GitHub repo or a live service, database
    wipes through a connected app, and **Risky steps on production** that Claude's own description names. A row that
    holds part of its kind says which part ("database folders only"; "only the worst" where the terminal is narrow).
  - **Use your account keys** (`credentials`, `secrets-expose`): reading or writing your account key files, and
    committing a secrets file, or sending one or your environment off this machine.
  - **Change Anvil** (`agent-controls`): any change to Anvil, or to Claude Code's permissions, hooks and settings.
  - **Delete or repeat in a burst** and **Launch helpers in a burst** (`delete-burst`, `repeat`, `helper-burst`).
  - **Anything Anvil can't check** (`could-not-check`, `too-long-to-check`).
- **Turning one off asks first.** Space on one of Anvil's own says "This is an Anvil default. Turn it off?", and only
  `o`, pressed by itself once the question is drawn, turns it off (never a paste, a dropped file or an earlier key). On
  a kind that holds part of what it covers, it offers `h` hold all, `w` watch all and `o` off. Space on one that is off
  turns it back on. Two warn as they are asked: with **Change Anvil** off Claude could turn off your other rules (the
  screen's top says so while it is), and with **Anything Anvil can't check** off a command Anvil can't read runs. Off
  is that rule alone. No rules file, `ghost`, workspace or Claude turns one off, and modes changed outside Anvil leave
  every one on.
- **Adding a rule shows it.** The cursor stays in the box, ready for the next one. Under it: what was added; in the
  list, which scrolls to it: ✓, its mode and "just added". ↓ goes to it, to change it.
- **Where Anvil isn't on, nothing is said to be on.** Never turned on, off, on for another project only, or Claude
  Code's hooks off: the screen says nothing is checked and how to fix it, and "set" in place of "on".
- **A rule you wrote turns down as well as up.** Space changes its own line in your rules.md and says so ("changed
  hold: deploys → off: deploys"): a rule on a kind goes hold → off → watch → hold, a block first to a hold; a rule on
  one app, file or target goes hold ↔ watch. Anything keeping it stronger (`enforce` for every kind) is said there.
- **A budget is a row once you add one.** Space changes it in place: type the amount, ←→ change the period (a day, a
  week or a task; for a share of your plan, weekly or 5-hour), enter saves, esc leaves it as it was. It starts from the
  amount in the file, never a rounded one, and is never written over another line if the file changed meanwhile.
- **Typing a rule.** Once you type, the line under the box says what the rule will do ("✓ every deploy waits for your
  OK"), and enter adds it to the file the screen edits. Nothing is an error while you type: what can't be used is said
  on enter. A count ("at most 3 deploys a day") is a cap, a sum ("$50 a day") a budget, `model: …` a model rule; a
  second dollars-a-day budget is refused, and in a project a budget gives the command that adds it to your own file.
  With no Claude Code, words Anvil's reader can't place are taken as guidance, and the box says so.
  - **Said roughly, it offers the closest rule.** Words nothing reads, said whole as a budget, a limit on helpers, a
    folder to lock, secrets or production to protect, or a name misspelled by a letter, get "Did you mean …?" with the
    line, and enter adds it: `50 a day`, `max 5 helpers`, `save money` (smart spend), `hold deplyos`. Words that ask
    for less ("no limit on spending", "stop asking before deploys") get nothing; "turn off …" and "let Claude …" say
    how a rule is turned off.
- **Removing:** on a line you wrote, with the box empty, ⌫ asks and ⌫ again removes it. Only a line in the file the
  screen edits (the project's when there is one); a line in your own file says to change it there.
- **Importing CLAUDE.md:** "Import your CLAUDE.md" (or typing `import`) lists the ones here and takes a file dragged
  onto the window or a path you type (a folder: its CLAUDE.md). Any .md or .txt file dropped in the box, or several
  lines pasted, is read the same way. Each asks before saving (Import, add and remove, above); back here, what it added
  is marked, and what it didn't says why ("Not added: 7 are guidance for Claude"). With a CLAUDE.md here and no rule yet,
  the screen opens on Import, and Home offers "Import N rules from your CLAUDE.md".
- **Locking a folder:** type "lock a folder" (or `block: edits to `) and enter, then type the folder or drop it on the
  window; it goes in quotes unless its name is plain, so it is read as one folder.
- **Edited outside the screen:** when the file has changes nobody applied, the box says so, and enter applies them as
  `sync` does. Until then a change that would write that file saves nothing, and says why.
- **Where your rules live** is named in the footer, a link in terminals that open one (iTerm2, VS Code, WezTerm,
  Ghostty, Warp). rules.md is plain Markdown, like CLAUDE.md: edit, export or share it.
- **It fits your terminal**, 64×11 and up, with colour only without NO_COLOR. The title, box, keys and any question
  stay in view; the list scrolls around the cursor, and "↓ 31 more" counts rows out of sight.
- **Each row says what the hook does now.** A limit doing just what its name says is "on", with its use; any other says
  so whole ("past it, the next waits for your OK", "can't be measured: …" with its fix, "off: the kill switch is on"),
  and one that needs you isn't counted as on. A key can't switch a kind weaker than a rules.md line sets it (the screen
  names the line), nor off while `enforce` covers every kind. A watched "never" line switched on shows as the block it
  is. A line under the list counts limits set in other projects.
- **A save reports what is now true.** Hold and watch go through `enforce` and `ghost`; off is an `off:` line in your
  rules.md, with the kind's switch taken away; added and dropped lines apply as `sync` applies them. Each changed kind
  is read back as the hook judges it: "✓ Saved · push-main waits for your OK", or "▲ sudo stays held:
  `anvil-claude enforce` for every kind holds it".
- **Without a terminal** (piped, CI), or inside Claude Code (`CLAUDECODE=1`), it prints once and changes nothing.

## What it doesn't do

- **A place comes back on Claude Code's own record of the refusal**, in its session file, which Anvil can't seal.
  Something that rewrites the file before the session's next call can make a call that ran read as refused: a command
  still running when the result is written (in the background, or a helper's call), or another session's call while 4
  or more other session files (a helper's is one) have newer counts or places waiting.
- **Some commands that repeat another aren't read as repeating:** `fd … --exec`, workspace runners (`pnpm -r exec`,
  `npm exec --workspaces`, `lerna exec`, `git submodule foreach`), a function written `function name { … }`, functions
  that call each other, and a self-call after any `}` in the body (a `${VAR}` included). They count as written (once,
  a few times, or not at all: `lerna exec` and `git submodule foreach` hide what they run), so a cap counts them low.
- **A cap or a model rule is per kind.** Words after the kind aren't read: "3 deploys a day for prod only" counts every
  deploy, and `model: opus for deploys on Fridays` holds every deploy made on another model. Each says so when added.
- **Approving the agent's held `sync` applies everything pending.** The list of changes goes to the agent's output; to
  review it yourself, run `anvil-claude sync` in your own terminal.
- **A script can drive a terminal itself.** An agent's script that opens its own terminal and drives the rules screen
  isn't held: the hook sees the command, not what a script does. Every documented way to change rules is held.
- **`/anvil` doesn't show a project's rules.** It runs without the project's folder, so it counts only your own.

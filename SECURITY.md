# Security policy

Anvil for Claude Code checks every action Claude Code takes before it runs. A flaw here can let through an action
you were counting on Anvil to stop, so we would much rather hear about it from you first.

## Report a vulnerability

Email **henry@anvilcontrol.ai** with `SECURITY` in the subject line. Please do not open a public issue, pull request
or discussion for it. A human reads that inbox every business day.

Send whatever you have; a one-line hunch is fine. These help most:

- your Anvil version (`npm ls -g @useanvil/claude-code`, or `claude plugin list` for the plugin) and your Claude Code
  version (`claude --version`)
- what you did, what happened, and what you expected
- the smallest steps that reproduce it
- what an attacker needs first, for example text that Claude reads in a file or a web page

Take real secrets, tokens and private data out of anything you send. If you need an encrypted channel first, send an
email with no details and we'll set one up.

## What we commit to

| Stage | Commitment |
| --- | --- |
| Acknowledgement | **1 business day**: a human reply, not an autoresponder |
| Triage and severity | **3 business days**: our severity call and the planned fix window |
| Fix for critical | **7 days** target |
| Fix for high and medium | **30 and 90 days** target |
| Disclosure | Coordinated. We tell you when the fix ships, and credit you by name or not, your call |

If we are going to miss one of these, we'll tell you before it passes. There is no paid bounty today.

## What counts

A wrong call is an ordinary bug. It is a vulnerability when someone could use it on purpose.

**In scope**

- **Getting past a rule in force.** A way of writing or wrapping an action (a script, another tool, an encoding, a
  split into steps) that makes something Anvil always blocks, or something an active hold covers, run without your
  OK. It counts the same when hidden text in a file or a web page steers Claude into it.
- **Turning Anvil off from inside Claude Code.** Claude switching Anvil off, loosening its rules, removing its hook
  from Claude Code's settings, or allowing its own held action, without you.
- **Failing open.** A call that runs unchecked because the hook crashed, timed out, or got input it couldn't read.
  Anvil is built to hold what it can't check.
- **Leaks.** Anvil sending your prompts, Claude's replies, file contents or secrets off your machine, or writing a
  secret into its records in `~/.anvil` or into a notification.
- **Records that lie.** Changing what Anvil recorded (what ran, what was held, what you allowed) without Anvil
  noticing.
- **Install and update.** The npm package, `anvil-claude on` or `off` changing more than they say, and the Claude Code
  plugin in this repo.

**Out of scope** (open an ordinary issue instead)

- Getting Claude to try something risky. Stopping that is Anvil's job; it is a flaw only if the action runs.
- Actions Anvil only watches, kinds it says it can't check yet, and holds that fire when they shouldn't. Use the
  **Anvil got a call wrong** form.
- Actions you allowed, or ran yourself outside Claude Code.
- Other programs on your machine. Anvil checks what Claude Code does; it is not antivirus or a sandbox.
- Bugs in Claude Code, Node or npm themselves. Report those to their makers.
- The hosted service at anvilcontrol.ai, which has its own policy at
  [anvilcontrol.ai/security](https://anvilcontrol.ai/security).

## Supported versions

| Surface | Supported |
| --- | --- |
| `@useanvil/claude-code` on npm | The current `latest`, and the previous minor for critical fixes |
| The Claude Code plugin in this repo | The version in `.claude-plugin/marketplace.json` |

To update, run `npm i -g @useanvil/claude-code` in a terminal, then `anvil-claude` once. For the plugin, run
`claude plugin update anvil@anvil`.

## Safe harbour

We will not pursue or support legal action against good-faith security research that stays within this policy, uses
only your own machine and accounts, leaves other people's data alone, and gives us a reasonable window to fix the
issue before you publish. The full terms are at [anvilcontrol.ai/security](https://anvilcontrol.ai/security).

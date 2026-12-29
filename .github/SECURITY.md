# Security

Found a way past Anvil? Tell us first, in private: **henry@anvilcontrol.ai**, with `SECURITY` in the subject. A person
reads it every business day.

Please don't open a public issue, pull request or discussion about it. That puts everyone who uses Anvil at risk before
there's a fix.

| You want to | Go to |
| --- | --- |
| Report a problem | [Send this](#send-this) |
| Know what happens next | [What happens next](#what-happens-next) |
| Check whether it counts | [What counts](#what-counts) |
| Test Anvil yourself | [Testing fairly](#testing-fairly) |
| Deal with something that just went wrong | [If something just got through](#if-something-just-got-through) |
| Know what Anvil does and doesn't promise | [What Anvil is, and isn't](#what-anvil-is-and-isnt) |

## Send this

Copy it, fill in what you know, and leave the rest. A one-line hunch is fine.

```
Subject: SECURITY: <what got through, in a few words>

What I did:
What happened:
What I expected:
Smallest steps to see it again:
What an attacker needs first (for example, text Claude reads in a file or web page):
Anvil version (npm ls -g @useanvil/claude-code, or claude plugin list):
Claude Code version (claude --version):
Credit me as (or "no credit"):
```

**Take out real keys, tokens and private data first.** Need encryption? Send an email with no details, and we'll set up a
private channel.

## What happens next

| Step | When |
| --- | --- |
| A person replies | Within **1 business day** |
| You hear how serious we think it is, and when we plan to fix it | Within **3 business days** |
| Critical fix | Target: **7 days** |
| High or medium fix | Target: **30 or 90 days** |
| It goes public | Together. We tell you when the fix ships, and credit you by name or not, your call |

These are the times we hold ourselves to, not a guarantee. If we're going to miss one, we tell you before it passes.
There's no paid bounty today.

## What counts

The short test: **a wrong call is a bug. A wrong call someone could cause on purpose is a security problem.**

**Email us about**

- **Getting past a rule that's on.** Rewording, wrapping, encoding or splitting an action so that something Anvil blocks,
  or holds for your OK, runs without it. Hidden text in a file or web page that steers Claude into it counts too.
- **Turning Anvil off from inside Claude Code.** Claude loosening its rules, removing its hook, or allowing its own held
  action, without you.
- **Slipping through a failure.** An action that runs unchecked because a check crashed, ran out of time, or got input it
  couldn't read. Anvil is built to hold what it can't check.
- **Leaks.** Prompts, replies, file contents or secrets leaving your machine through Anvil, or a secret written into
  `~/.anvil` or a notification.
- **A record that lies.** Changing what Anvil recorded without Anvil noticing.
- **Installing and updating.** The npm package or the plugin in this repo, or `anvil-claude on` or `off` changing more
  than it says.

**Open an ordinary issue for**

- **A wrong call nobody caused on purpose,** including a hold that shouldn't have fired:
  [tell us here](../../../issues/new?template=02-report-a-call.yml).
- **Something Anvil only watches,** or says it can't check yet.

**Not ours to fix**

- Claude *trying* something risky. Stopping it is Anvil's job, so it's a flaw only if the action runs.
- Actions you allowed, or ran yourself outside Claude Code.
- Other programs on your machine, and bugs in Claude Code, Node or npm. Report those to their makers.
- The hosted service at anvilcontrol.ai. It has [its own policy](https://anvilcontrol.ai/security).

## Testing fairly

Good-faith research is welcome. Stay inside these lines:

- Use only your own machine, accounts and data.
- Don't read, change or keep anyone else's data. If you come across some, stop, tell us, and delete it.
- Don't disrupt a service, and don't trick or pressure people.
- Give us a reasonable window to fix it before you publish.

**Safe harbour.** We will not pursue or support legal action against good-faith security research that stays within this
policy. The full terms are at [anvilcontrol.ai/security](https://anvilcontrol.ai/security). We can only speak for Anvil,
not for other companies whose products you test.

## If something just got through

1. **Stop Claude.** Press Esc, or close the session.
2. **Change any key it may have seen.** Do this before you look into anything else.
3. **See what ran.** `anvil-claude proof`, in your own terminal, lists what Anvil stopped, held and watched. Your Claude
   Code session has the rest.
4. **Then email us,** with the steps if you have them.

## What Anvil is, and isn't

Anvil is a strong guardrail, and one layer of your protection. It isn't a sandbox, antivirus or a backup, and it can't
promise to catch everything. So keep the basics:

- backups you've tested, kept somewhere Claude can't reach
- keys that open only what the job needs
- branch protection on the branches that matter

You're responsible for what you allow and for what runs on your machine. Anvil comes as is, without warranty, under its
[license](../LICENSE).

## Versions we fix

| What you use | What we fix |
| --- | --- |
| `@useanvil/claude-code` on npm | The latest version, and the previous minor version for critical problems |
| The Claude Code plugin | The version in this repo |

**To update:** run `npm i -g @useanvil/claude-code` in a terminal, then `anvil-claude` once. For the plugin, run
`claude plugin update anvil@anvil`.

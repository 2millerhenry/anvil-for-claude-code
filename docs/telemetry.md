# Telemetry

What Anvil for Claude Code tells Anvil about how it is used, field by field. A test in Anvil's own repository holds
the same list to the code, so an event or field not on it can't be sent.

## Turn it off

- `DO_NOT_TRACK=1` or `ANVIL_FUNNEL_DISABLED=1` turns all of it off.
- Nothing is sent in CI (`CI`, `GITHUB_ACTIONS`, `GITLAB_CI`, `BUILDKITE`, `CIRCLECI`, `TF_BUILD`, `JENKINS_URL`,
  `TEAMCITY_VERSION`).

## Before anything is sent

The first command that would send an event prints a notice once per machine (`anvil-claude on` prints it, and
`anvil-claude replay` on stderr). It counts only when that output is a terminal a person can read: piped to a file, or
run by an agent, nothing is shown and nothing is sent. Until the notice has been shown, the hook's background sync
sends nothing either.

## Where it goes

One `POST` per event to `https://app.anvilcontrol.ai/api/funnel`, with the body `{ "fid", "event", "props" }`.

- `fid` is a random id made on this machine (`c_` and 32 hex characters, in `~/.anvil/claude/telemetry-id`), not
  derived from anything about you or your machine, and shared with nothing else. With tracking off, none is made.
- The server keeps the event name, the time, the `fid` and the fields below. It drops any event it doesn't know, and
  keeps at most 8 fields.

## Never sent

Commands, file paths, folder or project names, rule text, your machine's name, emails, API keys, and anything from
your Claude Code transcripts: no prompt, no reply.

## Asking on GitHub is yours to send

`g` on the rules screen, where Anvil can't make a rule of what you typed, and `w` on a call in `anvil-claude proof`
open a new issue in this repository in your browser, already written from what the screen showed: the words or the
command, what Anvil said, a reason or the action's kind, your operating system, and the versions of Anvil and Claude
Code. Anvil sends nothing itself:
you read the page, change what you like, and submit it, or close it. The link is made on your machine, with a secret
in it masked and your home folder written as `~`.

## The events

| Event | When | Fields |
| --- | --- | --- |
| `claude_on` | `anvil-claude on` | `mode` (`ghost` or `some-enforced`), `scope` (`user` or `project`), `linked` (signed in to an Anvil workspace, `true`/`false`), `plugin` (the Claude Code plugin is enabled, `true`/`false`) |
| `decisions_daily` | once for each past day the hook ran, at most the last 7, never a day before the notice | `day` (the UTC date), `calls` (tool calls checked, a bucket), and counts: `held`, `blocked`, `would` (would have held, while watched), `approved` (allowed once), `errors` (calls Anvil couldn't check) |
| `replay_run` | `anvil-claude replay` (or the Anvil CLI's `anvil replay`) | `window` (`30d` or `all`), `sessions`, `actions`, `would_stop`, `active_days`: each a bucket, `0`, `1-9`, `10-99`, `100-999`, `1k-9k` or `10k+` |

A bucket is a range, never a count: `calls` of 37 is sent as `10-99`.

## Not telemetry: a workspace you sign in to

Anvil for Claude Code needs no account. If you sign in to an Anvil workspace, the hook's stops go to that workspace,
which is your data, not usage counts. Each carries the kind of action (`claude.bash.git.push_main`), the verdict and
mode, the rule's name (your own rules are sent as `your-rule`), a reason made only of Anvil's fixed labels, the time,
how long the check took, and a key made of your machine label, the first 8 characters of the Claude Code session id,
and a hash. Never the command, a path or a project name.

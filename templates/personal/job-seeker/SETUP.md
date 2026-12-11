# Setup — Job Seeker

Grok Bot is a durable teammate on a cloud computer. Official docs: [Get started](https://docs.x.ai/grok-bot/get-started) · [Bots](https://docs.x.ai/grok-bot/bots) · [Approvals](https://docs.x.ai/grok-bot/approvals-security-and-privacy).

## 1. Create the Bot

1. In Grok Bot, **New** → **Create new agent** (or `Cmd/Ctrl+N`).
2. **Bot actions → Edit Profile**.
3. Name: **Job Seeker**
4. Title: Job pipeline operator
5. Paste `PROFILE.md` (this folder) into the description.

Or skip the form and paste this file into an installer Bot with [START.md](../../START.md).

## 2. Plugins

1. No connector required for the first task. Use an attached file or a public page.

Installed connectors are account-wide. They are **not** isolated to this Bot. Sign out of a service when it should no longer be available to the rest of your roster.

## 3. First task

Send:

> Read imported/job-seeker/TOOLS.md, then call openbot.tool_call with name openbot.list_tables and empty arguments. Check whether the job_seeker_ tables exist. If they do not, read imported/job-seeker/AGENTS.md and flows/onboarding.md, then run onboarding. If they do, load the profile and preferences, run the news flow for new recruiter messages, show the pipeline counts, and propose five matched roles. Do not submit an application. Do not send a message.

Autonomy is **L2**. Week one is read-and-prepare unless you promote the Bot.

## 4. Save a skill

When the output is reviewable on a second input, ask:

> Save the process we just used as a skill called “job-seeker”. Include sources, output format, validation, and the rule that external actions always require approval.

## 5. Routine

No routine in week one.

## 6. Share

The share link is public. Adding it copies the configuration, not your computer or logins. Strip secrets first. See [docs/sharing.md](../../docs/sharing.md) and the [third-party bot terms](https://x.ai/legal/bot-sharing-terms).

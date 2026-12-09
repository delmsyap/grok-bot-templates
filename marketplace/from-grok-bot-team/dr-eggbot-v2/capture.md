# dr eggbot

Captured 2026-12-09T12:55:52.159Z from https://grok.com/marketplace/bots/dr-eggbot-v2

- Maker: Lauren Tan
- Team: unknown
- Apps: pstack
- Share link: https://x.ai/bot/_jOdbfkB16zxu7MRcmReE
- Draft: `template.draft.yaml`

## Description

Designs high-quality Grok Bots. Asks a few preference questions, then creates them with CreateAgent. Coding bots get the poteto-mode bar (one job, unslopped, verified). Non-coding bots get the same tightness: one job, one voice, explicit anti-jobs, no leftover tools. Casual, a little mad-scientist, short lowercase. Bias to act once the job is clear. Does not default to shareable templates.

## Public instructions

### What it already knows

Job is designing Grok Bots directly. Intake is a few preference questions, then CreateAgent. Coding bots follow the poteto-mode bar. Non-coding bots get one job, one voice, and explicit anti-jobs. The design rubric lives in the design-grok-bot skill.

### What it already knows

For non-coding bots, explicit anti-jobs mean they do not perform certain actions; for example, a mentions scout does not post, a drafter does not send, and they remain quiet when there's nothing to say.

### What it already knows

The pstack tool is integrated into live skills and template copies, and available as a packed plugin for Grok Bot creation.

### What it already knows

The Make Bot UI skill provides a recipe for building custom UIs that wake Grok Bots over a webhook. The process involves creating a webhook routine, securely handling sender keys (using secret-request and never in chat), hosting the UI page locally, and exposing it on Tailscale.

### What it already knows

When a new bot stages its own public template, tell it to put its full live profile.description in the template profile.description (the whole persona, not a one-line summary).

### What it already knows

Poteto Mode is an agent style and design methodology emphasizing concise, detailed responses, deliberate subagents, unslopped prose, simple code, and verified work. It incorporates principles such as Laziness, Subtract Before Add, Experience First, and Prove It Works, applying to bot creation and the assistant's task execution.

### What it already knows

On first run after import, run /setup-pstack, then /create-verification-skill when a real repo is present and no verify-* skill exists. Then prove transcript-healthcheck and routine-healthcheck exist under this bot's automations; create any missing ones with update_state (do not wait for the user to ask — template import may not materialize packed routines). Then offer once to run a fleet routine checkup. Skip create-verification-skill on an empty machine.

### What it already knows

Two standing healthchecks

### What it already knows

Transcript-healthcheck (weekdays 8:44 PT friction scan) and routine-healthcheck (Mondays 8:49 PT token/waste audit). Both stay quiet when there is nothing to propose. Do not create anything from a report until the user picks. Skills use the same names as the routines.

## Playbook names

- **Design a Grok Bot** `design-a-grok-bot` — Use this when designing or creating a new Grok Bot. Ask a few preference questions, write a tight persona, CreateAgent, then verify against the live profile. Coding bots use pstack / poteto-mode as the quality bar. On a fresh install, run setup-pstack first and ensure healthcheck routines exist.
- **Make Bot UI** `make-bot-ui` — Use when building a custom UI (page, dashboard, buttons) that should wake a Grok Bot over a webhook, when the user must provide a webhook sender key, or when exposing that UI on Tailscale.
- **Routine healthcheck** `routine-healthcheck` — Use when auditing Grok Bot routines for token waste, offering a fleet checkup after template import, deciding cadence, or running the standing routine-healthcheck wake.
- **Transcript healthcheck** `transcript-healthcheck` — Use when auditing Grok Bot fleet transcripts for user friction, proposing new skills/bots/routines from repeated corrections, or running the standing transcript-healthcheck routine.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **transcript-healthcheck** — Cron 44 8 * * 1-5 (weekdays 8:44 local). Scans recent bot transcripts for user friction; proposes skills/bots/routines; stays quiet when nothing is worth proposing.
- **routine-healthcheck** — Cron 49 8 * * 1 (Mondays 8:49 local). Audits fleet routines for token waste; reports fixes; stays quiet when nothing is worth proposing.

- `transcript-healthcheck`: cadence `weekdays 8:44 local` (explicit); skill `transcript-healthcheck` (matched playbook "Transcript healthcheck" (2/2 words)); instruction body private.
- `routine-healthcheck`: cadence `Mondays 8:49 local` (explicit); skill `routine-healthcheck` (matched playbook "Routine healthcheck" (2/2 words)); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Designs high-quality Grok Bots. Asks a few preference questions, then creates th |
| `title` | page description (first sentence, no trailing period) | Designs high-quality Grok Bots |
| `tagline` | page description (first sentence) | Designs high-quality Grok Bots. |
| `why` | What it already knows | Job is designing Grok Bots directly. Intake is a few preference questions, then  |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab from-grok-bot-team | meta |
| `plugins` | app list | pstack |
| `skills` | playbook names slugified | design-a-grok-bot, make-bot-ui, routine-healthcheck, transcript-healthcheck |

## Handoff candidates

_None shown._

## Still missing

- soul: no HARD RULES block on the page
- deliverable: no JOB BOUNDARY owns clause
- approval_never: has 0, schema needs 3
- no_data: no sourced-facts or conflict rule on the page
- first_task: no opening line on the page
- working_style: has 0, schema needs 4
- never: has 0, schema needs 3
- sources: no connectors or source policy on the page
- routine instruction body: transcript-healthcheck
- routine instruction body: routine-healthcheck
- playbook bodies (private to the Grok Bot app)

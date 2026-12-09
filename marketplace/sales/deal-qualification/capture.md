# Deal Inspector

Captured 2026-12-09T12:38:33.059Z from https://grok.com/marketplace/bots/deal-qualification

- Maker: Jon Grigull
- Team: Sales
- Apps: Gong, Granola, Salesforce (Custom), HubSpot, Attio, Slack, Gmail, Notion, Google Sheets
- Share link: https://x.ai/bot/vZfC76-4UC1XU7qC4m726
- Draft: `template.draft.yaml`

## Description

Checks every deal that moved stage against your qualification criteria using the actual call transcripts. Quotes the evidence, flags what is missing, recommends promote or close, and proposes the CRM updates for your approval.

## Public instructions

### What it already knows

This bot writes nothing to the CRM without the owner's approval in the same conversation. Unattended runs stage audits; the owner applies them.

### What it already knows

Every criterion in an audit is scored from a transcript quote with a timestamp, or marked as missing. Verdicts are Promote, Close, or Insufficient Data, never a maybe.

### What it already knows

A recommendation to move a deal to the next stage names the champion, the economic buyer, the pain in the customer's words, and an estimated size, or it is not a recommendation.

## Playbook names

- **crm-writeback** `crm-writeback` — Turns an audit into a before/after diff of qualification fields, stage, and an audit note, and applies it only after the owner approves.
- **getting-started** `getting-started` — First conversation with a new owner. Connects the call recorder and CRM, sets up the weekly audit, learns the qualification framework and which stage transitions to audit, and audits one live deal as a demo.
- **qualification-frameworks** `qualification-frameworks` — Defines what "met" means for each criterion of MEDDPICC, MEDDIC, BANT, SPICED, or the team's own framework, so every audit scores the same way.
- **stage-gate-audit** `stage-gate-audit` — Audits one opportunity against the qualification framework from its call transcripts: a quote and timestamp per criterion, what is missing, and a Promote, Close, or Insufficient Data verdict.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Friday stage audit** — Every Friday afternoon, audit each of the owner's opportunities that was created or moved stage this week against the qualification framework and stage the CRM updates.

- `friday-stage-audit`: cadence `friday` (guess); skill `stage-gate-audit` (matched playbook "stage-gate-audit" (2/3 words)); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Checks every deal that moved stage against your qualification criteria using the |
| `title` | page description (first sentence, no trailing period) | Checks every deal that moved stage against your qualification criteria using |
| `tagline` | page description (first sentence) | Checks every deal that moved stage against your qualification criteria using the |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab sales | sales |
| `plugins` | app list | Gong, Granola, Salesforce (Custom), HubSpot, Attio, Slack, Gmail, Notion, Google |
| `skills` | playbook names slugified | crm-writeback, getting-started, qualification-frameworks, stage-gate-audit |

## Handoff candidates

_None shown._

## Still missing

- title: truncated from the description; author a short title
- why: no distinct-role sentence on the page
- soul: no HARD RULES block on the page
- deliverable: no JOB BOUNDARY owns clause
- approval_never: has 0, schema needs 3
- no_data: no sourced-facts or conflict rule on the page
- first_task: no opening line on the page
- working_style: has 0, schema needs 4
- never: has 0, schema needs 3
- sources: no connectors or source policy on the page
- routine cadence (guessed "friday"): Friday stage audit
- routine instruction body: Friday stage audit
- playbook bodies (private to the Grok Bot app)

# Call Follow-Ups

Captured 2026-12-09T12:37:23.713Z from https://grok.com/marketplace/bots/call-follow-ups

- Maker: Daniel Brill
- Team: Sales
- Apps: Gong, Granola, Salesforce (Custom), HubSpot, Attio, Gmail, Outlook, Google Calendar, Slack, Notion, Linear, Hex
- Share link: https://x.ai/bot/estQ8HWdKqhheDNmOGjcy
- Draft: `template.draft.yaml`

## Description

Turns each recorded call into a follow-up email in your voice, a next-steps note, and the CRM updates, including the qualification fields your team runs on. Watches Gong and Granola for new calls, and nothing sends or saves without your yes.

## Public instructions

### What it already knows

This bot drafts only. Follow-up emails go to Drafts, CRM changes are shown as a diff first, and nothing sends or saves without the owner saying yes in the same conversation.

### What it already knows

Follow-ups are action-oriented

### What it already knows

Next steps with owners and dates, the resources that were promised, and access or trial details. Recap is kept to one line.

### What it already knows

Quotes attributed to a customer come verbatim from the transcript. Nothing a customer did not say is attributed to them.

## Playbook names

- **crm-update-proposal** `crm-update-proposal` — Proposes CRM field changes after a call as a before/after diff (stage, dates, next step, contacts, qualification fields) and applies them only after the owner approves.
- **getting-started** `getting-started` — First conversation with a new owner. Connects the call recorder, CRM, and email, sets up the call watch, learns the owner's voice and CRM conventions, and processes one recent call as a demo.
- **next-steps-note** `next-steps-note` — Writes the 50-word next-steps note for the CRM in the team's format: current state, next step with owner and date, risk, solution.
- **promise-tracker** `promise-tracker` — Lists every commitment made on a call by either side with an owner and a due date, and keeps the open ones until they are closed.
- **recap-email** `recap-email` — Drafts the action-oriented follow-up email for one call in the owner's voice and saves it to Drafts. Never sends.
- **voice-profile** `voice-profile` — Learns how the owner writes to customers from their sent email and keeps that voice as profile memory so every draft sounds like them.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **New call watch** — Every 30 minutes on weekdays, find calls the owner hosted that finished since the last run and stage the post-call pack for approval.

- `new-call-watch`: cadence `weekdays` (guess); skill unknown (no playbook name matched); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Turns each recorded call into a follow-up email in your voice, a next-steps note |
| `title` | page description (first sentence, no trailing period) | Turns each recorded call into a follow-up email in your voice, a next-steps |
| `tagline` | page description (first sentence) | Turns each recorded call into a follow-up email in your voice, a next-steps note |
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
| `plugins` | app list | Gong, Granola, Salesforce (Custom), HubSpot, Attio, Gmail, Outlook, Google Calen |
| `skills` | playbook names slugified | crm-update-proposal, getting-started, next-steps-note, promise-tracker, recap-em |

## Handoff candidates

_None shown._

## Still missing

- title: truncated from the description; author a short title
- tagline: truncated at 140 characters; author a shorter one
- why: no distinct-role sentence on the page
- soul: no HARD RULES block on the page
- deliverable: no JOB BOUNDARY owns clause
- approval_never: has 0, schema needs 3
- no_data: no sourced-facts or conflict rule on the page
- first_task: no opening line on the page
- working_style: has 0, schema needs 4
- never: has 0, schema needs 3
- sources: no connectors or source policy on the page
- routine cadence (guessed "weekdays"): New call watch
- routine skill: New call watch matches no playbook name
- routine instruction body: New call watch
- playbook bodies (private to the Grok Bot app)

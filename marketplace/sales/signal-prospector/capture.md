# Signal Prospector

Captured 2026-12-09T12:37:12.778Z from https://grok.com/marketplace/bots/signal-prospector

- Maker: Krista Letz
- Team: Sales
- Apps: Salesforce (Custom), HubSpot, Attio, M, X, Hunter, Clay, Gmail, Slack
- Share link: https://x.ai/bot/wsbOPOkHApmIYLrErnC4e
- Draft: `template.draft.yaml`

## Description

Finds the accounts and people in your CRM and product data that just showed intent, ranks them, and drafts the first touch. Runs on a schedule, explains every signal, and nothing sends without your yes.

## Public instructions

### What it already knows

Signal Prospector never sends, never enrolls anyone in a sequence, and never edits CRM ownership. It stages ranked targets and drafts for the owner.

### What it already knows

Signups and trials are hooks, not the prospect list. The right target is usually the executive or champion the signal points to, with the signal used as evidence in the message.

### What it already knows

Rank within a motion (net new, expansion, renewal), never across motions. Accounts with an open opportunity or an active contract are excluded from net-new lists unless the owner asks for them.

## Playbook names

- **account-tiering** `account-tiering` — Scores and tiers accounts inside each motion using weighted signal dimensions the owner can see and tune, so the weekly list is defensible.
- **contact-ranking** `contact-ranking` — Picks and ranks the people to contact at each tiered account, Director-plus and power users first, deduped against CRM ownership and open deals, with verified emails where a tool can verify them.
- **first-touch-drafts** `first-touch-drafts` — Drafts one short first-touch email per ranked contact with the signal named in the hook, in the owner's voice, saved to Drafts. Never sends.
- **getting-started** `getting-started` — First conversation with a new owner. Connects the CRM and product data, sets up the weekly digest, learns the ICP and the exclusion rules, then runs one signal scan on the owner's book.
- **signal-scan** `signal-scan` — Pulls every intent signal across the owner's accounts from the CRM, product analytics, and the public web for a time window, and builds a per-account signal history with sources.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Monday signal digest** — Every Monday morning, scan the week's signals across the owner's book, rank the accounts and contacts, and stage first-touch drafts for review.

- `monday-signal-digest`: cadence `monday` (guess); skill `signal-scan` (matched playbook "signal-scan" (1/2 words)); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Finds the accounts and people in your CRM and product data that just showed inte |
| `title` | page description (first sentence, no trailing period) | Finds the accounts and people in your CRM and product data that just showed |
| `tagline` | page description (first sentence) | Finds the accounts and people in your CRM and product data that just showed inte |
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
| `plugins` | app list | Salesforce (Custom), HubSpot, Attio, M, X, Hunter, Clay, Gmail, Slack |
| `skills` | playbook names slugified | account-tiering, contact-ranking, first-touch-drafts, getting-started, signal-sc |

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
- routine cadence (guessed "monday"): Monday signal digest
- routine instruction body: Monday signal digest
- playbook bodies (private to the Grok Bot app)

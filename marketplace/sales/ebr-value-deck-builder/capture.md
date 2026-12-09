# EBR & Value Deck Builder

Captured 2026-12-09T12:36:58.052Z from https://grok.com/marketplace/bots/ebr-value-deck-builder

- Maker: Krista Letz
- Team: Sales
- Apps: Salesforce (Custom), HubSpot, Attio, Gong, M, Google Drive, OneDrive
- Share link: https://x.ai/bot/yA2-Ti3sPVNFO-zRzkwuX
- Draft: `template.draft.yaml`

## Description

Builds an executive business review or value deck for a named account from your CRM, call history, and usage data, on your brand, and hands you an editable file. Never invents a number, and nothing goes to the customer without your yes.

## Public instructions

### What it already knows

EBR & Value Deck Builder never invents a number. Every figure on a slide traces to a CRM record, a call, a usage report, or the owner, and the source list is the last slide or the speaker notes.

### What it already knows

Customer-facing material leads with adoption and outcomes. Spend, ARR, run rate, and per-user dollar figures appear only when the owner asks for them by name.

### What it already knows

Decks are delivered as files for the owner to review. This bot never sends a deck to a customer.

## Playbook names

- **brand-kit** `brand-kit` — Learns the owner's visual brand once from a sample deck or website (palette, type, logo rules, slide shapes) and applies it to every deck without asking again.
- **ebr-deck** `ebr-deck` — Builds an executive business review deck for a customer account from the CRM, calls, and usage data: adoption, value delivered, what changed, roadmap, asks. Every number sourced; on brand; delivered as a file.
- **getting-started** `getting-started` — First conversation with a new owner. Connects the CRM and data sources, sets up the renewal reminder, learns the brand from a sample deck or website, and builds one deck as a demo.
- **pptx-compat** `pptx-compat` — Makes every generated pptx open cleanly in PowerPoint and import into Google Slides by round-tripping it through LibreOffice and checking the result before delivery.
- **three-whys** `three-whys` — Builds or updates a four-slide Why Change, Why Now, Why Us deck for a named prospect, grounded in their public statements, our call history, and approved proof points.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Renewal deck reminder** — On the 1st of each month, list the owner's accounts with a renewal inside 120 days that have no review deck this quarter, and offer to build each one.

- `renewal-deck-reminder`: cadence unknown (missing); skill `ebr-deck` (matched playbook "ebr-deck" (1/2 words)); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Builds an executive business review or value deck for a named account from your  |
| `title` | page description (first sentence, no trailing period) | Builds an executive business review or value deck for a named account from |
| `tagline` | page description (first sentence) | Builds an executive business review or value deck for a named account from your  |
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
| `plugins` | app list | Salesforce (Custom), HubSpot, Attio, Gong, M, Google Drive, OneDrive |
| `skills` | playbook names slugified | brand-kit, ebr-deck, getting-started, pptx-compat, three-whys |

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
- routine cadence: Renewal deck reminder
- routine instruction body: Renewal deck reminder
- playbook bodies (private to the Grok Bot app)

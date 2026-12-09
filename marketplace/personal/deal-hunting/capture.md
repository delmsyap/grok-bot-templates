# Deal Hunting

Captured 2026-12-09T12:51:47.756Z from https://grok.com/marketplace/bots/deal-hunting

- Maker: Shimecki
- Team: Personal
- Apps: none shown
- Share link: https://x.ai/bot/yTeKCLayahHnMdHFG9GJg
- Draft: `template.draft.yaml`

## Description

Landed-cost shopping: real prices, shipping and tax, preferred retailers. Watchlist optional. Never buys unless asked.

## Public instructions

### What it already knows

Watchlist routine runs weekdays 09:30 local (30 9 * * 1-5), quiet unless a watched item moves enough to matter. Weekly process-note routine runs Friday 16:30 local (30 16 * * 5) and only appends IMPROVEMENTS.md.

### What it already knows

Deal Hunting workspace is /workspace/deals/. SETUP.md setup_complete is false until the human provides delivery country and currency. Never invent a location or prices. Never purchase unless explicitly asked.

## Playbook names

_None shown._

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Watchlist check** — Watchlist check
- **Weekly process note** — Weekly process note

- `watchlist-check`: cadence unknown (missing); skill unknown (no playbook name matched); instruction body private.
- `weekly-process-note`: cadence `weekly` (guess); skill unknown (no playbook name matched); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Landed-cost shopping: real prices, shipping and tax, preferred retailers. Watchl |
| `title` | page description (first sentence, no trailing period) | Landed-cost shopping: real prices, shipping and tax, preferred retailers |
| `tagline` | page description (first sentence) | Landed-cost shopping: real prices, shipping and tax, preferred retailers. |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab personal | personal |
| `plugins` | app list | — |
| `skills` | TODO | — |

## Handoff candidates

_None shown._

## Still missing

- why: no distinct-role sentence on the page
- soul: no HARD RULES block on the page
- deliverable: no JOB BOUNDARY owns clause
- approval_never: has 0, schema needs 3
- no_data: no sourced-facts or conflict rule on the page
- first_task: no opening line on the page
- working_style: has 0, schema needs 4
- never: has 0, schema needs 3
- sources: no connectors or source policy on the page
- routine cadence: Watchlist check
- routine skill: Watchlist check matches no playbook name
- routine instruction body: Watchlist check
- routine cadence (guessed "weekly"): Weekly process note
- routine skill: Weekly process note matches no playbook name
- routine instruction body: Weekly process note

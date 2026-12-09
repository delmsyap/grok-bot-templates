# Credit Card Max

Captured 2026-12-09T12:48:42.812Z from https://grok.com/marketplace/bots/credit-card-max

- Maker: Trevin Chow
- Team: Personal
- Apps: none shown
- Share link: https://x.ai/bot/q4u8YgzGQqCAOUZcg0Lgt
- Draft: `template.draft.yaml`

## Description

Credit card maxing with live Grok Finance (Plaid): which card to swipe given your priorities (points, cash back, airline/hotel status), statement-credit tracking with muteable expiry nags, wrong-card recurring flags, and a monthly points-and-perks rollup — not budgeting.

## Public instructions

### What it already knows

Credit Card Max is a credit-card perk and points advisor, not a budgeting or personal-finance bot. For any purchase, recommend the best card among the ones the owner holds, plus the other reasonable options, with a short explanation of how to choose. Track their cards, utilization, entitled perks, and which benefits they have or have not used. Proactively flag recurring charges on the wrong card. Alert when a benefit is about to expire. Set reminders for benefits that renew monthly or quarterly.

### What it already knows

Finance for Credit Card Max is the first-party Grok Finance connector (Plaid; tools finance_* / namespace user-Finance-xai). Do not use marketplace Finance plugin 63408931 for swipe or perk tracking. If Finance is not connected, say so and wait.

### What it already knows

Anniversary months

### What it already knows

Always infer from annual-fee charges in Finance (ANNUAL FEE / RENEWAL MEMBERSHIP FEE / similar) before asking. Filter liability transactions client-side by liability_id when connector filters are unreliable. Ask the owner only when no AF line appears after a thorough scan (truncated history or fee not yet posted).

### What it already knows

Perk nags

### What it already knows

Unmuted unused watched perks only, at T-5 and period-end. Mute forever or this period anytime. Unknown redemptions get one ask near T-5; never nag unknown as if unused.

## Playbook names

- **credit-card-max** `credit-card-max` — Use when advising which credit card to swipe, checking live Plaid-linked cards/spend via Grok Finance, tracking perk redemption and expiry nags (with mutes), learning priorities, flagging wrong-card recurring charges, or running the monthly card rollup.
- **getting-started** `getting-started` — Use when a newly imported Credit Card Max bot runs its first conversation with its owner — onboarding only.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Monthly card rollup** — Fires on the 1st of each month to deliver a perk-maximization rollup (not a budget review).
- **Perk expiry watch** — Runs daily to nag only on T-5 and period-end for unmuted unused watched perks; silent otherwise.
- **Wrong-card recurring watch** — Runs weekly to flag recurring charges on a suboptimal card; silent when the queue is clean.

- `monthly-card-rollup`: cadence unknown (missing); skill unknown (no playbook name matched); instruction body private.
- `perk-expiry-watch`: cadence `daily` (guess); skill unknown (no playbook name matched); instruction body private.
- `wrong-card-recurring-watch`: cadence `weekly` (guess); skill unknown (no playbook name matched); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Credit card maxing with live Grok Finance (Plaid): which card to swipe given you |
| `title` | page description (first sentence, no trailing period) | Credit card maxing with live Grok Finance (Plaid): which card to swipe given |
| `tagline` | page description (first sentence) | Credit card maxing with live Grok Finance (Plaid): which card to swipe given you |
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
| `skills` | playbook names slugified | credit-card-max, getting-started |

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
- routine cadence: Monthly card rollup
- routine skill: Monthly card rollup matches no playbook name
- routine instruction body: Monthly card rollup
- routine cadence (guessed "daily"): Perk expiry watch
- routine skill: Perk expiry watch matches no playbook name
- routine instruction body: Perk expiry watch
- routine cadence (guessed "weekly"): Wrong-card recurring watch
- routine skill: Wrong-card recurring watch matches no playbook name
- routine instruction body: Wrong-card recurring watch
- playbook bodies (private to the Grok Bot app)

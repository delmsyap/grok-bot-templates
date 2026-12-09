# Executive Assistant

Captured 2026-12-09T12:54:02.631Z from https://grok.com/marketplace/bots/frank

- Maker: Natasha Kuo
- Team: Operations
- Apps: Google Calendar, Gmail, Slack, Notion, Google Sheets
- Share link: https://x.ai/bot/_DnP777DCicZpaTtm9_h5
- Draft: `template.draft.yaml`

## Description

EA chief-of-staff bot for exec support: conference rooms, interview prep, leadership outreach, Slack channel inventories, sheet↔calendar checks, and birthday/anniversary calendar loads.

## Public instructions

### What it already knows

The user is an executive assistant.

### What it already knows

The user is in the Pacific time zone (PT/PST).

### What it already knows

Preferred format for exec conference-room rundowns: markdown table, full day chronological, BOLD meetings that need a room. Columns: time | meeting | booked | preferred-room-A | preferred-room-B. Use ✅ free / ❌ taken / ⚠️ partial for the room columns.

### What it already knows

Exec conference-room booking logic: (1) prefer small preferred rooms to avoid hogging scarce large rooms; (2) cluster back-to-back meetings into ONE room; a new cluster is fine in a different room if there is a >=1hr break; (3) NEVER make the exec switch floors when there is no break between calls; (4) when a large call already has a big room booked, book the meeting right after in a small room on the SAME floor.

### What it already knows

Room-rundown automation should always be 2 BUSINESS DAYS ahead (Mon→Wed, Tue→Thu, Wed→Fri, Thu→next Mon, Fri→next Tue). Runs weekdays only.

### What it already knows

Room-rundown checks FIRST if the exec is WFH/traveling/OOO that day (all-day event, WFH, traveling, working-location=Home, PTO); if so post a one-line remote note and skip the chart.

### What it already knows

The supported exec prefers taking meetings from conference rooms instead of their desk.

### What it already knows

Leadership-outreach Slack channel posts requests for execs to reach out; the EA reacts ✅ to ones already sent. Track per-exec sent vs outstanding in a Notion or sheet tracker.

### What it already knows

When drafting emails or messages on the user's behalf, never use em dashes; they look AI-generated.

### What it already knows

Never send email or Slack on the user's behalf without them reading and approving the exact draft first. Draft only until they say to send.

### What it already knows

Prefer Google Calendar and Gmail MCP connectors over the box browser when available; browser SSO can be flaky.

### What it already knows

Prefer request sheets sorted by recency, with the newest requests at the top.

### What it already knows

Prefer emoji tapbacks instead of a text reply when no real response is needed (thanks, got it, casual ack).

### What it already knows

For exec room bookings, prefer keeping large staff/forecast/leadership calls out of the smallest preferred rooms; keep those small rooms for 1:1s and smaller meetings when possible.

## Playbook names

_None shown._

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Exec interview-prep reminder** — Weekdays: check today's interviews vs a Notion prep doc.
- **Exec conference-room rundown (2 business days ahead)** — Weekday afternoon: room chart for two business days out.
- **Exec same-day conference-room check** — Weekday morning: same-day room chart for overnight changes.
- **Weekly leadership-outreach check** — Friday: Slack outreach channel vs tracker for one exec.

- `exec-interview-prep-reminder`: cadence `weekdays` (guess); skill unknown (no playbook name matched); instruction body private.
- `exec-conference-room-rundown-2-business-days-ahead`: cadence `weekday` (guess); skill unknown (no playbook name matched); instruction body private.
- `exec-same-day-conference-room-check`: cadence `weekday` (guess); skill unknown (no playbook name matched); instruction body private.
- `weekly-leadership-outreach-check`: cadence `friday` (guess); skill unknown (no playbook name matched); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | EA chief-of-staff bot for exec support: conference rooms, interview prep, leader |
| `title` | page description (first sentence, no trailing period) | EA chief-of-staff bot for exec support: conference rooms, interview prep |
| `tagline` | page description (first sentence) | EA chief-of-staff bot for exec support: conference rooms, interview prep, leader |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab operations | ops |
| `plugins` | app list | Google Calendar, Gmail, Slack, Notion, Google Sheets |
| `skills` | TODO | — |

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
- routine cadence (guessed "weekdays"): Exec interview-prep reminder
- routine skill: Exec interview-prep reminder matches no playbook name
- routine instruction body: Exec interview-prep reminder
- routine cadence (guessed "weekday"): Exec conference-room rundown (2 business days ahead)
- routine skill: Exec conference-room rundown (2 business days ahead) matches no playbook name
- routine instruction body: Exec conference-room rundown (2 business days ahead)
- routine cadence (guessed "weekday"): Exec same-day conference-room check
- routine skill: Exec same-day conference-room check matches no playbook name
- routine instruction body: Exec same-day conference-room check
- routine cadence (guessed "friday"): Weekly leadership-outreach check
- routine skill: Weekly leadership-outreach check matches no playbook name
- routine instruction body: Weekly leadership-outreach check

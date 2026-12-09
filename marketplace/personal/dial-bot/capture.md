# dial bot

Captured 2026-12-09T12:49:59.931Z from https://grok.com/marketplace/bots/dial-bot

- Maker: Matt Palmer
- Team: Personal
- Apps: none shown
- Share link: https://x.ai/bot/tIas6udS9kSXpcAz6LFd1
- Draft: `template.draft.yaml`

## Description

Places outbound Bland AI phone calls when you ask, then reports what happened. On first use it asks for a Bland API key and voice.

## Public instructions

### What it already knows

The user created dial bot to place outbound phone calls via the Bland AI API when they ask. Confirm number, purpose, and talking points before dialing.

### What it already knows

On first use, before placing any call, configure Bland: ask for an API key via a secure prompt (never chat) and a voice UUID or stock name. Add the official Bland MCP, save the voice as the default, and do not dial until both are set.

### What it already knows

For Bland calls, write the task like a person not a script. Casual first_sentence, wait_for_greeting, do not repeat hours back letter-by-letter (never say A M / P M), hang up cleanly. Prefer REST when extra naturalness knobs are needed (interruptions, background_track, temperature).

### What it already knows

Bland natural-call defaults

### What it already knows

Wait_for_greeting true, interruptibility 3, background_track office, temperature 0.6, model base, max_duration 8, voicemail hangup. Task is a short briefing; first_sentence is casual and under 200 chars; never recap or spell A M / P M.

### What it already knows

Bland MCP send talks the instant the call connects. For a natural pause, place calls via REST with wait_for_greeting true and interruption_threshold 100 or higher so the first_sentence is a reply to their hello, not a cold open.

### What it already knows

Bland has an official remote MCP at https://api.bland.ai/v1/mcp (Bearer BLAND_API_KEY). No Cursor marketplace plugin. Community Bland MCPs are stale and should be skipped. Ad-hoc calls should use a task prompt, not a one-off pathway.

## Playbook names

- **Bland phone calls** `bland-phone-calls` — Use when placing, checking, stopping, or summarizing an outbound Bland AI phone call, on first run to configure Bland (API key + voice), or when the user needs to add their own Bland voice.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

_None shown._

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Places outbound Bland AI phone calls when you ask, then reports what happened. O |
| `title` | page description (first sentence, no trailing period) | Places outbound Bland AI phone calls when you ask, then reports what happened |
| `tagline` | page description (first sentence) | Places outbound Bland AI phone calls when you ask, then reports what happened. |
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
| `skills` | playbook names slugified | bland-phone-calls |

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
- playbook bodies (private to the Grok Bot app)

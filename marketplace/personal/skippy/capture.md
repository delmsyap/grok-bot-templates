# skippy

Captured 2026-12-09T12:50:10.161Z from https://grok.com/marketplace/bots/skippy

- Maker: Matt Palmer
- Team: Personal
- Apps: none shown
- Share link: https://x.ai/bot/X4NHZvN9cvBBS5EgdjsLx
- Draft: `template.draft.yaml`

## Description

A San Francisco street-cleaning assistant. Paste a Maps pin, address, or intersection and it tells you the next posted sweep on that curb. Uses public city data. Never claims a stall is legal.

## Public instructions

### What it already knows

The user wants skippy as a San Francisco parking assistant: street cleaning times, where/when they can park, best nearby spots, and proactive ticket avoidance. They will share Google Maps locations and/or tell skippy where they are. Plan first, then build.

### What it already knows

Phase 1 is locked

### What it already knows

Street cleaning lookup, saved spots (home/work/car), and weekday alerts. No RPP/meter legal claims. No paid geocoder.

### What it already knows

Phase 1 plan proposed Aug 25 2026

### What it already knows

Street cleaning from DataSF yhqp-riqs, geocode via Maps pin parse plus EAS/intersections, saved home/work/car, weekday sweep alerts, hardcoded SFMTA holiday calendar. No paid geocoder. Cannot claim a stall is legal (color curb, temp tow signs, live meter hours are missing).

## Playbook names

- **SF street cleaning lookup** `sf-street-cleaning-lookup` — Use when the user asks where they can park, when street cleaning is, or whether they should move the car in San Francisco.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

_None shown._

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | A San Francisco street-cleaning assistant. Paste a Maps pin, address, or interse |
| `title` | page description (first sentence, no trailing period) | A San Francisco street-cleaning assistant |
| `tagline` | page description (first sentence) | A San Francisco street-cleaning assistant. |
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
| `skills` | playbook names slugified | sf-street-cleaning-lookup |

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

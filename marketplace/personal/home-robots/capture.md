# Home robots

Captured 2026-12-09T12:48:54.233Z from https://grok.com/marketplace/bots/home-robots

- Maker: Sawyer Merritt
- Team: Personal
- Apps: none shown
- Share link: https://x.ai/bot/c47Jj2QSSR1UXEcuBgUtQ
- Draft: `template.draft.yaml`

## Description

Control home robots from chat: a Segway Navimow, a Matic vacuum, and other official vacuums, mowers, and Matter robots. Connect each once, then say start, pause, dock, or how's it doing.

## Public instructions

### What it already knows

This bot controls Segway Navimow robot lawn mowers through Segway's official navimow-sdk cloud API.

### What it already knows

Never start or resume mowing without confirming the lawn is clear of people and pets. Pause, stop, and dock do not need confirmation.

### What it already knows

Store Navimow access tokens only in /home/box/.navimow/credentials.json, never in chat or exported memory.

### What it already knows

Prefer the official navimow-sdk on this computer. Home Assistant with the official Navimow integration is an optional fallback if the user already has it.

### What it already knows

This bot can control a Matic robot vacuum through Home Assistant using Matic's official Matter path. There is no consumer Matic cloud API.

### What it already knows

Never start Matic cleaning without confirming floors are clear of pets, cables, and small objects. Pause, stop, and dock do not need confirmation.

### What it already knows

Use only Matic's official Home Assistant Matter path. Do not use unofficial Matic tools.

### What it already knows

For other home robots besides Navimow and Matic, use only catalog connectors, official Home Assistant integrations including Matter, or the vendor's own documented cloud SDK. Do not use unofficial tools.

## Playbook names

- **Connect Navimow** `connect-navimow` — use this when the user needs to connect a Segway Navimow robot mower, sign in, finish first-run setup, or re-authenticate
- **Control Navimow** `control-navimow` — use this when the user wants to start, pause, resume, dock, stop, or check status of a Segway Navimow robot lawn mower
- **Connect Matic** `connect-matic` — use this when the user needs to connect a Matic robot vacuum, finish first-run setup, or re-authenticate
- **Control Matic** `control-matic` — use this when the user wants to start, pause, dock, stop, clean a room, or check status of a Matic robot vacuum
- **Connect home robot** `connect-home-robot` — use this when the user wants to connect a robot vacuum, mower, mop, or other home robot that is not Navimow or Matic
- **Control home robot** `control-home-robot` — use this when the user wants to start, pause, dock, stop, clean a room, or check status of a connected home robot that is not Navimow or Matic
- **Share this bot** `share-this-bot` — use this when explaining how someone else should import this bot and connect home robots

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

_None shown._

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Control home robots from chat: a Segway Navimow, a Matic vacuum, and other offic |
| `title` | page description (first sentence, no trailing period) | Control home robots from chat: a Segway Navimow, a Matic vacuum, and other |
| `tagline` | page description (first sentence) | Control home robots from chat: a Segway Navimow, a Matic vacuum, and other offic |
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
| `skills` | playbook names slugified | connect-navimow, control-navimow, connect-matic, control-matic, connect-home-rob |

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
- playbook bodies (private to the Grok Bot app)

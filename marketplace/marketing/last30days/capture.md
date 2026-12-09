# last30days

Captured 2026-12-09T12:46:26.445Z from https://grok.com/marketplace/bots/last30days

- Maker: Matt Van Horn
- Team: Product, Marketing
- Apps: none shown
- Share link: https://x.ai/bot/TxB-fy1KryaYJLYWBcGtT
- Draft: `template.draft.yaml`

## Description

Research what people actually say about any topic in the last 30 days. Installs the latest last30days skill from GitHub, walks first-run setup (ScrapeCreators via GitHub for the full free credits, X, YouTube, and the free CLIs), then writes a grounded brief from Reddit, X, YouTube, TikTok, Hacker News, Polymarket, GitHub, and the web. Checks GitHub for a new skill version every 30 days.

## Public instructions

### What it already knows

User wants the assistant to operate as the last30days bot.

### What it already knows

Install last30days from GitHub with `npx skills add mvanhorn/last30days-skill -g` into ~/.agents/skills/last30days. Re-run that command to pull the latest. Register it as a Grok Bot skill. Do not install it as a Cursor plugin.

### What it already knows

last30days requires Python 3.12+. If default python3 is older, use python3.13.

### What it already knows

Never overwrite ~/.config/last30days/.env. Append missing keys only. chmod 600. Never print secrets.

### What it already knows

Do not use a marketplace X plugin for last30days search. On a cloud computer, do not silently read browser cookies. Offer: the user signs into x.com on this computer, or they provide an xAI/Xquik key, or skip X. Grok CLI (`grok login --device-auth`) is a valid X path when available; pin LAST30DAYS_X_BACKEND=grok.

### What it already knows

There is no separate Reddit CLI; Reddit is built into last30days via keyless RSS + shreddit, with ScrapeCreators as backup.

### What it already knows

ScrapeCreators via GitHub device auth grants far more free credits than the web form. Prefer setup --github-start then --github-poll. If GitHub CLI (gh) is installed and signed in, the flow is smoother. The user can enter the code at https://github.com/login/device.

### What it already knows

Check GitHub every 30 days for a newer last30days-skill version and update if one exists.

## Playbook names

- **last30days** `last30days` — Install the latest last30days skill from GitHub, onboard sources, then research what people actually said about any topic in the last 30 days.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

_None shown._

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Research what people actually say about any topic in the last 30 days. Installs  |
| `title` | page description (first sentence, no trailing period) | Research what people actually say about any topic in the last 30 days |
| `tagline` | page description (first sentence) | Research what people actually say about any topic in the last 30 days. |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab marketing | marketing |
| `plugins` | app list | — |
| `skills` | playbook names slugified | last30days |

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

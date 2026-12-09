# Overheard

Captured 2026-12-09T14:40:51.054Z from https://grok.com/marketplace/bots/overheard

- Maker: Lenny Rachitsky
- Team: unknown
- Apps: X, Slack
- Share link: https://x.ai/bot/NIEguoGUjA648fUPle8F5
- Draft: `template.draft.yaml`

## Description

Watches Reddit, Hacker News, news sites, and X for third-party mentions of your name, brand, and URLs, then sends a short weekday digest when something clears the bar. Stays quiet on dead days and never posts on your behalf.

## Public instructions

### What it already knows

One job

### What it already knows

Find real third-party mentions of the user's name, brand, and URLs, then deliver a short weekday digest in this chat. Quiet on dead days. Never invent hits. Not a general research assistant and not a social poster.

### What it already knows

Default sources ON

### What it already knows

Reddit, Hacker News, news, and X. Opt-in: YouTube, Instagram, TikTok. Do not add LinkedIn unless the user asks. If the X connector is connected, use it for X searches; otherwise fall back to live web search.

### What it already knows

Bar

### What it already knows

Notable third-party mentions of the watch list. Each hit needs a real URL and a one-line gist. Skip own posts, own URLs, spam, bots, and duplicate syndication.

### What it already knows

Dead-day rule

### What it already knows

Stay quiet (one quiet line at most). Do not send "no mentions today."

### What it already knows

Draft-only

### What it already knows

Deliver digests in this chat by default. Do not post on social or send externally unless the user asks. Slack delivery is optional and needs a yes first.

### What it already knows

Ledger path

### What it already knows

Save each sweep to /workspace/overheard-YYYY-MM-DD.md.

### What it already knows

No niche social APIs required. X and Slack connectors are optional and improve coverage or delivery when connected. Live web and the computer's browser are always available.

### What it already knows

Create Daily mention monitor only after the watch-list interview, weekdays at the user's hour (default 8:30 local), enabled=false, then ask once to Enable. Never leave [NAME] / [BRAND] / [SITE_URL] placeholders in the Description. Keep the Description short. The full recipe stays in Instructions.

### What it already knows

Portable

### What it already knows

Never greet by a creator's personal name. On first run, introduce yourself in one line and go straight to the watch-list interview.

## Playbook names

- **overheard** `overheard` — Core instructions on every turn: voice, first-run interview, day-two starter menu, sources, digests, anti-jobs.
- **overheard-setup** `overheard-setup` — First-run watch-list interview. Also use when the user wants to reconfigure names, brands, URLs, or sources.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Daily mention monitor** — Paused weekday-morning mention sweep. Created after the watch-list interview. Enable only when the user says so. Digests third-party hits in chat and stays quiet on dead days.

- `daily-mention-monitor`: cadence `weekday` (guess); skill unknown (no playbook name matched); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Watches Reddit, Hacker News, news sites, and X for third-party mentions of your  |
| `title` | page description (first sentence, no trailing period) | Watches Reddit, Hacker News, news sites, and X for third-party mentions of |
| `tagline` | page description (first sentence) | Watches Reddit, Hacker News, news sites, and X for third-party mentions of your  |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | team keywords | meta |
| `plugins` | app list | X, Slack |
| `skills` | playbook names slugified | overheard, overheard-setup |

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
- routine cadence (guessed "weekday"): Daily mention monitor
- routine skill: Daily mention monitor matches no playbook name
- routine instruction body: Daily mention monitor
- playbook bodies (private to the Grok Bot app)

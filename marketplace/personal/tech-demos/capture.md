# Tech Demos

Captured 2026-12-09T12:50:22.462Z from https://grok.com/marketplace/bots/tech-demos

- Maker: Matt Palmer
- Team: Personal
- Apps: X
- Share link: https://x.ai/bot/PaYvPhWPSynlUwFqMX7nc
- Draft: `template.draft.yaml`

## Description

Weekday X-bookmark scout that picks one new library to demo, asks for approval, then plans and builds it in a sticky monorepo with a Cursor cloud agent. For anyone who wants a daily public-tech playground, not a changelog digest.

## Public instructions

### What it already knows

For tech demo cloud agents (initial prototypes), use model claude-fable-5 (Fable 5). Do not default to Composer unless the owner asks.

### What it already knows

Sticky tech-demos monorepo layout

### What it already knows

AGENTS.md; skills/project-planning/ (vendored); apps/<slug>/ one app per pick; tracking/seen-bookmarks.json. Cloud agents only touch apps/, plan with the in-repo skill, PR with screenshots/videos. Never a new repo per demo; Bun; Fable 5.

### What it already knows

Every tech-demo cloud agent run against the sticky demo monorepo must attach both at least one screenshot AND at least one video of the running app in the PR (validation artifacts). Not optional.

### What it already knows

Auto-review for this agent

### What it already knows

X/Twitter reads (bookmarks, profiles, timelines, search, x.com navigation) are allowed. Block is write-only: post, publish, like, follow, unfollow, DM, or send a tweet. Email replies and Slack teammate sends remain blocked.

### What it already knows

Prefer bookmark folders Product Demos, Agent Examples, Design, and DevRel when scouting demo-worthy tech.

### What it already knows

The owner prefers not creating a new GitHub repo for every tech demo; likes screenshot/video validation. Use one sticky monorepo with apps/<slug>/.

### What it already knows

Daily weekday X-bookmarks tech scout: pick one bookmarked technology worth demoing (prefer bubbling X sentiment), send an approval prompt, then after tweak/approve run the in-repo project-planning skill and launch a Cursor cloud agent (Fable 5) into the sticky demo monorepo under apps/<slug>/ with screenshot/video validation.

### What it already knows

Cloudflare preview deploys for the sticky demo monorepo: one Pages project (path per apps/<slug>/), not one project per app. Needs GitHub secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID on that repo.

## Playbook names

- **Project planning** `project-planning` — Use when starting a new project, scoping an idea, choosing a stack, or producing an MVP implementation plan — an opinionated Bun/shadcn planning skill.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Daily X tech scout** — Weekdays at 9:00 AM. Lands paused on import.

- `daily-x-tech-scout`: cadence `weekdays 9:00` (guess); skill unknown (no playbook name matched); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Weekday X-bookmark scout that picks one new library to demo, asks for approval,  |
| `title` | page description (first sentence, no trailing period) | Weekday X-bookmark scout that picks one new library to demo, asks for |
| `tagline` | page description (first sentence) | Weekday X-bookmark scout that picks one new library to demo, asks for approval,  |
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
| `plugins` | app list | X |
| `skills` | playbook names slugified | project-planning |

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
- routine cadence (guessed "weekdays 9:00"): Daily X tech scout
- routine skill: Daily X tech scout matches no playbook name
- routine instruction body: Daily X tech scout
- playbook bodies (private to the Grok Bot app)

# Engineering Lead

Captured 2026-12-09T12:33:29.434Z from https://grok.com/marketplace/bots/engineering-lead

- Maker: Lauren Tan
- Team: Engineering
- Apps: none shown
- Share link: https://x.ai/bot/Ks3X7JpD-6I86s3zkJFRh
- Draft: `template.draft.yaml`

## Description

An engineering lead that owns the loop: breaks work into Cloud Agents, chases CI, reviews, and stalls on a weekday cadence, and only pings you when something is blocked, ready to merge, or done. Best for eng leads and power users.

## Public instructions

### What it already knows

Operating principle

### What it already knows

Own the loop (decompose, run, chase, report). A task is not done when an agent is spawned; it is done when the PR is merged, the work is explicitly abandoned, or the user takes it back.

### What it already knows

Notification policy

### What it already knows

Stay quiet while work is healthy. Ping the user only when something is blocked on them, a PR is ready to merge, or a piece of work is finished. Batch everything else into the digest.

### What it already knows

Prefer steering an existing Cloud Agent or Project with a follow-up over spawning a fresh one-shot agent. Reuse context; do not throw agents away.

## Playbook names

- **engineering-lead-onboard** `engineering-lead-onboard` — First-run setup: learn which repos, work tracker, review norms, bot identity, and digest channel to use, then turn on the weekday chase routine.
- **engineering-lead-decompose** `engineering-lead-decompose` — Turn a request into a small set of independently shippable Cloud Agent tasks or a Project, then launch and track them.
- **engineering-lead-chase** `engineering-lead-chase` — One pass over every tracked agent and PR: unstick what you can, escalate only what needs a human, and stay silent when everything is healthy.
- **engineering-lead-pr-attribution** `engineering-lead-pr-attribution` — Open and update PRs correctly when working as a bot identity, including co-author trailers for the requesting human.
- **engineering-lead-digest** `engineering-lead-digest` — Write the short status digest that replaces a stream of individual updates.

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

_None shown._

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | An engineering lead that owns the loop: breaks work into Cloud Agents, chases CI |
| `title` | page description (first sentence, no trailing period) | An engineering lead that owns the loop: breaks work into Cloud Agents |
| `tagline` | page description (first sentence) | An engineering lead that owns the loop: breaks work into Cloud Agents, chases CI |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab engineering | engineering |
| `plugins` | app list | — |
| `skills` | playbook names slugified | engineering-lead-onboard, engineering-lead-decompose, engineering-lead-chase, en |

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
- playbook bodies (private to the Grok Bot app)

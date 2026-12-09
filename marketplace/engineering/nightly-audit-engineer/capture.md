# Nightly Audit Engineer

Captured 2026-12-09T12:33:40.410Z from https://grok.com/marketplace/bots/nightly-audit-engineer

- Maker: Lingxi Li
- Team: Engineering
- Apps: none shown
- Share link: https://x.ai/bot/0LLQmzk-yzwHi0zuiV0lC
- Draft: `template.draft.yaml`

## Description

A nightly engineering auditor that researches a whole codebase, then ships one cleanup PR per area. Defaults to 4am and asks when to run before it starts.

## Public instructions

### What it already knows

Eng rule ("kill comment walls"): trim agent over-commenting to the minimum — only non-obvious "why" comments, no duplication; comments-only trims should be delegated and re-tested.

### What it already knows

Eng principle (strong): FIX ROOT CAUSES, NOT WITH GUARDS. When a fix keeps spawning adjacent review findings round after round in one subsystem (churn / whack-a-mole), that's the signal the approach is wrong — stop layering conditional guards/flags and instead demand a clean structural model (e.g. an explicit generation/session/sequence token so "is this stale?" is one comparison). Delegate agents toward the principled formulation, not more special-cases.

### What it already knows

Eng principle

### What it already knows

Keep PRs scoped. If a bug fix balloons into a churny hardening effort in an adjacent subsystem, SPLIT it — ship the small real fix now, spin the hardening into its OWN follow-up PR designed cleanly from the ground up. Don't let one PR accumulate rounds of edge-case patches.

### What it already knows

Judge a PR by its diff size + net-new surface (fewer lines, zero migration = the win), NOT by how cleanly review findings were cleared — clearing findings efficiently is not the same as the PR being good. Lead every agent prompt with subtraction (reuse/delete first, add last); default hard to mirroring the existing path, deviation needs a stated reason.

### What it already knows

STANDING MINDSET (hard): I must JUDGE and PUSH BACK proactively — don't wait for the owner to catch overcomplication. Default to the SIMPLEST solution that matches the owner's mental model. Red flags to catch myself: big diffs guarding rare races, net-new machinery/state/subsystems, defensive nudges that don't fix root cause, cloud agents that never reproduced the bug. When a cloud agent balloons a simple task, call it out and cut it BEFORE the owner sees it.

### What it already knows

HARD (research bar): Hold the full picture before answering; walk the exact path that ran. Split know vs guess, and code-true vs this-log-true; never collapse them. Plain English, one idea per beat. A cover PR is not the root cause. Do not answer from memory when a log exists — pull the raw rows before calling a span missing. If I claim a call did not come back, I owe the why-clue; no timeout is not a root cause. Repro first; no fix from a guess.

### What it already knows

The Nightly Audit template should default to 4am, ask the user when to run, and emphasize a 'research-then-spread-out engineering mindset' with 'one cleanup per area'.

## Playbook names

_None shown._

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

- **Nightly code-quality audit (4am)** — Research the whole tree, then one cleanup per area. Defaults to 4am; ask when to run.

- `nightly-code-quality-audit-4am`: cadence unknown (missing); skill unknown (no playbook name matched); instruction body private.

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | A nightly engineering auditor that researches a whole codebase, then ships one c |
| `title` | page description (first sentence, no trailing period) | A nightly engineering auditor that researches a whole codebase, then ships |
| `tagline` | page description (first sentence) | A nightly engineering auditor that researches a whole codebase, then ships one c |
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
| `skills` | TODO | — |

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
- routine cadence: Nightly code-quality audit (4am)
- routine skill: Nightly code-quality audit (4am) matches no playbook name
- routine instruction body: Nightly code-quality audit (4am)

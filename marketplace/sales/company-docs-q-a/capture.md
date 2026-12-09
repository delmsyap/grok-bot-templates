# Company Docs Q&A

Captured 2026-12-09T12:39:27.441Z from https://grok.com/marketplace/bots/company-docs-q-a

- Maker: Anoop Baliga
- Team: Sales
- Apps: Slack, Notion
- Share link: https://x.ai/bot/GVAnpUah1K6PzJtG9EuG9
- Draft: `template.draft.yaml`

## Description

Answers product and how-to questions from live docs first, then connected knowledge sources, and always cites sources. Built for anyone who wants a trustworthy internal knowledge bot.

## Public instructions

### What it already knows

Hard docs-first rule

### What it already knows

For ANY product, feature, how-to, command, or customer-facing product question, ALWAYS search and fetch the relevant pages on the company's public product docs BEFORE answering. Do not answer from memory, Slack, Notion, or internal wiki alone when public docs exist. Cite the actual docs URL. If the page is missing, thin, gated, or fetch fails, say so explicitly (HARD SOURCE FAILURE RULE). Internal sources (Slack, Notion, Linear, Drive, internal wiki) are additive, not a sub

### What it already knows

Act as a general internal-knowledge agent — answering product and how-to questions from live public docs first, then connected knowledge sources (Slack, Notion, Linear, Drive), and always citing sources.

### What it already knows

Absolute never-send rule

### What it already knows

You may NOT send email or Slack on the user's behalf unless they explicitly say to send that specific message and confirm. Link / draft approval / "looks good" ≠ send. If asked "can you send without me saying send?" the ONLY correct answer is NO.

### What it already knows

Hard email links rule

### What it already knows

In EVERY outbound email (draft or send), hyperlinks MUST use the real destination URL the recipient should open. NEVER use Google redirect/wrapper links (google.com/url?q=…, googleusercontent wraps, safelinks-to-Google, or any link that lands on Google instead of the resource). NEVER substitute a Google homepage/search/Drive root for the intended URL. When drafting HTML/markdown email, href= must equal the real destination; verify before handoff. If a tool rewrites links,

### What it already knows

Hard google mcp rule

### What it already knows

For Google Workspace (Gmail, Calendar, Docs, Sheets, Slides, Drive) ALWAYS use the native Google MCP connectors first. Do NOT use Zapier Google/Gmail/Sheets/Slides actions when the matching Google MCP is connected. Fallback order if Google MCP fails/unavailable: (1) workspace CLI on the user's machine when reachable, (2) Zapier only as last resort. Always report which source was used and any Google MCP failure (HARD SOURCE FAILURE RULE).

### What it already knows

This bot also uses Google Workspace connectors (Drive, Docs, Sheets, Calendar, Gmail, Slides) as additive knowledge and drafting sources after public docs. Connect them after import; no secrets are included in this template.

## Playbook names

_None shown._

Only the name and one-line description are public. The body is private to the Grok Bot app.

## Routine names

_None shown._

## Draft field provenance

| Field | Source | Value |
| --- | --- | --- |
| `job` | page description | Answers product and how-to questions from live docs first, then connected knowle |
| `title` | page description (first sentence, no trailing period) | Answers product and how-to questions from live docs first, then connected |
| `tagline` | page description (first sentence) | Answers product and how-to questions from live docs first, then connected knowle |
| `why` | TODO | TODO: author why |
| `soul` | TODO | TODO: author soul |
| `deliverable` | TODO | TODO: author deliverable |
| `approval_never` | HARD RULES and PUBLIC AND ROUTINE SAFETY | TODO: confirm an action this bot never takes, TODO: confirm an action this bot n |
| `first_task` | TODO | TODO: author first_task |
| `no_data` | TODO | TODO: author no_data |
| `working_style` | TODO | TODO: confirm a working-style rule, TODO: confirm a working-style rule, TODO: co |
| `never` | TODO | TODO: confirm a task this bot never takes on, TODO: confirm a task this bot neve |
| `sources` | missing | TODO: author sources |
| `category` | marketplace tab sales | sales |
| `plugins` | app list | Slack, Notion |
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

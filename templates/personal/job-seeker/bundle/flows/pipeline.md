# Pipeline

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Show and update the application board.

## Read

```sql
SELECT id, company, role, platform, status, applied_at, url
FROM job_seeker_applications
ORDER BY updated_at DESC
```

Group by stage: `discovered`, `contacted`, `applied`, `in_review`, `screening`,
`interview`, `offer`, `hired`, and the closed stages `rejected`, `withdrawn`,
`skipped`.

## Show

1. Print counts by stage and the oldest item in each active stage.
2. Build a small board with `openbot.html_render` (`{ html, title }`): one column
   per stage, one card per application with company, role, stage age and the next
   action. No secrets and no full message bodies.
3. When the owner asks for a durable card, use `openbot.dashboard` with
   `action: "add"`, `title`, `request` (the owner's own words) and one of `chart`,
   `number` or `text`. Do not add cards unprompted.

## Move a stage

Only after the owner names the move:

```sql
UPDATE job_seeker_applications
SET status = ?, updated_at = datetime('now')
WHERE id = ?
```

Append `{from, to, at, reason}` to the application's `data.stage_history`.

## Rules

- A stage move needs evidence: a message, an interview invite, a rejection.
- Never mark `offer` or `hired` from a guess.
- Closed stages stay visible when the owner asks for the full view.

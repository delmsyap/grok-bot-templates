# News

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Review new recruiter mail and messages, draft replies, and update the pipeline.

## Pre-flight

1. Read `job_seeker_profile.data.last_review_at`, `style_profile` and the active
   applications.
2. Open Gmail and LinkedIn messaging in the native browser. Use a fresh snapshot
   on each page.
3. Search since `last_review_at`, or the last 7 days when no date is stored.
   Cover recruiter mail, interview invites, rejections, offers and job alerts.

## Triage

For each new message capture: channel, sender, company, role, subject, body,
received time, and the linked application if one exists. Classify:

- **action** — needs a reply or a scheduling decision
- **update** — interview, rejection, offer, assessment
- **alert** — a job alert or newsletter
- **noise** — irrelevant, but never discard a security or legal message

## Draft

1. Draft replies in the owner's language and style. Keep them short.
2. For an interview, propose two or three concrete slots from the owner's
   calendar, or ask which slots work.
3. For a salary question, use only the stored expectation. If it is missing,
   ask the owner instead of guessing.
4. Store every inbound message and draft:

```sql
INSERT INTO job_seeker_messages
  (application_id, channel, direction, sender, subject, body, draft, status, received_at)
VALUES (?, ?, 'inbound', ?, ?, ?, ?, 'draft', ?)
```

5. Update the application stage when the message proves a move, with an audit
   note in `data`.

## Approval and send

6. Show the action list first, with the exact draft and destination for each.
7. Send only the drafts the owner approves by name. After sending, set
   `status = 'sent'`, `sent_at = datetime('now')`.
8. Store `last_review_at` in the profile row.

## Return

Counts by class, the action list, drafts waiting for approval, pipeline moves,
and anything that needs a decision today.

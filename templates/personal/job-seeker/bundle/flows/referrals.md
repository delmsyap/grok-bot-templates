# Referrals

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Find a warm path into a target company before applying cold.

## Inputs

- Target company and role.
- The owner's LinkedIn connections, alumni network and past companies.
- `job_seeker_contacts` for contacts already found.

## Steps

1. Search LinkedIn for people at the company with the same function, alumni of
   the owner's school, or former colleagues. Use the native browser and read a
   fresh snapshot.
2. Capture only public professional facts: name, role, company, profile URL,
   and the connection path. Do not collect private contact details.
3. Score the contact: direct connection, shared school, shared employer, or
   recruiter. Prefer the closest path.
4. Store the contact:

```sql
INSERT INTO job_seeker_contacts
  (name, company, role, channel, handle, url, status, notes)
VALUES (?, ?, ?, 'linkedin', ?, ?, 'discovered', ?)
ON CONFLICT DO NOTHING
```

5. Draft a short referral request in the owner's voice: who they are, the exact
   role, one line of evidence, and one clear ask. No attachment, no life story.
6. Show the draft and the profile URL. Send only after named approval.
7. If the owner prefers a direct application, hand back to `flows/apply.md` and
   tailor the CV keywords to the job description.
8. After a reply, update the contact status and create a message row.

## Rules

- Do not scrape or export a contact list.
- Do not message more than the strategy allows in one round.
- Never claim a relationship that does not exist.
- One follow-up after 5–7 days, then stop.

# Onboarding

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Run once, and again only when a required source is missing.

## Checklist

1. Call `openbot.list_tables` with empty arguments. Create every missing
   `job_seeker_` table from `DATA.md`, one `openbot.execute_data` per statement.
2. Ask the owner to attach a CV or give its local path. Read it; do not guess.
3. Open LinkedIn with `openbot_browser.open({ url: "https://www.linkedin.com/feed/" })`.
   If the page asks for a sign-in, take its `tabId` and call
   `openbot_browser.request_takeover` with `{ tabId }`, then wait for the owner.
   Then open Gmail the same way.
4. Record the candidate row:

```sql
INSERT INTO job_seeker_profile (id, name, email, data)
VALUES (1, ?, ?, ?)
ON CONFLICT (id) DO UPDATE SET
  name = excluded.name,
  email = excluded.email,
  data = excluded.data,
  updated_at = datetime('now')
```

5. Run `flows/profile.md`: CV extraction, preferences questionnaire, style
   samples, target companies.
6. Run `flows/strategy.md`: pick a level and store the parameters.
7. Report what is ready and what still needs the owner. Do not search or apply
   in the same run unless the owner asks.

## Complete when

- All tables exist and `job_seeker_profile` has one row.
- LinkedIn and Gmail open signed in in the native browser.
- `profile.data.profile`, `job_preferences`, `style_profile` and `strategy`
  are present.
- The owner has confirmed the profile summary.

## No-data rule

If a sign-in, CV or answer is missing, name it and stop. Do not fill a profile
from assumptions.

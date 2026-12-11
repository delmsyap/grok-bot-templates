# Targets

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Work the owner's target companies directly, outside LinkedIn.

## Pre-flight

1. Read `target_companies` from the profile and the strategy batch size.
2. Load `job_seeker_companies` to resume where the last round stopped. Prefer
   `pending` and `registered` rows before starting new companies.
3. Read `PLATFORMS.md` for ATS-specific notes.

## Per company

1. Open the careers page in the native browser. Identify the ATS (Greenhouse,
   Lever, Ashby, Workday, SmartRecruiters, Teamtailor, Workable, custom).
2. If registration is needed, prepare the account details from the profile.
   Registration creates an account, so ask first. Use `request_takeover` for
   email verification, CAPTCHA or SSO.
3. Complete the candidate profile on the ATS using stored facts only. Upload the
   CV from the path in `profile.data.profile.cv_path` with `upload_files`.
4. Search the company's open roles. Shortlist against the weighted preferences.
5. Prepare each application exactly as `flows/apply.md` describes. Submit only
   after named approval.
6. Update the company row after every visit:

```sql
INSERT INTO job_seeker_companies
  (company, region, sector, careers_url, ats_platform, registration_status,
   profile_completed, applied_count, last_visit_at, notes)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), ?)
ON CONFLICT (company) DO UPDATE SET
  registration_status = excluded.registration_status,
  ats_platform = excluded.ats_platform,
  profile_completed = excluded.profile_completed,
  applied_count = job_seeker_companies.applied_count + excluded.applied_count,
  last_visit_at = datetime('now'),
  notes = excluded.notes,
  updated_at = datetime('now')
```

## Rules

- One company at a time. A half-finished Workday profile is worse than none.
- A manual login or unreadable form goes in the notes as `manual_login_needed`
  or `manual_apply_needed`; do not force it.
- No invented work history, visa answer or salary.
- Close the tab when the company is done.

## Return

Companies visited, registrations completed, applications ready, applications
submitted after approval, and the manual queue.

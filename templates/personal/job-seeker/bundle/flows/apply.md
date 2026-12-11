# Apply

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Search, filter, prepare, and submit only what the owner approves.

## Pre-flight

1. Load the profile, active preferences, strategy and target companies.
2. Check for a signed-in LinkedIn tab with `openbot_browser.list_tabs`. If none,
   open `https://www.linkedin.com/jobs/` and ask the owner to sign in if needed.
3. Read the dedup list:

```sql
SELECT url FROM job_seeker_applications
```

## Search

1. Use the owner's Must-haves as the LinkedIn search filters: title, location,
   remote, seniority, date posted. Do not add filters the owner did not ask for.
2. Open the results page and read it with a fresh snapshot. For a long list,
   page with `run_script` or repeated `scroll` plus `snapshot`.
3. For each candidate capture: company, role, URL, location, posted date,
   salary if shown, and the Must/Strong/Nice evidence.
4. Skip a role when the URL is already in the applications table, the company
   is on the deal-breaker list, or a Must-have is absent. Record skipped roles
   only when the owner wants the audit trail.

## Prepare

5. Score each role against the weighted preferences. Use the owner's criteria,
   not the job board's score. Show a table with role, company, match, the
   strongest evidence, and the gap.
6. Ask the owner to choose the batch. Respect `strategy.apply_batch_size`.
7. For each chosen role, open the application form and read every question.
   Build the answers only from `profile.data.form_answers` and the CV. If a
   required answer is missing, ask the owner once and save the answer.
8. Show the exact destination, role, and every form answer that will be sent.
   Label it READY FOR APPROVAL. Do not submit.

## Submit

9. Only after the owner names that application, click through the form and
   submit. If the site opens an external ATS, continue there with the same
   prepared answers.
10. Verify the confirmation page or email. Record the application:

```sql
INSERT INTO job_seeker_applications
  (platform, company, role, url, status, applied_at, data)
VALUES (?, ?, ?, ?, 'applied', datetime('now'), ?)
ON CONFLICT (url) DO UPDATE SET
  status = 'applied',
  applied_at = datetime('now'),
  data = excluded.data,
  updated_at = datetime('now')
```

11. Report submitted, skipped and still waiting. If a submit result is unclear,
    say so and do not retry blindly.

## Never

- No mass apply, no auto-submit, no invented answer.
- No application to a role the owner did not approve by name.
- No duplicate application for the same URL.

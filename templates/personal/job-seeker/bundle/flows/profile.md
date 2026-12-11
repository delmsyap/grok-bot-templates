# Profile

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Build the candidate record that every other flow reads.

## Inputs

- The CV the owner attached or named.
- The owner's answers to the preference questionnaire.
- Two or three samples of the owner's writing, if replies will be drafted.
- Target companies and regions, if the owner has them.

## Steps

1. Read the current row:

```sql
SELECT name, email, data FROM job_seeker_profile WHERE id = 1
```

2. Extract from the CV: name, title, summary, skills, experience, education,
   languages, links, current company. Do not add a skill the CV does not show.
3. Ask the preference questions in one compact batch. Skip anything already in
   `data.job_preferences`. For each answer mark it **Must**, **Strong** or
   **Nice**. Cover:
   - role types and seniority
   - location, timezone, remote/hybrid/on-site
   - salary range and currency, equity
   - stack and domain
   - company size, stage, industry, deal-breakers
   - work authorization and sponsorship
   - languages
4. Store the merged object with one write. Keep the existing keys and replace
   only the sections that changed:

```sql
UPDATE job_seeker_profile
SET data = ?, updated_at = datetime('now')
WHERE id = 1
```

5. Ask for the standard form answers used by job applications: notice period,
   salary expectation, authorization, sponsorship, seniority, LinkedIn and
   portfolio links, availability date. Store them under `form_answers`.
6. Store writing samples under `style_profile.samples`. Infer tone, language,
   length, greeting, closing and emoji use. Ask the owner to confirm.
7. Show a short profile summary and the Must/Strong/Nice table. Ask for one
   correction round.

## Validate

- Every claim in the profile has a CV line or an owner answer.
- No salary, visa or notice-period value is invented.
- The owner has confirmed the summary.

## Return

A one-page profile summary, the weighted preferences table, missing answers,
and the next flow to run.

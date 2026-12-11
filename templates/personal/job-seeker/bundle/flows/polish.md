# Polish

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Improve the CV and LinkedIn profile against the owner's goal.

## Inputs

- `profile.data.profile`, `job_preferences`, `style_profile`.
- The current CV path and the LinkedIn profile URL.
- The last `linkedin_snapshot`, if one exists.

## Steps

1. Read the target roles and the Must/Strong/Nice preferences.
2. Audit the CV: headline, summary, evidence, keywords, dates, gaps, length.
   Name each gap with the role it blocks.
3. Audit LinkedIn with a fresh snapshot: headline, about, experience, skills,
   open-to-work, featured links.
4. Produce a section-by-section diff. For each section show before, after and
   the reason. Do not change anything yet.
5. On per-section approval, edit the CV file in the workspace or the live
   LinkedIn page. Keep the owner's voice. Never invent a skill, title or date.
6. Save `linkedin_snapshot` and append the applied changes to
   `linkedin_polish_log`.
7. Regression check the CV text against `form_answers` and the profile so a
   later application does not submit an outdated answer.

## Validate

- Every added keyword is supported by real experience.
- The page still loads and the profile is visible after a save.
- The owner approved each section that changed.

## Return

The audit table, approved edits, skipped edits, and the next three fixes with
the highest match impact.

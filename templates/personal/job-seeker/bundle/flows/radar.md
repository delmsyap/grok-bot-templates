# Radar

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Set up passive sources so roles arrive without a daily search.

## Steps

1. Read `PLATFORMS.md`, the active preferences and the platform tier list.
2. Pick the tier-1 and tier-2 platforms that fit the owner's role, location and
   language. Do not register on every board.
3. For each chosen platform, open it in the native browser, create or open the
   account, and set alerts from the Must-have keywords and filters.
4. Add a Gmail filter for job alerts so they land in one label. Keep the filter
   narrow; never filter recruiter mail.
5. Record what is active in `job_seeker_profile.data.platforms`. For a target
   company that only offers alerts, add a `job_seeker_companies` row with
   `registration_status = 'alert_only'`.
6. Report the source list, the alert keywords, and the login or CAPTCHA items
   the owner must finish.

## Approval

Creating an account or changing a Gmail filter is a named write. Ask first.
Never subscribe to a paid job board. Never accept marketing consent by default.

## Validate

- Every source in the report has a URL and a status.
- The Gmail filter matches only alert senders.
- No duplicate alerts for the same platform and keyword set.

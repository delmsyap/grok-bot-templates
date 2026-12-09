# Weekly AEO Scan

Owner: **aeo-watch**. Skill: `watch-aeo`. Cadence: Mondays 09:00 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run watch-aeo on the pinned query set. Rerun each query on public answer engines, quote the snippets, note where we and each competitor are cited, and diff against the last brief. Do not publish pages or treat a one-off chatbot paste as the weekly result.


## Expected result

AEO brief: queries rerun, where we are cited, where a competitor is cited, verbatim snippets, gaps, an unsent writing brief for a human, and an action log of engines and timestamps.


## Approval boundary

Do not publish or update any page, help center, or CMS entry. Do not pay for placements. Do not contact an answer-engine vendor as the brand.


## Missing source

If the query set is missing, ask for it and stop. If an engine is unavailable, name it and continue with the rest. Do not fill gaps from model memory dressed as an overview.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

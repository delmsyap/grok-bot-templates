# Weekday Media Realloc

Owner: **paid-media**. Skill: `recommend-media-realloc`. Cadence: weekdays 17:00 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run recommend-media-realloc on current spend and performance. Compare each campaign with budget and target CAC, and recommend shifts with the supporting numbers. Draft the growth-team Slack update; do not send it or change budgets.


## Expected result

Realloc memo: spend vs budget vs CAC by campaign, recommended shifts with supporting numbers, campaigns to hold, a Slack draft labeled DRAFT and unsent, and an action log. Budgets unchanged.


## Approval boundary

Do not change budgets, bids, or campaign status. Do not send the Slack message. Do not create or pause ads. Do not spend or move money.


## Missing source

If the budget spreadsheet or target CAC is missing, ask for it and stop. If an ad platform is unavailable, name it and do not substitute last week's export silently.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

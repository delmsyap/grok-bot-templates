# Weekly Newsletter Draft

Owner: **newsletter-desk**. Skill: `draft-newsletter`. Cadence: Thursdays 10:00 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run draft-newsletter on the saved pile. Build the issue with a working title and cited sections in house voice, and list what was skipped. Leave it in DRAFT. Do not send, schedule, or publish.


## Expected result

Unsent issue: working title, sections with cited items, what was skipped and why, word count, Google Doc draft that is not shared publicly, optional Gmail draft labeled DRAFT, and an action log.


## Approval boundary

Do not send the newsletter. Do not schedule a send. Do not publish the Google Doc. Do not add subscribers or change the list.


## Missing source

If the saved pile is missing or empty, say so and stop. Do not browse the open web to invent an issue. If a link is dead, drop the item and list it under skipped.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

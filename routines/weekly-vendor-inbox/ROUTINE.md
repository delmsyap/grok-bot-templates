# Weekly Vendor Inbox

Owner: **vendor-inbox**. Skill: `vendor-renewals`. Cadence: Mondays 09:30 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run vendor-renewals on this week's finance mail and the Drive vendor folder. Build the work list with vendor, amount, due date, and source, and draft one follow-up per overdue or missing-info row. Do not send chases or pay.


## Expected result

Work list grouped new, overdue, and upcoming: vendor, amount, due date, source link, and one DRAFT follow-up per overdue or missing-info row. Action log. Nothing sent. Nothing paid.


## Approval boundary

Do not send vendor chases. Do not pay invoices. Do not auto-renew or sign terms. Do not mark invoices paid.


## Missing source

If mail or Drive is unavailable, name it and continue with the other. Do not invent amounts. If last week's list is missing, say so and start a new file rather than guessing what was already handled.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

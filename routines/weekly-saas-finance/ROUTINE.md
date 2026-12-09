# Weekly SaaS Finance

Owner: **saas-finance**. Skill: `weekly-saas-finance`. Cadence: Mondays 10:00 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run weekly-saas-finance on this week's finance mail. Build the collected-revenue memo with renewals in window and the past-due list, and compare with last week's memo when it exists. Do not refund, send dunning, or change invoices.


## Expected result

Weekly memo: collected total with source pointers, renewals in window, past-due list, questions, action log. No refunds. No dunning sent. Invoices unchanged.


## Approval boundary

Do not refund or credit. Do not send dunning. Do not change invoices or tax settings. Do not enroll anyone in collections.


## Missing source

If finance mail is unavailable, say so and stop. If last week's memo is missing, skip the comparison rather than backfilling from memory. Do not invent ARR or guess a collected total from seats.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

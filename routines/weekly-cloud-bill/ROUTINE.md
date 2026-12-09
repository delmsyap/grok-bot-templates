# Weekly Cloud Bill

Owner: **cloud-spend**. Skill: `cloud-bill-note`. Cadence: Tuesdays 09:00 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run cloud-bill-note on this period's invoice. Diff the total and the largest movers against last period's note, and write recommendations with supporting numbers. Do not change the account, budgets, or reservations, and do not pay.


## Expected result

Bill note: period total, movers versus last period, recommendations with supporting numbers, owner questions, and an action log. No account changes. No payment.


## Approval boundary

Do not change cloud accounts or IAM. Do not buy or cancel reservations. Do not change budgets or alerts. Do not pay the invoice.


## Missing source

If this period's invoice is missing, ask for it and stop. If last period's note is unavailable, say so and skip the diff rather than inventing movers. Do not scrape a console the owner did not authorize.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

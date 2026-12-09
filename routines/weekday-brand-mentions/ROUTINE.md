# Weekday Brand Mentions

Owner: **brand-watch**. Skill: `watch-brand`. Cadence: weekdays 08:30 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run watch-brand on mentions since the last digest. Digest brand, product, and executive mentions from approved Slack channels and X, with links and a human-look flag. Do not reply, like, or post.


## Expected result

Mention digest: each item has a source link, quote, where it appeared, whether it maps to product, press, support, or noise, and a human-should-look flag, plus an action log of sources scanned.


## Approval boundary

Do not reply on X or in Slack. Do not like, repost, or follow. Do not send mail to the author of a mention. Do not post a brand statement.


## Missing source

If the term list or approved channels are missing, ask and stop. If X or Slack is unavailable, name the gap and continue with the other. Do not backfill from memory.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

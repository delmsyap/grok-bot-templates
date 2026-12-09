# Weekday Perf Health

Owner: **product-performance**. Skill: `investigate-perf`. Cadence: weekdays 09:00 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run investigate-perf on the named symptom. Open dashboards, traces, and flamegraphs, find the highest-confidence hotspot, and write the report with links. Do not change alerts or production settings, page anyone, or merge a fix.


## Expected result

Write-up: Symptom, Window, Hotspot with screenshot or URL, Facts, Hypotheses, Next check, and an action log of what was actually opened. Alerts and production unchanged.


## Approval boundary

Do not change alerts, feature flags, or production settings. Do not page anyone or merge a fix PR.


## Missing source

If a dashboard, trace, or repo is unavailable, name it and continue with what you opened. Do not invent latency numbers or reuse last week's hotspot as if it were current.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

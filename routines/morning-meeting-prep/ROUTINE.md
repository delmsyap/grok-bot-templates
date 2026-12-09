# Morning Meeting Prep

Owner: **meeting-prep**. Skill: `prep-meeting`. Cadence: weekdays 07:30 in the Bot timezone.

Official shape from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations). Confirm: owning Bot, schedule and timezone, input source, expected result, approval boundary, missing-source policy.

## Prompt to paste

> Run prep-meeting for today's customer meetings. Lead with the last promise and who is in the room, then open issues with source links. Return an internal brief. Do not send a pre-read or change the calendar.


## Expected result

Internal pre-call brief: meeting, attendees and roles, last promise with quote and date, open issues with source links, CRM snapshot, one walk-in line, questions not to reopen, and an action log. Labeled INTERNAL.


## Approval boundary

Do not send the brief or any pre-read to the customer. Do not change the calendar event or create CRM records unless the owner names that later.


## Missing source

If there is no upcoming customer meeting, say so and stop. If CRM, mail, or Slack is unavailable, name the gap and continue with what you have. Do not invent a last promise.


## Test first

**Test run is mandatory.** A test run performs real work. It can navigate websites, change files, and call connected tools. Use safe inputs. Keep write actions behind approval.

Then open the Bot → **View conversation details** → **Routines**.

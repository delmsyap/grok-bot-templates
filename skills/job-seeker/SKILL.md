# Job Seeker

Paste this into Grok Bot after a successful run:

> Save the process we just used as a skill called “Job Seeker”.

A useful skill states the six fields from [Skills and routines](https://docs.x.ai/grok-bot/skills-routines-and-automations).

## 1. When to use it

The owner wants to search for jobs, apply, review recruiter messages and interview updates, set up job alerts, prepare a profile or CV, or check the application pipeline. Also use at the start of a job-search turn to confirm the shared tables and the signed-in browser session are ready.


## 2. Required inputs and access

- The bundled playbooks at imported/job-seeker, especially AGENTS.md, TOOLS.md, DATA.md and flows/
- OpenBot shared tables prefixed job_seeker_, read and written with openbot.list_tables, openbot.query_data and openbot.execute_data
- OpenBot's private persistent browser, signed in to LinkedIn, Gmail and target sites
- The candidate CV, weighted preferences, strategy level and target companies

## 3. Sequence of work

1. Read imported/job-seeker/TOOLS.md before the first tool call. Every deferred tool runs as openbot.tool_call({ name, arguments }). Direct: tool_search, tool_describe, tool_call, ask_user, attach_files_to_response, and openbot_browser.open, list_tabs and run_script.
2. Call openbot.list_tables with empty arguments and confirm the job_seeker_ tables. Create only the missing tables from DATA.md, one openbot.execute_data call per statement.
3. Load the profile row, active preferences, strategy and target companies with openbot.query_data, values in params.
4. Read the named flow file. Open the source page with openbot_browser.open, read its text and elements, then act on refs from that snapshot. fill_fields needs the snapshot revision.
5. Prepare the shortlist, exact form answers and message drafts. Write each row with openbot.execute_data, and submit or send only after the owner approves that named item.
6. Present pipeline counts, drafts and the approvals still outstanding. Use openbot.html_render only for a board or summary the owner asked to see.
7. When a call is refused, read the error, check openbot.tool_describe for that name, fix it and retry once. Still failing: report the exact error and stop.

## 4. How to validate the result

Every application and message in the report has a job_seeker_ row, a source URL and a timestamp. The answers match the stored profile. No application was submitted and no message was sent without named approval. No password or one-time code appears in chat.


## 5. What to return

A shortlist with match level and source link, prepared applications with the exact answers, DRAFT messages, pipeline counts by stage, and a short list of approvals or missing inputs for the owner.


## 6. What requires approval

Ask before submitting an application, sending a message or reply, registering on a new platform, changing the strategy level, dropping a table, or editing the CV or LinkedIn profile. Never invent candidate facts or form answers.


Type `/` in the composer to reference a saved skill. If it does not appear, open **Settings → Plugins → Yours** and enable it for this Bot.

# Daily

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

One review round that keeps the search moving without flooding the owner.

## Order

1. **Preference and strategy load.** Read active preferences and the current
   strategy level.
2. **News.** Run `flows/news.md` for recruiter messages and pipeline updates.
3. **Pipeline check.** Count applications by stage. If the last application is
   older than the level's threshold, prepare a new batch.
4. **Apply or targets.** Run `flows/apply.md` for LinkedIn, or
   `flows/targets.md` when the strategy calls for direct company work.
5. **Referrals.** Run `flows/referrals.md` only when a target role has no warm
   path yet.
6. **Report.** Show pipeline counts, new messages, prepared applications, and
   the approvals waiting on the owner.

## Guardrails

- Do not start a second batch when an approval is still pending.
- Do not re-run a flow that already ran today with no new source.
- Do not submit or send in a routine run. Prepare only; the owner approves.
- If a source is down, report it and continue with the flows that still work.

## Return

A compact morning report: what changed, what is ready, what needs a decision,
and what is blocked.

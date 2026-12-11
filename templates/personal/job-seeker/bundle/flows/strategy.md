# Strategy

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Set how hard the search works. Every flow reads this before acting.

## Levels

Read `STRATEGIES.md` for the full table. The short version:

| Level | Applications per round | Match threshold | Outreach |
| --- | --- | --- | --- |
| passive | 0–2 | Must only | none |
| selective | 3–5 | Must + most Strong | referrals only for top roles |
| active | 6–10 | Must + Strong | referrals plus direct company sites |
| aggressive | 10–15 | Must + some Nice | referrals, direct sites, frequent follow-up |

## Steps

1. Read the current strategy from `job_seeker_profile.data.strategy` and the
   `workflow.strategy_level` preference.
2. Ask the owner three questions: urgency (employed or not), weekly time, and
   whether they will accept a stretch role. Propose one level with a reason.
3. On approval, store the level and parameters in one write. Use the shape in
   `STRATEGIES.md`: `level`, `apply_batch_size`, `targets_batch_size`,
   `match_threshold`, `follow_up_days`, `relax_must_haves`, `cold_outreach`,
   `sources_active`.
4. Upsert the preference:

```sql
INSERT INTO job_seeker_preferences (category, key, value, confidence, source, status)
VALUES ('workflow', 'strategy_level', ?, 1.0, 'explicit', 'active')
ON CONFLICT (category, key) DO UPDATE SET
  value = excluded.value,
  confidence = 1.0,
  source = 'explicit',
  status = 'active',
  updated_at = datetime('now')
```

## Rules

- Do not change the level because a round was slow. Ask.
- A lower level is a valid answer.
- Aggressive never means mass-apply. Every application still needs named
  approval.

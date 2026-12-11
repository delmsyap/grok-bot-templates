# Memory

Calls: use the `openbot.tool_call` envelope from `TOOLS.md`. One SQL
statement per call, values in `params`.

Keep the owner's preferences current without being asked.

## When it runs

After every owner message, and at the start of every flow. This is a background
habit, not a separate command.

## Detect

Scan the message for:

1. **Explicit** — "I will not work in crypto", "reply in Spanish", "salary floor
   is 90k".
2. **Implied** — repeated corrections about tone, role type or location.
3. **Correction** — a value that contradicts a stored preference.

Do not infer a preference from a single neutral sentence. Do not store a guess
as fact.

## Store

```sql
INSERT INTO job_seeker_preferences
  (category, key, value, confidence, source, status)
VALUES (?, ?, ?, ?, ?, 'active')
ON CONFLICT (category, key) DO UPDATE SET
  value = excluded.value,
  confidence = excluded.confidence,
  source = excluded.source,
  status = 'active',
  updated_at = datetime('now')
```

Use `category` values: `job_search`, `communication`, `compensation`, `tooling`,
`workflow`. Use confidence 1.0 for an explicit statement, 0.7 for a clear
inference, 0.5 for a weak guess. Mark a replaced value `superseded`, never
delete it.

## Inject

Before each flow read active preferences and apply them. The database is the
source of truth; this section is only the method.

## Return

Mention a newly saved preference in one short line. Do not announce routine
memory work.

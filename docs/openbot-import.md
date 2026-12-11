# Import a template into OpenBot

`imports/openbot/` holds one ZIP per template in this catalog. Each ZIP turns one
template into one OpenBot agent. `imports/openbot/teams/` holds one ZIP per team,
which imports several agents plus one channel.

The ZIPs are built from `templates/`, `skills/`, `routines/`, and `teams/` by
`npm run openbot-imports`. Do not edit a ZIP by hand.

Each ZIP follows the import contract that OpenBot reads in
`src/main/agent-import-manifest.ts`:

```
openbot-import.json                  manifest, format "openbot-agent-import", version 1
agents/<key>/skills/<slug>/SKILL.md  one skill folder, with YAML frontmatter
agents/<key>/files/INSTRUCTIONS.md   the full PROFILE.md body
```

A team ZIP holds the same files for each member agent, plus a `channels[]` entry in
the manifest.

## What the format can carry, and what it cannot

| Field | In the ZIP | In OpenBot after import |
| --- | --- | --- |
| Name, title | yes | agent name and title |
| Standing rules | yes, as `description`, up to 2000 chars | injected into every prompt as a profile block |
| Skill | yes, full `SKILL.md` | installed in the agent library, assigned, enabled |
| Profile body | yes, as `imported/INSTRUCTIONS.md` | a file in the agent workspace |
| Routine | yes, for 16 templates, `active: false` | paused routine |
| Instructions editor | no field exists | empty until you paste the profile body |
| Avatar image | no image in these ZIPs (the format accepts an `avatar` path) | generated default avatar |
| Plugins and connectors | no | connect them yourself |
| Memories | yes, from `soul`, `sources`, and `memories` | agent memories, marked essential |
| Team member boundaries | yes, in the channel instruction | lead sees each member's never list |
| Teams and channels | yes, as `teams/<id>.zip` | a channel with a lead and members |

### Every `template.yaml` field, and where it lands

All 32 fields of `template.yaml` reach the ZIP. The build fails when a template adds
a field that no carrier covers, so a new field cannot silently stop at the repo.

| `template.yaml` field | Carrier |
| --- | --- |
| `job` | `description`, `PROFILE.md` body |
| `deliverable` | `description`, `PROFILE.md` body |
| `approval_never` | `description` as `Never:`, body as `Never:` list |
| `approval_ask` | `description` as `Ask first:`, body as `Ask first:` list |
| `working_style` | `description` as `How you work:`, body as `## How you work` |
| `handoffs` | `description` as `Hand off:` with name and bot id, body `## Handoffs`, appendix `## Handoff ids` |
| `no_data` | `description` as `If data is missing:`, body `## No-data / stale-data` |
| `soul` | `PROFILE.md` body, and a `Standing identity:` agent memory |
| `sources` | `PROFILE.md` body, and an `Inputs and sources:` agent memory |
| `memories` | one agent memory each, up to 500 characters |
| `bundle` | every file under `source`, copied to `imported/<target>/` in the workspace |
| `why`, `tagline`, `first_task`, `never` | `PROFILE.md` body |
| `skills` | one `SKILL.md` each, plus metadata |
| `routine` | `routines[]` when a routine file exists, plus metadata |
| `id`, `name`, `title`, `category`, `version`, `status`, `featured`, `official_use_case`, `autonomy`, `team_role`, `tags`, `share_safe`, `plugins`, `docs` | metadata block in `INSTRUCTIONS.md`, and `PROFILE.md` body where it renders |
| `example_first_run` | `## Example first run` in `INSTRUCTIONS.md` |

Three of these carriers are read automatically:

1. `description` goes into the prompt on every turn. This is why the rules the agent
   needs before anything else are duplicated there: job, deliverable, never, ask
   first, how it works, handoffs, no-data.
2. `memories` go into the prompt as essential context. By default two per agent: its standing
   identity from `soul`, and where its inputs live from `sources`.
3. `imported/INSTRUCTIONS.md` is a plain file. The agent reads it because the
   description tells it to, not because OpenBot loads it.

The metadata block and the example are not rules. They are context the agent can
read when it needs to know which bot to hand off to, which plugin its profile
expects, or what a good first run looks like.

What the format cannot do is put a file at the workspace root. Imported files always
land under `imported/`, so the Instructions editor stays empty until you paste or
write `AGENTS.md` yourself.

The two gaps that need manual work are the long profile and the missing routines.

## Before you start

- OpenBot desktop or web client, signed in to your server.
- The server that will hold the agent must be online.
- The import adds an agent even when one with the same name exists. It warns, then
  makes a second copy. Rename or delete an old copy first if you do not want that.

## Step 1. Import the ZIP

1. In the sidebar, open the menu for your server name and choose **Open settings**.
   For a local install the server is **This computer**.
2. Open the **Import** tab. The description reads "Move your agents from Grok Bot
   or Hermes Agent to this server."
3. Choose **Choose export file**. Select one file from `imports/openbot/`,
   for example `pr-reviewer.zip`.
4. OpenBot reads the file and shows a preview. Check three numbers:
   `1 agent`, `1 skill`, and the file count. A routine appears only for the 7
   templates that have one.
5. Choose **Import 1 agent**.
6. When the result screen says **Import finished**, choose **Open PR Reviewer**,
   or open the agent later from the sidebar.

The preview is the checkpoint. Nothing changes on the server before you choose
Import.

## Step 2. Check the agent, then add the long profile

After import the agent already has its short contract. Open the agent and check
**Agent settings**. The description holds the job, the deliverable, the never list,
the ask-first list, the working style, the handoffs with bot ids, and the no-data
rule. That text reaches the model on every turn.

Now decide how to add the long profile.

### Option A. Leave it as a file

The agent description ends with "Before the first task, read
imported/INSTRUCTIONS.md in your workspace." The agent reads the file when it
starts work.

- Nothing else to do.
- The file stays the single source for the long rules.
- Works only while the agent keeps the file and follows the pointer.

### Option B. Paste it into Instructions (recommended)

This puts the long rules in every prompt. It costs more context per turn but needs
no file read.

1. Open the agent, then **Agent settings**.
2. Open **Instructions**.
3. Choose **Edit instructions**.
4. Open the agent's **Files** view and open `imported/INSTRUCTIONS.md`. Copy the
   whole body.
5. Paste it into the editor. Save.

The editor writes `AGENTS.md` in the workspace. You can drop the pointer sentence
from the description after this, but leaving it does no harm.

Rules of thumb:

- The file starts with `# <Agent name>` and a "You are ..." line. Keep that.
- Keep the `## Approval boundary` and `## Never` sections. They are the reason the
  agent stays at L1.
- Keep `## Template metadata` and `## Handoff ids`. They name the bot ids the agent
  hands work to, and the plugin its profile expects.
- The `## Sources` section names connectors. It does not connect them. See Step 4.
- The workspace path is shown in **Agent settings**, under **Working directory**,
  if you want to open the file in your editor instead.

Two facts to expect, so you do not think the import failed:

- **Instructions is empty right after import.** That is the format, not a bug.
- **The agent still knows its job.** The description is in the prompt already.

## Step 3. Add the missing routines

Routines in a ZIP all arrive paused. Turn one on only after two report-only runs
look right.

Sixteen templates get their routine from the ZIP. All arrive paused.

| Template | Routine file | When |
| --- | --- | --- |
| `account-health` | `weekly-account-health` | Mondays 08:30 |
| `aeo-watch` | `weekly-aeo-scan` | Mondays 09:00 |
| `brand-watch` | `weekday-brand-mentions` | weekdays 08:30 |
| `chief-of-staff` | `weekday-cos-digest` | weekdays 08:00 |
| `ci-sweeper` | `weekday-ci-sweep` | weekdays 09:00 |
| `cloud-spend` | `weekly-cloud-bill` | Tuesdays 09:00 |
| `competitor-watch` | `weekly-competitor-diff` | Mondays 09:00 |
| `expense-manager` | `weekly-expenses` | Mondays 09:00 |
| `inbox-triage` | `weekday-inbox` | weekdays 08:30 |
| `meeting-prep` | `morning-meeting-prep` | weekdays 07:30 |
| `newsletter-desk` | `weekly-newsletter-draft` | Thursdays 10:00 |
| `paid-media` | `weekday-media-realloc` | weekdays 17:00 |
| `product-performance` | `weekday-perf-health` | weekdays 09:00 |
| `saas-finance` | `weekly-saas-finance` | Mondays 10:00 |
| `sales-outbound` | `nightly-outbound-research` | weeknights 18:00 |
| `vendor-inbox` | `weekly-vendor-inbox` | Mondays 09:30 |

The other 33 templates declare no routine. They run when you ask them to.

A routine file is not just a schedule. All 11 fields reach the routine instruction:

| `routine.yaml` field | Carrier |
| --- | --- |
| `id` | matching key between `template.yaml` and `routines/` |
| `name` | routine name |
| `owner` | decides which agent gets the routine when `id` does not match |
| `cadence` | schedule (`weekdays HH:MM`, `<Day> HH:MM`) |
| `prompt` | first paragraph of the instruction |
| `skill` | `Skill: <id>.` in the instruction |
| `input_source` | `Inputs: ...` |
| `expected_result` | `Expected result: ...` |
| `approval_boundary` | `Approval boundary: ...` |
| `missing_source` | `If a source is missing: ...` |
| `test_first` | `Before you enable it, run it once with Test run...` |
| `routine.timezone_note` (from `template.yaml`) | `Timezone: ...` line in the instruction |

The longest routine instruction is 994 characters, under OpenBot's 100,000 limit.

One more routine file, `weekly-changelog`, is not used. The `changelog` template
does not declare a routine.

To create a routine for any other template:

1. Open the agent, then **Agent settings**.
2. Open **Routines**, then **Create Routine**.
3. **Name**. Use the name from the table, for example `Weekly AEO scan`.
4. **When to run**. Choose **Weekly** and the day, or **Daily** with the weekday
   filter, and the time. The table gives both.
5. **Instruction**. Copy the skill's steps and put one task line first. Example for
   `aeo-watch`:

   ```
   Run watch-aeo on the named topics. Find what changed since the last scan and
   cite each change with a URL. List the pages that need a rewrite this week.
   Do not publish. Do not edit the site. Return the review list.
   ```

   The full steps are in the skill: **Agent settings**, **Skills**, open
   `watch-aeo`.
6. Leave the routine paused at first. Use **Test run** and check the result in the
   chat. Turn on **Active** only after two runs are clean.

### Check the clock

Routines run on the server timezone. Check it before you enable one.

- **Server settings**, **General**, **Timezone**.
- A routine saved without a timezone uses the server timezone.

## Step 4. Connect the plugins

Each template names plugins in `template.yaml`, for example `GitHub` or `Notion`.
The ZIP does not carry them. The agent asks for the connection on the first task
when one is missing.

- Open the connector in OpenBot settings and sign in.
- For an MCP server, add it in the agent settings so the agent can see its tools.
- Send the agent's first task from `PROFILE.md` (`## First task`). If a needed
  plugin is missing, the agent asks you to connect it and stops. That is the
  intended behavior, not a failure.

## Step 5. Check the import

For each imported agent, confirm:

| Check | Where |
| --- | --- |
| Name and title match the template | **Agent settings**, **Name** and **Title** |
| The description holds the job and the never list | **Agent settings**, **Description** |
| Instructions are empty, or hold the pasted profile | **Agent settings**, **Instructions** |
| The skill is assigned and enabled | **Agent settings**, **Skills** |
| `imported/INSTRUCTIONS.md` exists | **Agent settings**, **Files** |
| The routine exists and is paused | **Agent settings**, **Routines** |
| The first task runs and stops at a missing plugin | a new chat with the agent |

Empty Instructions is correct on a fresh import. Nothing to fix. The agent gets its
rules from the description and, when it follows the pointer, from the file.

## Teams and channels

This catalog has 10 teams. Each one ships as its own ZIP in
`imports/openbot/teams/`, and OpenBot imports it as a channel.

| Team ZIP | Lead | Agents |
| --- | --- | --- |
| `teams/eng.zip` | `pr-reviewer` | 3 |
| `teams/loop.zip` | `evidence-packager` | 4 |
| `teams/marketing.zip` | `competitor-watch` | 3 |
| `teams/meta.zip` | `installer` | 4 |
| `teams/ops.zip` | `chief-of-staff` | 3 |
| `teams/personal.zip` | `inbox-triage` | 3 |
| `teams/product.zip` | `product-performance` | 3 |
| `teams/research.zip` | `research-desk` | 3 |
| `teams/sales.zip` | `sales-outbound` | 3 |
| `teams/success.zip` | `account-health` | 3 |

A team ZIP carries three things:

- Every member agent, with its skill and `imported/INSTRUCTIONS.md`, same as a
  single ZIP.
- One `channels[]` entry. The channel name is the team name, the lead is
  `team.lead`, and the members are `team.bots`.
- The channel instruction, built from `group_kickoff`, an L1 line, the lead and
  members with bot ids, `why`, the plugin list, and `max_bots`.

All 9 `team.yaml` fields reach the ZIP, and the build fails on a team field with no
carrier, same as for templates:

| `team.yaml` field | Carrier |
| --- | --- |
| `id` | channel key |
| `name` | channel name |
| `lead` | channel lead, plus `Lead: Name (bot id)` in the instruction |
| `bots` | channel members, plus `Members: ...` in the instruction |
| `group_kickoff` | first paragraph of the channel instruction |
| `why` | channel title (capped at 120 chars) and the full text in the instruction |
| `autonomy` | `Autonomy L1...` line in the instruction |
| `plugins` | `Connect first: ...` in the instruction |
| `max_bots` | `Size: 3 agents of 4` in the instruction |

The channel instruction is capped at 2000 characters. The longest team is 862, so
nothing is cut.

The channel members must be agents inside the same archive. That is why a team is
one ZIP with several agents and not a channel-only file.

### Import one team

1. **Server settings**, **Import**, **Choose export file**.
2. Pick `teams/eng.zip`.
3. The preview shows `3 agents`, `3 skills`, and `1 channel`. Check all three.
4. Import. OpenBot makes the agents, then the channel with the lead set.

### Do not import both

Import either the team ZIP or the member ZIPs, not both. Import does not
deduplicate agents by name, so doing both leaves two copies of each agent and a
channel wired to only one set.

If the agents already exist from single ZIPs, delete those copies first, or skip
the team ZIP and create the channel by hand from the agents you already have.

Channel routines are empty in every team ZIP. Add one in the channel settings when
you want it, and only after the agents have run once.

## Build the ZIPs

One command builds all 49 agent ZIPs and all 10 team ZIPs from the YAML in this
repo. No manual file editing.

### Prerequisites

- Node 18 or newer.
- Dependencies installed. `yaml` is the only one used here.

```bash
npm ci
```

### Build

```bash
npm run openbot-imports
```

That runs `scripts/build-openbot-imports.mjs`. It removes the old `.zip` files in
`imports/openbot/` and `imports/openbot/teams/`, then writes the agent ZIPs, the
team ZIPs, and `README.md`. Nothing outside `imports/openbot/` is touched.

### What it reads, and what it writes

| Reads | Writes into the ZIP |
| --- | --- |
| `templates/<category>/<id>/template.yaml` | `name`, `title`, `description`, routine schedule |
| `templates/<category>/<id>/PROFILE.md` | `agents/<id>/files/INSTRUCTIONS.md`: profile body, metadata block, example first run |
| `skills/<skill-id>/skill.yaml` | `agents/<id>/skills/<skill-id>/SKILL.md` |
| `routines/<routine-id>/routine.yaml` | `routines[]` in the manifest: name, schedule, and an instruction built from `prompt`, `skill`, inputs, expected result, approval boundary, missing source, and test-first |
| `teams/<team-id>/team.yaml` | `teams/<id>.zip`: member agents plus one `channels[]` entry || nothing else | `openbot-import.json` |

The ZIP `SKILL.md` is generated from `skill.yaml`, not copied from the repo's
`skills/<id>/SKILL.md`. The repo file is prose for a Grok Bot user. The generated
file has the YAML frontmatter that OpenBot needs.

### If you changed a template

Edit `template.yaml`, then render, then build:

```bash
npm run render            # rewrites templates/<category>/<id>/PROFILE.md
npm run openbot-imports   # rewrites imports/openbot/*.zip
```

Skipping `npm run render` is the one easy mistake. The ZIP reads `PROFILE.md`, so
the agent would get the old profile body while the manifest shows the new name.

A skill change needs only `npm run openbot-imports`, because the ZIP reads
`skill.yaml` directly.

A team change needs only `npm run openbot-imports` too. The team ZIP reads
`team.yaml` and rebuilds its member agents from the current YAML, so a team always
carries the latest agent profiles.

The manifest `exportedAt` is `null` unless `SOURCE_DATE_EPOCH` is set. A clock value
would make every rebuild differ and would break the byte-for-byte drift check,
because a ZIP is built before the commit that contains it.

### Verify the output

```bash
npm run openbot-imports:verify
```

Optional. Needs `bun` and an OpenBot checkout with `node_modules`. Set
`OPENBOT_REPO` when the checkout is not `~/openbot`.

```bash
OPENBOT_REPO=/path/to/openbot bun scripts/verify-openbot-imports.mjs
```

The script runs every ZIP through OpenBot's own readers: `readArchiveEffect`,
`decodeImportManifest`, `inspectArchive`, `readSkillEffect`. It fails on a bad
manifest, a bad skill frontmatter, an unsafe path, a missing `INSTRUCTIONS.md`, or
a skill whose slug does not match. Every agent must also carry at least one memory
under the 500-character cap. Team ZIPs get three extra checks: every channel member
must be an agent in the same archive, the lead must be a member, and the channel
instruction must carry the member boundaries.

`npm test` also rebuilds every ZIP into a temp folder and compares it byte for byte
with the committed ones. That check needs no bun and no OpenBot checkout, so CI
fails on a stale ZIP with `win-loss.zip is stale. Run npm run openbot-imports`.

### When the build stops with an error

| Error | Cause | Fix |
| --- | --- | --- |
| `missing skills/<id>/skill.yaml` | template names a skill with no folder | add the skill, or remove it from `template.yaml` |
| `missing PROFILE.md` | template has no rendered profile | run `npm run render` |
| `cannot convert cadence to an OpenBot schedule` | routine cadence is not `weekdays HH:MM` or `<Day> HH:MM` | fix `cadence` in `routine.yaml` |
| `id is not an import key` | template `id` has a capital letter or a space | use lowercase letters, digits, hyphen |
| `name is longer than 80` | agent name too long | shorten `name` in `template.yaml` |
| `bots with no template` | `team.yaml` names an agent that has no `template.yaml` | fix the id, or add the template |
| `team.yaml fields the ZIP does not carry` | a team field has no carrier in the build | add it to `TEAM_CARRY` and write it into the channel |
| `template.yaml fields the ZIP does not carry` | a template field has no carrier in the build | add it to `CARRY` and write it into the description or the appendix |
| `routine.yaml fields the ZIP does not carry` | a routine field has no carrier in the build | add it to `ROUTINE_CARRY` and write it into the instruction |
| `template.routine fields the ZIP does not carry` | a key inside the template's `routine` block has no carrier | add it to `TEMPLATE_ROUTINE_CARRIED_KEYS` and write it into the instruction |
| `has no routines/<id>/routine.yaml` | `template.yaml` declares a routine with no source file | add the routine file, or remove the `routine` block |
| `longer than the 2000-character limit` | agent description or team instruction exceeds OpenBot's cap | shorten the template text; the build will not drop it silently |
| `longer than the 1024-character limit` | skill `when_to_use` exceeds OpenBot's skill description cap | shorten `when_to_use` |
| `longer than the 500-character limit` | a generated memory exceeds OpenBot's per-memory cap | shorten `soul` or `sources` |
| `lead ... is not in bots` | team lead is not in its own member list | add the lead to `bots` |
| `more than max_bots` | `bots` is longer than `max_bots` | raise `max_bots`, or drop a member |
| `handoffs point at bots with no template` | a `handoffs[].to` id is not a template | fix the id, or add the template |
| `why is longer than the 120-character channel title limit` | `team.why` becomes the channel title and is too long | shorten `why`; the build will not slice it |

A template that declares a routine with no matching `routine.yaml` stops the build.
Add the routine file, or remove the `routine` block from `template.yaml`.

Never edit a ZIP by hand. Edit the YAML and rebuild.

## Known limits

- An agent description is capped at 2000 characters. The generated descriptions run
  from 1155 to 1666 characters. The build fails if one grows past the cap, so a
  rule is never dropped silently.
- A skill description is capped at 1024 characters. The longest is 180. The build
  fails on overflow for the same reason.
- An agent memory is capped at 500 characters. The longest generated memory is 312.
  The build fails on overflow, so OpenBot never drops one with a warning.
- Channel memories stay empty. The channel instruction already carries the team
  why, lead, members, member boundaries, plugins, and size.
- The long profile is not in the prompt unless you paste it. The description points
  the agent at `imported/INSTRUCTIONS.md`, and that pointer is a nudge, not a
  guarantee.
- No field in the import format carries agent instructions.
- Import does not deduplicate agents by name. A team ZIP and the matching single
  ZIPs both import, which makes duplicates.
- Team ZIPs carry no channel routines and no plugin connections.
- Routines import paused and take the server timezone at import time. Recheck the
  timezone after moving the server or changing the clock.

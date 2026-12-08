# Import a template into OpenBot

`imports/openbot/` holds one ZIP per template in this catalog. Each ZIP turns one
template into one OpenBot agent.

The ZIPs are built from `templates/`, `skills/`, and `routines/` by
`npm run openbot-imports`. Do not edit a ZIP by hand.

Each ZIP follows the import contract that OpenBot reads in
`src/main/agent-import-manifest.ts`:

```
openbot-import.json                  manifest, format "openbot-agent-import", version 1
agents/<key>/skills/<slug>/SKILL.md  one skill folder, with YAML frontmatter
agents/<key>/files/INSTRUCTIONS.md   the full PROFILE.md body
```

## What the format can carry, and what it cannot

| Field | In the ZIP | In OpenBot after import |
| --- | --- | --- |
| Name, title | yes | agent name and title |
| Standing rules | yes, as `description`, up to 2000 chars | injected into every prompt as a profile block |
| Skill | yes, full `SKILL.md` | installed in the agent library, assigned, enabled |
| Profile body | yes, as `imported/INSTRUCTIONS.md` | a file in the agent workspace |
| Routine | yes, for 7 templates, `active: false` | paused routine |
| Instructions editor | no field exists | empty until you paste the profile body |
| Avatar image | no | generated default avatar |
| Plugins and connectors | no | connect them yourself |
| Teams and channels | no | not built |

The agent already follows its rules after import. OpenBot puts the description into
the prompt (evidence: `src/backend/agent/developer-instructions.ts` builds a
profile block from `id`, `name`, `title`, `description`). The description carries
the job, the L1 boundary, the never list, the ask-first list, a pointer to
`imported/INSTRUCTIONS.md`, and the no-data rule.

What the description cannot do is carry the long profile. The Instructions editor
reads `AGENTS.md` or `CLAUDE.md` in the workspace, and no file exists until you
create one.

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
**Agent settings**. The description holds the job, the L1 boundary, the never list,
and the ask-first list. That text reaches the model on every turn.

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
- The `## Sources` section names connectors. It does not connect them. See Step 4.
- The workspace path is shown in **Agent settings**, under **Working directory**,
  if you want to open the file in your editor instead.

Two facts to expect, so you do not think the import failed:

- **Instructions is empty right after import.** That is the format, not a bug.
- **The agent still knows its job.** The description is in the prompt already.

## Step 3. Add the missing routines

Routines in a ZIP all arrive paused. Turn one on only after two report-only runs
look right.

Seven templates get their routine from the ZIP. The ZIP routine files live in
`routines/`: `sales-outbound`, `ci-sweeper`, `chief-of-staff`, `inbox-triage`,
`account-health`, `competitor-watch`, `expense-manager`. All arrive paused.

One more routine file, `weekly-changelog`, is not used. The `changelog` template
does not declare a routine.

Nine templates name a routine in `template.yaml` but have no matching
`routines/<id>/routine.yaml`. Their ZIP carries no routine. Build each one by
hand:

| Template | Routine | When | Skill |
| --- | --- | --- | --- |
| `saas-finance` | Weekly SaaS finance | Mondays 10:00 | `weekly-saas-finance` |
| `aeo-watch` | Weekly AEO scan | Mondays 09:00 | `watch-aeo` |
| `brand-watch` | Weekday brand mentions | weekdays 08:30 | `watch-brand` |
| `newsletter-desk` | Weekly newsletter draft | Thursdays 10:00 | `draft-newsletter` |
| `paid-media` | Weekday media realloc | weekdays 17:00 | `recommend-media-realloc` |
| `cloud-spend` | Weekly cloud bill | Tuesdays 09:00 | `cloud-bill-note` |
| `vendor-inbox` | Weekly vendor inbox | Mondays 09:30 | `vendor-renewals` |
| `product-performance` | Weekday perf health | weekdays 09:00 | `investigate-perf` |
| `meeting-prep` | Morning meeting prep | weekdays 07:30 | `prep-meeting` |

Two templates disagree with their own routine file. `template.yaml` says weekdays
for `competitor-watch` and `expense-manager`. Both routine files say Mondays
09:00. The ZIP follows the routine file. Check the time on the routine card after
import.

To create one:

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

This catalog has teams. The ZIPs do not include them. To get a team in OpenBot,
create a channel by hand and add the imported agents as members. Channel creation
is in the sidebar, next to agents.

## Build the ZIPs

One command builds all 49 ZIPs from the YAML in this repo. No manual file editing.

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
`imports/openbot/`, then writes 49 new ones plus `README.md`. Nothing outside
`imports/openbot/` is touched.

### What it reads, and what it writes

| Reads | Writes into the ZIP |
| --- | --- |
| `templates/<category>/<id>/template.yaml` | `name`, `title`, `description`, routine schedule |
| `templates/<category>/<id>/PROFILE.md` | `agents/<id>/files/INSTRUCTIONS.md` |
| `skills/<skill-id>/skill.yaml` | `agents/<id>/skills/<skill-id>/SKILL.md` |
| `routines/<routine-id>/routine.yaml` | `routines[]` in the manifest |
| nothing else | `openbot-import.json` |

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
a skill whose slug does not match.

### When the build stops with an error

| Error | Cause | Fix |
| --- | --- | --- |
| `missing skills/<id>/skill.yaml` | template names a skill with no folder | add the skill, or remove it from `template.yaml` |
| `missing PROFILE.md` | template has no rendered profile | run `npm run render` |
| `cannot convert cadence to an OpenBot schedule` | routine cadence is not `weekdays HH:MM` or `<Day> HH:MM` | fix `cadence` in `routine.yaml` |
| `id is not an import key` | template `id` has a capital letter or a space | use lowercase letters, digits, hyphen |
| `name is longer than 80` | agent name too long | shorten `name` in `template.yaml` |

A template that declares a routine with no matching `routine.yaml` does not stop
the build. The script skips that routine, counts it, and lists it in the generated
`README.md`. The current count is 9.

Never edit a ZIP by hand. Edit the YAML and rebuild.

## Known limits

- An agent description is capped at 2000 characters. The generated descriptions run
  from 615 to 921 characters, so no rule is cut today. A future template with a long
  job or long lists could lose the no-data line, which is dropped first.
- The long profile is not in the prompt unless you paste it. The description points
  the agent at `imported/INSTRUCTIONS.md`, and that pointer is a nudge, not a
  guarantee.
- No field in the import format carries agent instructions.
- Import does not deduplicate agents by name.
- Routines import paused, with no timezone, so the server clock decides.

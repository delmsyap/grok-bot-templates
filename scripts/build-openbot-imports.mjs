#!/usr/bin/env node
// Build OpenBot agent-import ZIPs from this catalog.
//
// Each template becomes one ZIP in imports/openbot/. The ZIP matches the
// contract that OpenBot reads in src/main/agent-import-manifest.ts:
//   openbot-import.json                 manifest, format "openbot-agent-import"
//   agents/<key>/skills/<slug>/SKILL.md skills, with YAML frontmatter
//   agents/<key>/files/INSTRUCTIONS.md  full profile, imported/INSTRUCTIONS.md
//
// Run: npm run openbot-imports

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { parse as parseYaml } from "yaml";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = process.env.OPENBOT_OUT
  ? path.resolve(process.env.OPENBOT_OUT)
  : path.join(ROOT, "imports", "openbot");
const MANIFEST_NAME = "openbot-import.json";
const EXPORT_FORMAT = "openbot-agent-import";
const EXPORT_APP = "grok-bot-templates";
const SKILL_DESCRIPTION_MAX = 1024;
const AGENT_DESCRIPTION_MAX = 2000;
const AGENT_NAME_MAX = 80;
const AGENT_TITLE_MAX = 120;
const AGENT_MEMORY_TEXT_MAX = 500;
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const AUTONOMY_BOUNDARY = {
  L0: "Autonomy L0. Observe and report. Do not produce sendable drafts.",
  L1: "Autonomy L1. Draft only. Ask before any send, post, payment, merge, publish, or production change.",
  L2: "Autonomy L2. You may take a named write only after the owner approves it in this chat. Ask before any other send, post, payment, merge, publish, or production change.",
  L3: "Autonomy L3. A routine may run this job unattended. Writes still follow the never list unless the owner names an exception in the routine.",
};

function readYaml(file) {
  return parseYaml(fs.readFileSync(file, "utf8"));
}

function walkYaml(dir, fileName) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkYaml(full, fileName));
    else if (entry.name === fileName) out.push(full);
  }
  return out;
}

function flatten(text) {
  return String(text ?? "")
    .replace(/\s+/gu, " ")
    .trim();
}

function fit(parts, limit, label) {
  const kept = [];
  let length = 0;
  for (const part of parts) {
    const text = part.trim();
    if (!text) continue;
    const cost = length === 0 ? text.length : text.length + 2;
    if (length + cost > limit) {
      // With a label, overflow is a build failure. Dropping a rule silently is
      // how a template field stops reaching the agent without anyone noticing.
      if (label) throw new Error(`${label}: the carried text is longer than the ${limit}-character limit`);
      break;
    }
    kept.push(text);
    length += cost;
  }
  if (kept.length) return kept.join("\n\n");
  if (label) throw new Error(`${label}: the first carried part is longer than the ${limit}-character limit`);
  return parts[0].trim().slice(0, limit).replace(/\s+\S*$/u, "");
}

function yamlString(value) {
  return JSON.stringify(String(value));
}

function stripFrontmatter(text) {
  return text.replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/u, "").trim();
}

function skillMarkdown(skill, id) {
  const description = flatten(skill.when_to_use);
  if (description.length > SKILL_DESCRIPTION_MAX)
    throw new Error(`${id}: when_to_use is longer than the ${SKILL_DESCRIPTION_MAX}-character skill description limit`);
  const list = (values, marker) =>
    values.map((value) => `${marker}${flatten(value)}`).join("\n");
  const steps = (skill.sequence ?? []).map((step, index) => `${index + 1}. ${flatten(step)}`).join("\n");
  return [
    "---",
    `name: ${yamlString(skill.name)}`,
    `description: ${yamlString(description)}`,
    "---",
    "",
    `# ${flatten(skill.name)}`,
    "",
    "## When to use",
    "",
    flatten(skill.when_to_use),
    "",
    "## Inputs",
    "",
    list(skill.inputs ?? [], "- "),
    "",
    "## Steps",
    "",
    steps,
    "",
    "## Check",
    "",
    flatten(skill.validate),
    "",
    "## Return",
    "",
    flatten(skill.returns),
    "",
    "## Approval",
    "",
    flatten(skill.approval),
    "",
    `<!-- Ported from ${EXPORT_APP}/skills/${id}. Editorial source: skills/${id}/skill.yaml. -->`,
    "",
  ].join("\n");
}

function routineSchedule(cadence, id) {
  const match = /^(weekdays?|weeknights?|(?:sun|mon|tues|wednes|thurs|fri|satur)day)s?\s+(\d{1,2}):(\d{2})/iu.exec(
    flatten(cadence),
  );
  if (!match) throw new Error(`${id}: cannot convert cadence to an OpenBot schedule: ${cadence}`);
  const time = `${match[2].padStart(2, "0")}:${match[3]}`;
  const day = match[1].toLowerCase();
  if (day.startsWith("week")) return { kind: "weekdays", time };
  const weekday = WEEKDAYS.indexOf(day.replace(/s$/u, ""));
  if (weekday < 0) throw new Error(`${id}: unknown weekday in cadence: ${cadence}`);
  return { kind: "weekly", weekday, time };
}

const ROUTINE_CARRY = {
  entry: ["id", "name", "owner", "cadence"],
  instruction: [
    "prompt",
    "skill",
    "input_source",
    "expected_result",
    "approval_boundary",
    "missing_source",
    "test_first",
  ],
};
const ROUTINE_CARRIED_KEYS = new Set(Object.values(ROUTINE_CARRY).flat());
// template.yaml holds a routine block too. Guard its nested keys the same way,
// so a new key there cannot stop at the repo without a carrier.
const TEMPLATE_ROUTINE_CARRIED_KEYS = ["id", "cadence", "skill", "timezone_note"];

function routineEntry(routine, id, timezoneNote) {
  const unknown = Object.keys(routine).filter((key) => !ROUTINE_CARRIED_KEYS.has(key));
  if (unknown.length) throw new Error(`${id}: routine.yaml fields the ZIP does not carry: ${unknown.join(", ")}`);
  const instruction = [
    flatten(routine.prompt),
    routine.skill ? `Skill: ${flatten(routine.skill)}.` : "",
    routine.input_source ? `Inputs: ${flatten(routine.input_source)}` : "",
    routine.expected_result ? `Expected result: ${flatten(routine.expected_result)}` : "",
    routine.approval_boundary ? `Approval boundary: ${flatten(routine.approval_boundary)}` : "",
    routine.missing_source ? `If a source is missing: ${flatten(routine.missing_source)}` : "",
    routine.test_first ? "Before you enable it, run it once with Test run and read the output." : "",
    timezoneNote ? `Timezone: ${flatten(timezoneNote)}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  return {
    name: flatten(routine.name),
    instruction,
    active: false,
    timezone: null,
    schedule: routineSchedule(routine.cadence, id),
  };
}

function agentMemories(template) {
  const memories = [];
  const soul = flatten(template.soul);
  if (soul) memories.push(`Standing identity: ${soul}`);
  const sources = (template.sources ?? []).map(flatten).filter(Boolean);
  if (sources.length) memories.push(`Inputs and sources: ${sources.join("; ")}`);
  for (const text of (template.memories ?? []).map(flatten).filter(Boolean)) memories.push(text);
  for (const text of memories) {
    if (text.length > AGENT_MEMORY_TEXT_MAX)
      throw new Error(`${template.id}: memory text is longer than the ${AGENT_MEMORY_TEXT_MAX}-character limit`);
  }
  return memories;
}

function agentDescription(template, nameOf) {
  const parts = [
    flatten(template.job),
    AUTONOMY_BOUNDARY[template.autonomy] ?? AUTONOMY_BOUNDARY.L1,
  ];
  if (template.deliverable) parts.push(`Deliverable: ${flatten(template.deliverable)}`);
  const never = (template.approval_never ?? []).map(flatten);
  if (never.length) parts.push(`Never: ${never.join("; ")}.`);
  const ask = (template.approval_ask ?? []).map(flatten);
  if (ask.length) parts.push(`Ask first: ${ask.join("; ")}.`);
  const style = (template.working_style ?? []).map(flatten);
  if (style.length) parts.push(`How you work: ${style.join("; ")}.`);
  const handoffs = (template.handoffs ?? []).map(
    (handoff) => `${nameOf(handoff.to)} (bot ${flatten(handoff.to)}) when ${flatten(handoff.when)}`,
  );
  if (handoffs.length) parts.push(`Hand off: ${handoffs.join("; ")}.`);
  parts.push("Before the first task, read imported/INSTRUCTIONS.md in your workspace. It holds the full profile.");
  if (template.no_data) parts.push(`If data is missing: ${flatten(template.no_data)}`);
  return fit(parts, AGENT_DESCRIPTION_MAX, template.id);
}

// Every key a template.yaml can hold, and where the ZIP carries it. The build
// fails when a template adds a key that is not in this table, so a new field
// cannot silently stop at the repo.
const CARRY = {
  description: [
    "job",
    "deliverable",
    "approval_never",
    "approval_ask",
    "working_style",
    "handoffs",
    "no_data",
    "autonomy",
  ],
  profile: [
    "id",
    "name",
    "job",
    "soul",
    "tagline",
    "why",
    "sources",
    "memories",
    "bundle",
    "working_style",
    "deliverable",
    "approval_never",
    "approval_ask",
    "first_task",
    "never",
    "handoffs",
    "skills",
    "routine",
    "no_data",
    "category",
    "version",
  ],
  appendix: [
    "id",
    "name",
    "title",
    "category",
    "version",
    "status",
    "featured",
    "official_use_case",
    "autonomy",
    "team_role",
    "tags",
    "share_safe",
    "plugins",
    "skills",
    "routine",
    "docs",
    "handoffs",
    "memories",
    "bundle",
  ],
  example: ["example_first_run"],
};
const CARRIED_KEYS = new Set(Object.values(CARRY).flat());

function yesNo(value) {
  return value ? "yes" : "no";
}

function routineLine(routine) {
  if (!routine) return "none";
  return `\`${routine.id}\` (${routine.skill}) — ${flatten(routine.cadence)}`;
}

function metadataAppendix(template, nameOf) {
  const skills = (template.skills ?? []).map((id) => `\`${id}\``).join(", ") || "none";
  const rows = [
    ["Bot id", `\`${template.id}\``],
    ["Name", template.name],
    ["Title", flatten(template.title)],
    ["Category", template.category],
    ["Version", template.version],
    ["Status", template.status],
    ["Autonomy", template.autonomy],
    ["Team role", template.team_role],
    ["Tags", (template.tags ?? []).join(", ")],
    ["Featured", yesNo(template.featured)],
    ["Official use case", yesNo(template.official_use_case)],
    ["Share safe", yesNo(template.share_safe)],
    ["Plugins", (template.plugins ?? []).join(", ") || "none"],
    ["Skills", skills],
    ["Routine", routineLine(template.routine)],
    ["Docs", (template.docs ?? []).join("\n  ") || "none"],
  ];
  if (template.bundle) rows.push(["Bundle", `\`${template.bundle.target}\``]);
  if ((template.memories ?? []).length) rows.push(["Memories", String(template.memories.length)]);
  const handoffs = (template.handoffs ?? []).length
    ? (template.handoffs ?? [])
        .map((handoff) => `- **${nameOf(handoff.to)}** (\`${flatten(handoff.to)}\`) when: ${flatten(handoff.when)}`)
        .join("\n")
    : "- Stay on this job. Do not spawn extra Bots unless the owner asks.";
  return [
    "",
    "## Template metadata",
    "",
    ...rows.map(([label, value]) => `- ${label}: ${value}`),
    "",
    "## Handoff ids",
    "",
    handoffs,
    "",
  ].join("\n");
}

function exampleAppendix(template) {
  const example = String(template.example_first_run ?? "").trim();
  if (!example) return "";
  return ["", "## Example first run", "", example, ""].join("\n");
}

// --- ZIP writer: standard deflate entries, fixed 1980 timestamp, no extra fields.

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let index = 0; index < 256; index += 1) {
    let value = index;
    for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    table[index] = value >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let value = 0xffffffff;
  for (const byte of bytes) value = CRC_TABLE[(value ^ byte) & 0xff] ^ (value >>> 8);
  return (value ^ 0xffffffff) >>> 0;
}

function zipFiles(files) {
  const local = [];
  const central = [];
  let offset = 0;
  const dosTime = 0;
  const dosDate = 33;
  for (const [name, bytes] of [...files].sort(([left], [right]) => (left < right ? -1 : 1))) {
    const nameBytes = Buffer.from(name, "utf8");
    const deflated = zlib.deflateRawSync(bytes, { level: 9 });
    const stored = deflated.length >= bytes.length;
    const body = stored ? bytes : deflated;
    const crc = crc32(bytes);
    const header = Buffer.alloc(30);
    header.writeUInt32LE(0x04034b50, 0);
    header.writeUInt16LE(20, 4);
    header.writeUInt16LE(0x0800, 6);
    header.writeUInt16LE(stored ? 0 : 8, 8);
    header.writeUInt16LE(dosTime, 10);
    header.writeUInt16LE(dosDate, 12);
    header.writeUInt32LE(crc, 14);
    header.writeUInt32LE(body.length, 18);
    header.writeUInt32LE(bytes.length, 22);
    header.writeUInt16LE(nameBytes.length, 26);
    header.writeUInt16LE(0, 28);
    local.push(header, nameBytes, body);

    const directory = Buffer.alloc(46);
    directory.writeUInt32LE(0x02014b50, 0);
    directory.writeUInt16LE(20, 4);
    directory.writeUInt16LE(20, 6);
    directory.writeUInt16LE(0x0800, 8);
    directory.writeUInt16LE(stored ? 0 : 8, 10);
    directory.writeUInt16LE(dosTime, 12);
    directory.writeUInt16LE(dosDate, 14);
    directory.writeUInt32LE(crc, 16);
    directory.writeUInt32LE(body.length, 20);
    directory.writeUInt32LE(bytes.length, 24);
    directory.writeUInt16LE(nameBytes.length, 28);
    directory.writeUInt16LE(0, 30);
    directory.writeUInt16LE(0, 32);
    directory.writeUInt16LE(0, 34);
    directory.writeUInt16LE(0, 36);
    directory.writeUInt32LE(0, 38);
    directory.writeUInt32LE(offset, 42);
    central.push(directory, nameBytes);
    offset += header.length + nameBytes.length + body.length;
  }
  const centralBytes = Buffer.concat(central);
  const end = Buffer.alloc(22);
  const count = files.size;
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(count, 8);
  end.writeUInt16LE(count, 10);
  end.writeUInt32LE(centralBytes.length, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);
  return Buffer.concat([...local, centralBytes, end]);
}

// --- Build

// exportedAt is null unless the caller sets SOURCE_DATE_EPOCH. A clock value here
// would make every rebuild differ and would break the byte-for-byte drift test,
// because the committed ZIPs are built before the commit that contains them.
const exportedAt = process.env.SOURCE_DATE_EPOCH
  ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000).toISOString()
  : null;

const templateFiles = walkYaml(path.join(ROOT, "templates"), "template.yaml").sort();
const built = [];
const templatesById = new Map();
for (const file of templateFiles) {
  const template = readYaml(file);
  const unknown = Object.keys(template).filter((key) => !CARRIED_KEYS.has(key));
  if (unknown.length) throw new Error(`${template.id}: template.yaml fields the ZIP does not carry: ${unknown.join(", ")}`);
  if (template.routine) {
    const routineUnknown = Object.keys(template.routine).filter(
      (key) => !TEMPLATE_ROUTINE_CARRIED_KEYS.includes(key),
    );
    if (routineUnknown.length)
      throw new Error(`${template.id}: template.routine fields the ZIP does not carry: ${routineUnknown.join(", ")}`);
  }
  templatesById.set(template.id, template);
}
const nameOf = (id) => templatesById.get(id)?.name ?? id;
for (const template of templatesById.values()) {
  const missing = (template.handoffs ?? []).map((handoff) => handoff.to).filter((id) => !templatesById.has(id));
  if (missing.length) throw new Error(`${template.id}: handoffs point at bots with no template: ${missing.join(", ")}`);
}

const routineSources = new Map();
for (const file of walkYaml(path.join(ROOT, "routines"), "routine.yaml")) {
  const routine = readYaml(file);
  routineSources.set(path.basename(path.dirname(file)), routine);
}
const routineForAgent = (template) => {
  const declared = template.routine.id;
  if (routineSources.has(declared)) return { id: declared, routine: routineSources.get(declared) };
  for (const [id, routine] of routineSources) {
    if (routine.owner === template.id) return { id, routine };
  }
  return null;
};

function walkFiles(root) {
  const out = [];
  const skip = new Set([".git", "node_modules", ".browser-profile"]);
  const walk = (relative) => {
    const current = path.join(root, relative);
    for (const entry of fs.readdirSync(current, { withFileTypes: true }).sort((left, right) => (left.name < right.name ? -1 : 1))) {
      if (skip.has(entry.name) || entry.name === ".env" || entry.name.startsWith(".env.")) continue;
      const next = path.join(relative, entry.name);
      if (entry.isDirectory()) walk(next);
      else if (entry.isFile()) out.push(next);
    }
  };
  walk("");
  return out;
}

function agentParts(template, dir) {
  const id = template.id;
  if (!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/u.test(id)) throw new Error(`${dir}: id is not an import key: ${id}`);
  if (template.name.length > AGENT_NAME_MAX) throw new Error(`${id}: name is longer than ${AGENT_NAME_MAX}`);
  if ((template.title ?? "").length > AGENT_TITLE_MAX) throw new Error(`${id}: title is longer than ${AGENT_TITLE_MAX}`);

  const files = new Map();
  const skills = [];
  for (const skillId of template.skills ?? []) {
    const skillFile = path.join(ROOT, "skills", skillId, "skill.yaml");
    if (!fs.existsSync(skillFile)) throw new Error(`${id}: missing skills/${skillId}/skill.yaml`);
    const skill = readYaml(skillFile);
    const folder = `agents/${id}/skills/${skillId}`;
    files.set(`${folder}/SKILL.md`, Buffer.from(skillMarkdown(skill, skillId), "utf8"));
    skills.push(folder);
  }

  if (template.bundle) {
    const sourceDir = path.resolve(dir, template.bundle.source);
    if (!fs.existsSync(sourceDir) || !fs.statSync(sourceDir).isDirectory())
      throw new Error(`${id}: bundle source is not a directory: ${template.bundle.source}`);
    const bundleFiles = walkFiles(sourceDir);
    if (!bundleFiles.length) throw new Error(`${id}: bundle source is empty: ${template.bundle.source}`);
    for (const relative of bundleFiles) {
      const entry = `agents/${id}/files/${template.bundle.target}/${relative.split(path.sep).join("/")}`;
      files.set(entry, fs.readFileSync(path.join(sourceDir, relative)));
    }
  }

  const profileFile = path.join(dir, "PROFILE.md");
  if (!fs.existsSync(profileFile)) throw new Error(`${id}: missing PROFILE.md`);
  const profile = stripFrontmatter(fs.readFileSync(profileFile, "utf8"));
  if (!profile) throw new Error(`${id}: PROFILE.md has no body`);
  const instructions = `${profile}\n${metadataAppendix(template, nameOf)}${exampleAppendix(template)}`;
  files.set(`agents/${id}/files/INSTRUCTIONS.md`, Buffer.from(instructions, "utf8"));

  const routines = [];
  if (template.routine) {
    const source = routineForAgent(template);
    if (!source)
      throw new Error(
        `${id}: routine ${template.routine.id} has no routines/${template.routine.id}/routine.yaml and no routine.yaml owns this bot`,
      );
    routines.push(routineEntry(source.routine, source.id, template.routine.timezone_note));
  }

  return {
    files,
    meta: {
      id,
      name: template.name,
      category: path.basename(path.dirname(dir)),
      skills: (template.skills ?? []).length,
      routine: routines[0]?.schedule ?? null,
      routineDeclared: Boolean(template.routine),
    },
    manifestAgent: {
      key: id,
      name: template.name,
      title: template.title ?? "",
      description: agentDescription(template, nameOf),
      avatar: null,
      skills,
      files: `agents/${id}/files`,
      routines,
      memories: agentMemories(template),
    },
  };
}

function withManifest(files, { agents, channels }) {
  const out = new Map(files);
  const manifest = { format: EXPORT_FORMAT, version: 1, source: { app: EXPORT_APP, exportedAt }, agents, channels };
  out.set(MANIFEST_NAME, Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`, "utf8"));
  return out;
}

fs.mkdirSync(OUT, { recursive: true });
for (const file of fs.readdirSync(OUT)) {
  if (file.endsWith(".zip")) fs.rmSync(path.join(OUT, file));
}

const packaged = new Map();
for (const file of templateFiles) {
  const template = readYaml(file);
  const parts = agentParts(template, path.dirname(file));
  packaged.set(template.id, parts);
  const zip = zipFiles(withManifest(parts.files, { agents: [parts.manifestAgent], channels: [] }));
  fs.writeFileSync(path.join(OUT, `${template.id}.zip`), zip);
  built.push({ ...parts.meta, bytes: zip.length });
}

const TEAMS_OUT = path.join(OUT, "teams");
fs.mkdirSync(TEAMS_OUT, { recursive: true });
for (const file of fs.readdirSync(TEAMS_OUT)) {
  if (file.endsWith(".zip")) fs.rmSync(path.join(TEAMS_OUT, file));
}

const teamsBuilt = [];

// Same guard as template.yaml: every team.yaml key has a named carrier, so a new
// key cannot silently stop at the repo.
const TEAM_CARRY = {
  channel: ["id", "name", "lead", "bots", "autonomy"],
  title: ["why"],
  instructions: ["group_kickoff", "why", "plugins", "max_bots", "autonomy"],
};
const TEAM_CARRIED_KEYS = new Set(Object.values(TEAM_CARRY).flat());

for (const file of walkYaml(path.join(ROOT, "teams"), "team.yaml").sort()) {
  const team = readYaml(file);
  const memberIds = team.bots ?? [];
  const unknown = Object.keys(team).filter((key) => !TEAM_CARRIED_KEYS.has(key));
  if (unknown.length) throw new Error(`${team.id}: team.yaml fields the ZIP does not carry: ${unknown.join(", ")}`);
  const missing = memberIds.filter((id) => !packaged.has(id));
  if (missing.length) throw new Error(`${team.id}: bots with no template: ${missing.join(", ")}`);
  if (!team.lead) throw new Error(`${team.id}: no lead`);
  if (!memberIds.includes(team.lead)) throw new Error(`${team.id}: lead ${team.lead} is not in bots`);
  if (memberIds.length > (team.max_bots ?? memberIds.length))
    throw new Error(`${team.id}: ${memberIds.length} bots is more than max_bots ${team.max_bots}`);

  const members = memberIds.map((id) => packaged.get(id));
  const files = new Map();
  for (const parts of members) for (const [name, bytes] of parts.files) files.set(name, bytes);

  const plugins = (team.plugins ?? []).map(flatten);
  const memberLine = memberIds.map((id) => `${nameOf(id)} (bot ${id})`).join("; ");
  const boundaries = memberIds
    .map((id) => {
      const member = templatesById.get(id);
      const never = (member?.approval_never ?? []).map(flatten);
      return never.length ? `${member.name} (bot ${id}) never ${never.join(", ")}` : "";
    })
    .filter(Boolean)
    .join("; ");
  const channelTitle = flatten(team.why);
  if (channelTitle.length > AGENT_TITLE_MAX)
    throw new Error(`${team.id}: why is longer than the ${AGENT_TITLE_MAX}-character channel title limit`);
  const channel = {
    key: team.id,
    name: team.name,
    title: channelTitle,
    instructions: fit(
      [
        flatten(team.group_kickoff),
        `Autonomy ${team.autonomy ?? "L1"}. Draft only. The lead reports; members do not send, post, pay, merge, or publish.`,
        `Lead: ${nameOf(team.lead)} (bot ${team.lead}). Members: ${memberLine}.`,
        boundaries ? `Member boundaries: ${boundaries}. Read a member's description before delegating.` : "",
        `Why this team: ${flatten(team.why)}`,
        plugins.length ? `Connect first: ${plugins.join(", ")}. The ZIP carries no plugin connections.` : "",
        `Size: ${memberIds.length} agents of ${team.max_bots ?? memberIds.length}. Do not add a bot beyond the cap without asking.`,
      ],
      AGENT_DESCRIPTION_MAX,
      team.id,
    ),
    members: memberIds,
    lead: team.lead,
    routines: [],
    memories: [],
  };

  const zip = zipFiles(withManifest(files, { agents: members.map((parts) => parts.manifestAgent), channels: [channel] }));
  fs.writeFileSync(path.join(TEAMS_OUT, `${team.id}.zip`), zip);
  teamsBuilt.push({
    id: team.id,
    name: team.name,
    lead: team.lead,
    members: memberIds.length,
    plugins: plugins.length,
    bytes: zip.length,
  });
}

const routineLabel = (entry) => {
  if (entry.routine?.kind === "weekdays") return `weekdays ${entry.routine.time}`;
  if (entry.routine?.kind === "weekly") return `${WEEKDAYS[entry.routine.weekday]} ${entry.routine.time}`;
  return entry.routineDeclared ? "manual" : "none";
};
const rows = built.map(
  (entry) =>
    `| \`${entry.id}.zip\` | ${entry.name} | ${entry.category} | ${entry.skills} | ${routineLabel(
      entry,
    )} | ${Math.round(entry.bytes / 1024)} KB |`,
);
const readme = `# OpenBot import ZIPs

Generated by \`npm run openbot-imports\` from \`templates/\`, \`skills/\`, and \`routines/\`.
Do not edit these files by hand. Edit the YAML source and rebuild.

Each ZIP follows the contract in OpenBot's \`src/main/agent-import-manifest.ts\`.
Full guide, with the desktop steps: \`docs/openbot-import.md\`.

## Import one

1. In OpenBot open **server settings**, then the **Import** tab.
2. Choose **Choose export file** and pick one \`<id>.zip\` from this folder.
3. Review the preview, then import.

## The agent works at once

The agent description carries the job, the L1 boundary, the deliverable, the never
list, the ask-first list, the working style, and the handoffs. OpenBot puts the
description into every prompt, so the agent follows those rules right after import.

The rest of \`template.yaml\` is at \`imported/INSTRUCTIONS.md\` in the agent
workspace: the full profile, a metadata block (id, title, category, version, status,
autonomy, team role, tags, plugins, skills, routine, docs), handoffs with names and
bot ids, and the example first run. The description tells the agent to read it.

To put the long profile in every prompt instead, paste its body into **Agent
settings → Instructions**. That editor writes \`AGENTS.md\`, which is empty on a
fresh import.

## Routines arrive disabled

Every routine imports with \`active: false\`. Turn one on only after two report-only
runs look right. Check the agent timezone first.

## Skill names

\`SKILL.md\` carries the display name (\`Review PR Risk\`). OpenBot derives the slug
(\`review-pr-risk\`) and installs the skill into the agent library.

## Teams

One ZIP per team is in \`teams/\`. A team ZIP carries every member agent plus one
OpenBot channel with a lead, so it imports in one step.

| ZIP | Team | Lead | Agents | Size |
| --- | --- | --- | --- | --- |
${teamsBuilt
  .map(
    (team) =>
      `| \`teams/${team.id}.zip\` | ${team.name} | \`${team.lead}\` | ${team.members} | ${Math.round(
        team.bytes / 1024,
      )} KB |`,
  )
  .join("\n")}

Import either the team ZIP or the member ZIPs, not both. Import does not
deduplicate agents by name, so doing both makes two copies of each agent.

## Catalog

| ZIP | Agent | Category | Skills | Routine | Size |
| --- | --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
fs.writeFileSync(path.join(OUT, "README.md"), readme);

console.log(`built ${built.length} agent ZIPs in imports/openbot/`);
console.log(`built ${teamsBuilt.length} team ZIPs in imports/openbot/teams/`);

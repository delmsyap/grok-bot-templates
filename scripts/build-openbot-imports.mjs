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
const OUT = path.join(ROOT, "imports", "openbot");
const MANIFEST_NAME = "openbot-import.json";
const EXPORT_FORMAT = "openbot-agent-import";
const EXPORT_APP = "grok-bot-templates";
const SKILL_DESCRIPTION_MAX = 1024;
const AGENT_DESCRIPTION_MAX = 2000;
const AGENT_NAME_MAX = 80;
const AGENT_TITLE_MAX = 120;
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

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

function fit(parts, limit) {
  const kept = [];
  let length = 0;
  for (const part of parts) {
    const text = part.trim();
    if (!text) continue;
    const cost = length === 0 ? text.length : text.length + 2;
    if (length + cost > limit) break;
    kept.push(text);
    length += cost;
  }
  if (kept.length) return kept.join("\n\n");
  return parts[0].trim().slice(0, limit).replace(/\s+\S*$/u, "");
}

function yamlString(value) {
  return JSON.stringify(String(value));
}

function stripFrontmatter(text) {
  return text.replace(/^---\s*\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/u, "").trim();
}

function skillMarkdown(skill, id) {
  const description = flatten(skill.when_to_use).slice(0, SKILL_DESCRIPTION_MAX);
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

function routineEntry(routine, id) {
  const instruction = [
    flatten(routine.prompt),
    `Expected result: ${flatten(routine.expected_result)}`,
    `Approval boundary: ${flatten(routine.approval_boundary)}`,
    `If a source is missing: ${flatten(routine.missing_source)}`,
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

function agentDescription(template) {
  const parts = [
    flatten(template.job),
    "Autonomy L1. Draft only. Ask before any send, post, payment, merge, publish, or production change.",
  ];
  const never = (template.approval_never ?? []).map(flatten);
  if (never.length) parts.push(`Never: ${never.join("; ")}.`);
  const ask = (template.approval_ask ?? []).map(flatten);
  if (ask.length) parts.push(`Ask first: ${ask.join("; ")}.`);
  parts.push("Before the first task, read imported/INSTRUCTIONS.md in your workspace. It holds the full profile.");
  if (template.no_data) parts.push(`If data is missing: ${flatten(template.no_data)}`);
  return fit(parts, AGENT_DESCRIPTION_MAX);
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

const exportedAt = process.env.SOURCE_DATE_EPOCH
  ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000).toISOString()
  : new Date().toISOString();

const templateFiles = walkYaml(path.join(ROOT, "templates"), "template.yaml").sort();
const built = [];
const skippedRoutines = [];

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

fs.mkdirSync(OUT, { recursive: true });
for (const file of fs.readdirSync(OUT)) {
  if (file.endsWith(".zip")) fs.rmSync(path.join(OUT, file));
}

for (const file of templateFiles) {
  const template = readYaml(file);
  const id = template.id;
  const dir = path.dirname(file);
  if (!/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/u.test(id)) throw new Error(`${file}: id is not an import key: ${id}`);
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

  const profileFile = path.join(dir, "PROFILE.md");
  if (!fs.existsSync(profileFile)) throw new Error(`${id}: missing PROFILE.md`);
  const profile = stripFrontmatter(fs.readFileSync(profileFile, "utf8"));
  if (!profile) throw new Error(`${id}: PROFILE.md has no body`);
  files.set(`agents/${id}/files/INSTRUCTIONS.md`, Buffer.from(profile, "utf8"));

  const routines = [];
  if (template.routine) {
    const source = routineForAgent(template);
    if (source) routines.push(routineEntry(source.routine, source.id));
    else
      skippedRoutines.push({
        id,
        routine: template.routine.id,
        cadence: template.routine.cadence,
        skill: template.routine.skill,
      });
  }

  const manifest = {
    format: EXPORT_FORMAT,
    version: 1,
    source: { app: EXPORT_APP, exportedAt },
    agents: [
      {
        key: id,
        name: template.name,
        title: template.title ?? "",
        description: agentDescription(template),
        avatar: null,
        skills,
        files: `agents/${id}/files`,
        routines,
        memories: [],
      },
    ],
    channels: [],
  };
  files.set(MANIFEST_NAME, Buffer.from(`${JSON.stringify(manifest, null, 2)}\n`, "utf8"));

  const zip = zipFiles(files);
  fs.writeFileSync(path.join(OUT, `${id}.zip`), zip);
  built.push({
    id,
    name: template.name,
    category: path.basename(path.dirname(dir)),
    skills: (template.skills ?? []).length,
    routine: routines[0]?.schedule ?? null,
    routineDeclared: Boolean(template.routine),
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
const manual = skippedRoutines.map(
  (entry) => `- \`${entry.id}\`: no \`routines/${entry.routine}/routine.yaml\`. Declared as \`${entry.cadence}\` running \`${entry.skill}\`. Build the routine by hand.`,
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

The agent description carries the job, the L1 boundary, the never list, and the
ask-first list. OpenBot puts the description into every prompt, so the agent
follows those rules right after import.

The long profile is at \`imported/INSTRUCTIONS.md\` in the agent workspace, and the
description tells the agent to read it. To put the long profile in every prompt
instead, paste its body into **Agent settings → Instructions**. That editor writes
\`AGENTS.md\`, which is empty on a fresh import.

## Routines arrive disabled

Every routine imports with \`active: false\`. Turn one on only after two report-only
runs look right. Check the agent timezone first.

${
  manual.length
    ? `## Declared routine, no source file

These templates name a routine in \`template.yaml\` but have no \`routines/<id>/routine.yaml\`,
so the ZIP carries no routine. ${
        skippedRoutines.length
      } of ${built.length} templates are in this state.

${manual.join("\n")}
`
    : ""
}
## Skill names

\`SKILL.md\` carries the display name (\`Review PR Risk\`). OpenBot derives the slug
(\`review-pr-risk\`) and installs the skill into the agent library.

## Catalog

| ZIP | Agent | Category | Skills | Routine | Size |
| --- | --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
fs.writeFileSync(path.join(OUT, "README.md"), readme);

console.log(`built ${built.length} ZIPs in imports/openbot/`);
if (skippedRoutines.length)
  console.log(`${skippedRoutines.length} templates declare a routine with no routine.yaml, so no routine was added.`);

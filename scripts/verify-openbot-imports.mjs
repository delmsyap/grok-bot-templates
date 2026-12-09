#!/usr/bin/env bun
// Verify imports/openbot/*.zip and imports/openbot/teams/*.zip with OpenBot's own decoders.
//
// Optional developer check. Needs bun, an OpenBot checkout, and its node_modules.
// Set OPENBOT_REPO when the checkout is not ~/openbot.
//
// Run: bun scripts/verify-openbot-imports.mjs

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "imports", "openbot");
const REPO = process.env.OPENBOT_REPO ?? path.join(process.env.HOME ?? "", "openbot");
const load = (file) => import(pathToFileURL(path.join(REPO, file)).href);

const { unzipSync, zipSync } = await import(
  pathToFileURL(path.join(REPO, "node_modules", "fflate", "esm", "index.mjs")).href
);
const { decodeImportManifest } = await load("src/main/agent-import-manifest.ts");
const { inspectArchive } = await load("src/main/skill-package.ts");
const { readArchiveEffect, readSkillEffect } = await load("src/main/agent-archive.ts");
const { runCauseEffect } = await load("src/backend/effect-boundary.ts");
const LIMITS = { files: 200_000, expandedTooLarge: "too large", invalid: "invalid archive" };

const failures = [];
const fail = (label, message) => failures.push(`${label}: ${message}`);
const report = [];

async function verify(zipPath, label, { team }) {
  const bytes = new Uint8Array(fs.readFileSync(zipPath));
  let entries;
  try {
    entries = unzipSync(bytes);
  } catch (error) {
    fail(label, `not a readable ZIP (${error.message})`);
    return;
  }
  for (const entry of Object.keys(entries)) {
    if (entry.startsWith("/") || entry.split("/").includes("..")) fail(label, `unsafe path ${entry}`);
  }
  const manifestBytes = entries["openbot-import.json"];
  if (!manifestBytes) {
    fail(label, "openbot-import.json missing at the archive root");
    return;
  }
  let archive;
  try {
    archive = await runCauseEffect(readArchiveEffect(zipPath, LIMITS));
  } catch (error) {
    fail(label, `OpenBot archive reader rejected the file: ${error.message}`);
    return;
  }
  if (archive.entries.size !== Object.keys(entries).length)
    fail(label, `reader found ${archive.entries.size} entries, expected ${Object.keys(entries).length}`);

  let manifest;
  try {
    ({ manifest } = decodeImportManifest(manifestBytes, 32));
  } catch (error) {
    fail(label, `manifest rejected: ${error.message}`);
    return;
  }

  const expected = path.basename(zipPath, ".zip");
  if (team) {
    if (manifest.channels.length !== 1) fail(label, `expected 1 channel, found ${manifest.channels.length}`);
    const keys = new Set(manifest.agents.map((agent) => agent.key));
    for (const channel of manifest.channels) {
      if (channel.key !== expected) fail(label, `channel key ${channel.key} does not match the file name`);
      const missing = channel.members.filter((key) => !keys.has(key));
      if (missing.length) fail(label, `channel member with no agent: ${missing.join(", ")}`);
      if (!channel.lead) fail(label, "channel has no lead");
      else if (!channel.members.includes(channel.lead)) fail(label, "channel lead is not a member");
      if (!channel.instructions.trim()) fail(label, "channel has no instructions");
      if (manifest.agents.some((agent) => agent.description.includes("Never:")))
        if (!channel.instructions.includes("Member boundaries:"))
          fail(label, "channel instruction does not carry the member boundaries");
    }
  } else if (manifest.agents.length !== 1) {
    fail(label, `expected 1 agent, found ${manifest.agents.length}`);
  }

  for (const agent of manifest.agents) {
    if (!team && agent.key !== expected) fail(label, `agent key ${agent.key} does not match the file name`);
    if (agent.memories.length === 0) fail(label, "agent has no memories");
    for (const memory of agent.memories)
      if (memory.length > 500) fail(label, `memory is ${memory.length} characters, over the 500 cap`);
    for (const skillPath of agent.skills) {
      const prefix = `${skillPath}/`;
      const skillEntries = Object.fromEntries(
        Object.entries(entries)
          .filter(([entry]) => entry.startsWith(prefix))
          .map(([entry, data]) => [entry.slice(prefix.length), data]),
      );
      if (!skillEntries["SKILL.md"]) {
        fail(label, `skill ${skillPath} has no SKILL.md`);
        continue;
      }
      try {
        const preview = inspectArchive(zipSync(skillEntries));
        if (!preview.slug) fail(label, `skill ${skillPath} has no slug`);
        const folder = [...archive.entries.values()]
          .filter((entry) => entry.name.startsWith(prefix))
          .map((entry) => [entry.name.slice(prefix.length), entry]);
        const read = await runCauseEffect(readSkillEffect(archive, folder));
        if (read.slug !== preview.slug) fail(label, `skill ${skillPath} reads as ${read.slug}, expected ${preview.slug}`);
      } catch (error) {
        fail(label, `skill ${skillPath} rejected: ${error.message}`);
      }
    }
    if (agent.files) {
      const instructions = entries[`${agent.files}/INSTRUCTIONS.md`];
      if (!instructions) fail(label, `missing ${agent.files}/INSTRUCTIONS.md`);
      else if (instructions.byteLength < 200) fail(label, `${agent.files}/INSTRUCTIONS.md looks empty`);
    }
  }

  const channel = manifest.channels[0];
  report.push({
    zip: label,
    name: team ? `${channel.name} (${manifest.agents.length} agents)` : manifest.agents[0].name,
    skills: manifest.agents.reduce((sum, agent) => sum + agent.skills.length, 0),
    routine: manifest.agents[0].routines[0]?.schedule.kind ?? "none",
    description: manifest.agents[0].description.length,
  });
}

const single = fs
  .readdirSync(OUT)
  .filter((name) => name.endsWith(".zip"))
  .sort();
for (const name of single) await verify(path.join(OUT, name), name, { team: false });

const teamsDir = path.join(OUT, "teams");
if (fs.existsSync(teamsDir)) {
  for (const name of fs
    .readdirSync(teamsDir)
    .filter((entry) => entry.endsWith(".zip"))
    .sort())
    await verify(path.join(teamsDir, name), `teams/${name}`, { team: true });
}

if (failures.length) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exit(1);
}
const widest = report.reduce((max, row) => Math.max(max, row.name.length), 0);
for (const row of report)
  console.log(
    `ok ${row.zip.padEnd(28)} ${row.name.padEnd(widest)} skills=${row.skills} routine=${row.routine} description=${row.description}`,
  );
console.log(`${report.length} ZIPs pass OpenBot's decoders.`);

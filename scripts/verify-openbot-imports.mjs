#!/usr/bin/env bun
// Verify imports/openbot/*.zip with OpenBot's own decoders.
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
const fail = (zip, message) => failures.push(`${zip}: ${message}`);
const zips = fs
  .readdirSync(OUT)
  .filter((name) => name.endsWith(".zip"))
  .sort();
const report = [];

for (const name of zips) {
  const bytes = new Uint8Array(fs.readFileSync(path.join(OUT, name)));
  let entries;
  try {
    entries = unzipSync(bytes);
  } catch (error) {
    fail(name, `not a readable ZIP (${error.message})`);
    continue;
  }
  for (const entry of Object.keys(entries)) {
    if (entry.startsWith("/") || entry.split("/").includes("..")) fail(name, `unsafe path ${entry}`);
  }
  const manifestBytes = entries["openbot-import.json"];
  if (!manifestBytes) {
    fail(name, "openbot-import.json missing at the archive root");
    continue;
  }
  const zipPath = path.join(OUT, name);
  let archive;
  try {
    archive = await runCauseEffect(readArchiveEffect(zipPath, LIMITS));
  } catch (error) {
    fail(name, `OpenBot archive reader rejected the file: ${error.message}`);
    continue;
  }
  if (archive.entries.size !== Object.keys(entries).length)
    fail(name, `reader found ${archive.entries.size} entries, expected ${Object.keys(entries).length}`);
  let manifest;
  try {
    ({ manifest } = decodeImportManifest(manifestBytes, 32));
  } catch (error) {
    fail(name, `manifest rejected: ${error.message}`);
    continue;
  }
  if (manifest.agents.length !== 1) fail(name, `expected 1 agent, found ${manifest.agents.length}`);
  const agent = manifest.agents[0];
  const expected = path.basename(name, ".zip");
  if (agent.key !== expected) fail(name, `agent key ${agent.key} does not match the file name`);

  for (const skillPath of agent.skills) {
    const prefix = `${skillPath}/`;
    const skillEntries = Object.fromEntries(
      Object.entries(entries)
        .filter(([entry]) => entry.startsWith(prefix))
        .map(([entry, data]) => [entry.slice(prefix.length), data]),
    );
    if (!skillEntries["SKILL.md"]) {
      fail(name, `skill ${skillPath} has no SKILL.md`);
      continue;
    }
    try {
      const preview = inspectArchive(zipSync(skillEntries));
      if (!preview.slug) fail(name, `skill ${skillPath} has no slug`);
      const folder = [...archive.entries.values()]
        .filter((entry) => entry.name.startsWith(prefix))
        .map((entry) => [entry.name.slice(prefix.length), entry]);
      const read = await runCauseEffect(readSkillEffect(archive, folder));
      if (read.slug !== preview.slug) fail(name, `skill ${skillPath} reads as ${read.slug}, expected ${preview.slug}`);
    } catch (error) {
      fail(name, `skill ${skillPath} rejected: ${error.message}`);
    }
  }

  if (agent.files) {
    const instructions = entries[`${agent.files}/INSTRUCTIONS.md`];
    if (!instructions) fail(name, `missing ${agent.files}/INSTRUCTIONS.md`);
    else if (instructions.byteLength < 200) fail(name, "INSTRUCTIONS.md looks empty");
  }

  report.push({
    zip: name,
    name: agent.name,
    skills: agent.skills.length,
    routine: agent.routines[0]?.schedule.kind ?? "none",
    description: agent.description.length,
  });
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

import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { resolveRoot } from "../lib/paths.mjs";

const root = resolveRoot();
const committed = path.join(root, "imports", "openbot");

function listZips(dir) {
  const out = [];
  const read = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      const relative = path.relative(dir, full);
      if (entry.isDirectory()) read(full);
      else if (entry.name.endsWith(".zip")) out.push(relative);
    }
  };
  read(dir);
  return out.sort();
}

function buildInto(target) {
  const result = spawnSync(process.execPath, [path.join(root, "scripts", "build-openbot-imports.mjs")], {
    cwd: root,
    env: { ...process.env, OPENBOT_OUT: target },
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
}

test("committed ZIPs match a fresh build from the YAML", () => {
  assert.ok(fs.existsSync(committed), "imports/openbot is missing");
  const target = fs.mkdtempSync(path.join(os.tmpdir(), "openbot-imports-"));
  try {
    buildInto(target);
    const expected = listZips(committed);
    const actual = listZips(target);
    assert.deepEqual(actual, expected, "the set of ZIPs differs from a fresh build");
    assert.ok(expected.length >= 59, `expected at least 59 ZIPs, found ${expected.length}`);
    for (const relative of expected) {
      const built = fs.readFileSync(path.join(target, relative));
      const saved = fs.readFileSync(path.join(committed, relative));
      assert.ok(
        built.equals(saved),
        `${relative} is stale. Run npm run openbot-imports and commit the result`,
      );
    }
    const readme = fs.readFileSync(path.join(target, "README.md"));
    assert.ok(
      readme.equals(fs.readFileSync(path.join(committed, "README.md"))),
      "imports/openbot/README.md is stale. Run npm run openbot-imports",
    );
  } finally {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

test("team ZIPs are one archive per team.yaml", () => {
  const teams = fs
    .readdirSync(path.join(root, "teams"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(listZips(path.join(committed, "teams")), teams.map((id) => `${id}.zip`));
});

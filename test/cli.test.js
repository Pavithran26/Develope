import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cli = path.join(root, "bin", "develope.js");

function run(...args) {
  return spawnSync(process.execPath, [cli, ...args], { encoding: "utf8", cwd: root });
}

test("prints version", () => {
  const result = run("--version");
  assert.equal(result.status, 0);
  assert.match(result.stdout, /0\.1\.0/);
});

test("lists supported agents", () => {
  const result = run("list");
  assert.equal(result.status, 0);
  for (const agent of ["claude", "codex", "cursor", "copilot", "gemini", "windsurf", "opencode"]) {
    assert.match(result.stdout, new RegExp(agent));
  }
});

test("doctor detects bundled skill", () => {
  const result = run("doctor");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Bundled skill: present/);
});

test("unknown agent fails clearly", () => {
  const result = run("install", "--agent", "unknown");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unknown agent/);
});

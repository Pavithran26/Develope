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
  assert.equal(result.stdout.trim(), "0.2.0");
});

test("lists all supported agents and their documented paths", () => {
  const result = run("list");
  assert.equal(result.status, 0);
  for (const agent of ["claude", "codex", "cursor", "copilot", "gemini", "antigravity", "kiro", "windsurf", "opencode"]) {
    assert.ok(result.stdout.includes(agent), `missing agent: ${agent}`);
  }
  for (const target of [
    "~/.gemini/config/skills/develope",
    "~/.kiro/skills/develope",
    "~/.copilot/skills/develope",
    ".agents/skills/develope",
    ".github/skills/develope"
  ]) {
    assert.ok(result.stdout.includes(target), `missing skill path: ${target}`);
  }
});

test("doctor detects bundled skill and configured targets", () => {
  const result = run("doctor");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Bundled skill: present/);
  assert.match(result.stdout, /Agent targets: 9 configured/);
});

test("audit checks the self-improvement controls", () => {
  const result = run("audit");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /PASS Execution evaluation/);
  assert.match(result.stdout, /PASS Execution retrospective/);
  assert.match(result.stdout, /PASS Approval gate/);
  assert.match(result.stdout, /PASS Controlled improvement/);
  assert.match(result.stdout, /PASS System health verdict/);
  assert.match(result.stdout, /structural check/);
});

test("unknown agent fails clearly", () => {
  const result = run("install", "--agent", "unknown");
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unknown agent/);
});

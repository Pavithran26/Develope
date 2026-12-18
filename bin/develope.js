#!/usr/bin/env node
import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";

const VERSION = "0.2.0";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILL_SOURCE = path.join(ROOT, "skills", "develope");
const AGENTS = {
  claude: { user: ".claude/skills", project: ".claude/skills" },
  codex: { user: ".agents/skills", project: ".agents/skills" },
  cursor: { user: ".cursor/skills", project: ".cursor/skills" },
  copilot: { user: ".copilot/skills", project: ".github/skills" },
  gemini: { user: ".gemini/skills", project: ".gemini/skills" },
  antigravity: { user: ".gemini/config/skills", project: ".agents/skills" },
  kiro: { user: ".kiro/skills", project: ".kiro/skills" },
  windsurf: { user: ".windsurf/skills", project: ".windsurf/skills" },
  opencode: { user: ".opencode/skills", project: ".opencode/skills" }
};

function help() {
  console.log(`Develope v${VERSION}
Portable software-development skill installer

Usage:
  develope install [--agent all|claude|codex|cursor|copilot|gemini|antigravity|kiro|windsurf|opencode] [--scope user|project] [--force]
  develope list
  develope doctor
  develope audit
  develope uninstall [--agent NAME] [--scope user|project]

Options:
  --agent   Target agent (default: all)
  --scope   user installs under your home directory; project installs in current directory
  --force   Replace an existing Develope skill directory
  -h, --help
  -v, --version

Examples:
  npx develope install --agent all --scope user
  npx develope install --agent antigravity --scope user
  npx develope install --agent kiro --scope project
`);
}

function option(args, name, fallback) {
  const index = args.indexOf(name);
  return index === -1 ? fallback : args[index + 1] ?? fallback;
}

function targets(agentArg) {
  if (agentArg === "all") return Object.keys(AGENTS);
  if (!AGENTS[agentArg]) throw new Error(`Unknown agent "${agentArg}". Run develope list.`);
  return [agentArg];
}

function baseFor(agent, scope) {
  const root = scope === "user" ? homedir() : process.cwd();
  return path.join(root, AGENTS[agent][scope], "develope");
}

async function install(args) {
  const scope = option(args, "--scope", "user");
  if (!["user", "project"].includes(scope)) throw new Error("--scope must be user or project.");
  const selected = targets(option(args, "--agent", "all"));
  const force = args.includes("--force");
  const skill = await readFile(path.join(SKILL_SOURCE, "SKILL.md"), "utf8");
  if (!skill.trim()) throw new Error("Bundled SKILL.md is empty.");
  for (const agent of selected) {
    const destination = baseFor(agent, scope);
    try {
      await stat(destination);
      if (!force) {
        console.log(`SKIP ${agent}: already exists at ${destination} (use --force to replace)`);
        continue;
      }
      await rm(destination, { recursive: true, force: true });
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(SKILL_SOURCE, destination, { recursive: true });
    console.log(`INSTALLED ${agent}: ${destination}`);
  }
}

async function list() {
  console.log("Supported agents:");
  for (const [name, paths] of Object.entries(AGENTS)) {
    console.log(`  ${name.padEnd(12)} user: ~/${paths.user}/develope/SKILL.md | project: ${paths.project}/develope/SKILL.md`);
  }
}

async function doctor() {
  console.log(`Develope v${VERSION}`);
  const nodeMajor = Number(process.versions.node.split(".")[0]);
  console.log(`Node.js: ${process.version} ${nodeMajor >= 18 ? "(supported)" : "(requires >=18)"}`);
  try {
    const content = await readFile(path.join(SKILL_SOURCE, "SKILL.md"), "utf8");
    const hasFrontmatter = content.startsWith("---\n") && content.indexOf("\n---", 4) !== -1;
    console.log(`Bundled skill: ${hasFrontmatter ? "present (valid frontmatter detected)" : "present (frontmatter not detected)"}`);
  } catch {
    console.error("Bundled skill: MISSING");
    process.exitCode = 1;
  }
  console.log(`Agent targets: ${Object.keys(AGENTS).length} configured`);
  console.log(`Platform: ${process.platform}`);
}


async function audit() {
  const content = await readFile(path.join(SKILL_SOURCE, "SKILL.md"), "utf8");
  const required = [
    ["Execution evaluation", "### Execution evaluation"],
    ["Execution retrospective", "### Execution retrospective"],
    ["Approval gate", "### Improvement proposal and approval gate"],
    ["Controlled improvement", "### Controlled skill improvement"],
    ["System health verdict", "### System-level health verdict"],
    ["Cascade Critique", "## Cascade Critique"]
  ];
  const missing = required.filter(([, marker]) => !content.includes(marker));
  console.log(`Develope v${VERSION} — bundled skill audit`);
  for (const [label, marker] of required) {
    console.log(`${content.includes(marker) ? "PASS" : "FAIL"} ${label}`);
  }
  const protectsApproval = /wait for explicit user approval/i.test(content);
  console.log(`${protectsApproval ? "PASS" : "FAIL"} Explicit approval required before skill mutation`);
  if (!protectsApproval) missing.push(["Explicit approval gate", "wait for explicit user approval"]);
  if (missing.length) {
    console.error(`Audit failed: ${missing.length} required control(s) missing.`);
    process.exitCode = 1;
    return;
  }
  console.log("Audit passed. This is a structural check, not proof that a particular execution was successful.");
}
\nasync function uninstall(args) {
  const scope = option(args, "--scope", "user");
  if (!["user", "project"].includes(scope)) throw new Error("--scope must be user or project.");
  const selected = targets(option(args, "--agent", "all"));
  for (const agent of selected) {
    const destination = baseFor(agent, scope);
    try {
      await rm(destination, { recursive: true, force: false });
      console.log(`REMOVED ${agent}: ${destination}`);
    } catch (error) {
      if (error.code === "ENOENT") console.log(`NOT FOUND ${agent}: ${destination}`);
      else throw error;
    }
  }
}

async function main() {
  const [command = "help", ...args] = process.argv.slice(2);
  if (args.includes("--help") || command === "help") return help();
  if (args.includes("--version") || command === "--version" || command === "-v") return console.log(VERSION);
  if (command === "install") return install(args);
  if (command === "list") return list();
  if (command === "doctor") return doctor();\n  if (command === "audit") return audit();
  if (command === "uninstall") return uninstall(args);
  help();
  process.exitCode = 1;
}

main().catch(error => {
  console.error(`Develope: ${error.message}`);
  process.exitCode = 1;
});

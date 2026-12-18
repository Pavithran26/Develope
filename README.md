# Develope

**A portable, agent-independent software development skill and CLI.**

Develope gives AI coding agents a consistent engineering workflow: **Discover → Learn the Toolbox → Prove Value → Harden → Evaluate → Retrospect → Improve (with approval)**. It includes practical Code Quality Principles, API LAW guidance, **Cascade Critique**, and a controlled self-improvement loop that evaluates execution evidence, identifies systemic weaknesses, proposes changes, and waits for explicit approval before modifying the skill. The skill is packaged in the standard Agent Skills format and installed through an npm CLI.

## Install with npx

Requires Node.js 18 or newer.

```bash
npx --yes develope@latest install --agent all --scope user
```

Install into the current project instead:

```bash
npx --yes develope@latest install --agent all --scope project
```

Use `--force` to replace an existing Develope installation. Without it, existing skill directories are skipped to protect local edits.

## Commands

| Command | Purpose |
| --- | --- |
| `develope install` | Install the skill into agent skill directories |
| `develope list` | List supported agents and target paths |
| `develope doctor` | Check the bundled skill and Node.js runtime |\n| `develope audit` | Audit the bundled skill for required self-improvement and review protocols |
| `develope uninstall` | Remove Develope from selected agent directories |

Options: `--agent all|claude|codex|cursor|copilot|gemini|antigravity|kiro|windsurf|opencode`, `--scope user|project`, and `--force` (install only).

## Supported agent targets

| Agent | User-level skill directory | Project-level skill directory |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/develope/` | `.claude/skills/develope/` |
| Codex | `~/.agents/skills/develope/` | `.agents/skills/develope/` |
| Cursor | `~/.cursor/skills/develope/` | `.cursor/skills/develope/` |
| GitHub Copilot | `~/.copilot/skills/develope/` | `.github/skills/develope/` |
| Gemini CLI | `~/.gemini/skills/develope/` | `.gemini/skills/develope/` |
| Google Antigravity | `~/.gemini/config/skills/develope/` | `.agents/skills/develope/` |
| Kiro | `~/.kiro/skills/develope/` | `.kiro/skills/develope/` |
| Windsurf | `~/.windsurf/skills/develope/` | `.windsurf/skills/develope/` |
| OpenCode | `~/.opencode/skills/develope/` | `.opencode/skills/develope/` |

All targets use the open Agent Skills format: a skill directory containing `SKILL.md`. Host discovery and invocation behavior can vary by product surface and version. Antigravity supports manual `/develope` invocation and automatic skill selection. Other hosts may select skills automatically or expose host-specific invocation controls.

### Host documentation

- [Google Antigravity Agent Skills](https://antigravity.google/docs/skills)
- [Kiro Agent Skills](https://kiro.dev/docs/skills/)
- [GitHub Copilot Agent Skills](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)

## Clone and develop

```bash
git clone https://github.com/Pavithran26/Develope.git
cd Develope
npm test
npm run check
node bin/develope.js --help
```

## Publish (maintainers)

After verifying the package name is available and reviewing the packed contents:

```bash
npm pack --dry-run
npm publish --access public
```

Then users can run `npx --yes develope@latest install --agent all`.

## Design principles

- Keep the main path easy to follow.
- Name things by meaning.
- Keep external systems behind a boundary.
- Make invalid states harder to represent.
- Make errors useful.
- Keep changes focused.

See [the complete skill](skills/develope/SKILL.md) for the workflow, Cascade Critique, and API LAW.

## Status

Version 0.2.0 adds execution evaluation, evidence-based retrospectives, approval-gated skill improvement, and a read-only `audit` command. The CLI installs files to documented directories; successful discovery must still be verified inside each host application.

## License

MIT

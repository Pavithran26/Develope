# Develope

**A portable, agent-independent software development skill and CLI.**

Develope gives AI coding agents a consistent engineering workflow: **Discover → Learn the Toolbox → Prove Value → Harden**. It includes practical Code Quality Principles and API LAW guidance, packaged as a standard Agent Skill and installed through an npm CLI.

## Install with npx

Requires Node.js 18 or newer.

```bash
npx develope install --agent all --scope user
```

Install into the current project instead:

```bash
npx develope install --agent all --scope project
```

Use `--force` to replace an existing Develope installation. Without it, existing skill directories are skipped to protect local edits.

## Commands

| Command | Purpose |
| --- | --- |
| `develope install` | Install the skill into agent skill directories |
| `develope list` | List supported agents and target paths |
| `develope doctor` | Check the bundled skill and Node.js runtime |
| `develope uninstall` | Remove Develope from selected agent directories |

Options: `--agent all|claude|codex|cursor|copilot|gemini|windsurf|opencode`, `--scope user|project`, and `--force` (install only).

## Supported agent targets

| Agent | User-level skill directory | Project-level skill directory |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/develope/` | `.claude/skills/develope/` |
| Codex | `~/.agents/skills/develope/` | `.agents/skills/develope/` |
| Cursor | `~/.cursor/skills/develope/` | `.cursor/skills/develope/` |
| GitHub Copilot | `~/.github/skills/develope/` | `.github/skills/develope/` |
| Gemini CLI | `~/.gemini/skills/develope/` | `.gemini/skills/develope/` |
| Windsurf | `~/.windsurf/skills/develope/` | `.windsurf/skills/develope/` |
| OpenCode | `~/.opencode/skills/develope/` | `.opencode/skills/develope/` |

Agent support and slash-command behavior vary by host and version. Develope installs the portable skill files; it does not guarantee that every host exposes the same slash command. Use each agent's native skill invocation/discovery mechanism.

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

Then users can run `npx develope@latest install --agent all`.

## Design principles

- Keep the main path easy to follow.
- Name things by meaning.
- Keep external systems behind a boundary.
- Make invalid states harder to represent.
- Make errors useful.
- Keep changes focused.

See [the complete skill](skills/develope/SKILL.md) for the workflow and API LAW.

## Status

Initial implementation. Agent target paths are best-effort conventions and should be validated against each host's current documentation before production release. The package must pass local tests and npm package-name/ownership checks before publishing.

## License

MIT

# Claude Code project entry template

Use `@AGENTS.md` to load the shared Engineering Modes instructions.
This file is a project-root template; copy it to the project's root as `CLAUDE.md` when Claude Code needs an explicit entry point.

When the task needs the execution-mode workflow, invoke or read:

- `.agents/skills/engineering-mode/SKILL.md`
- `protocol/contract.md`
- The relevant file under `workflows/`

Keep Claude Code permission settings, hooks, subagent configuration, and tool availability in Claude Code's own configuration. The shared mode does not grant or approve them.

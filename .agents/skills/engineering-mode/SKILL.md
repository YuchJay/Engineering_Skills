---
name: engineering-mode
description: Select and apply a transparent engineering execution mode for coding, debugging, review, and larger project changes. Use when the user asks to choose a work mode, when a task needs explicit planning and verification depth, or when coordinating staged engineering work.
---

# Engineering Mode

Use this skill to select a project default mode and follow the matching task workflow. Read the active project’s `AGENTS.md` and engineering-mode configuration first. Use the project’s `protocol/` files when present; otherwise use the installed reference library at `~/.local/share/engineering-modes/`. Read `protocol/project-onboarding.md` and `protocol/contract.md`, then read `protocol/modes.yaml` and only the workflow and role files needed for the current task.

## Select a mode

1. Check the project root for `.agent/engineering-mode.yaml`.
2. If it is absent, follow `protocol/project-onboarding.md`: inspect read-only context if useful, recommend a mode with a brief reason, ask the user to choose, and wait before making engineering changes. Save the selected project default unless the user requests session-only use. If the request explicitly names the project's default mode, save that choice directly.
3. If the project config exists, use its `default_mode`. A mode explicitly selected in the current request overrides the default for that task only.
4. Change the saved project default only when the user explicitly asks to change it.
5. If task signals require greater work depth, explain the reason and increase verification without changing the saved project default.
6. A mode changes analysis and verification depth. It never grants tools, access, or approval.

## Select a workflow

Choose one task workflow:

- `workflows/implement.md` for feature work, code changes, or refactoring.
- `workflows/debug.md` for defects and failed behavior.
- `workflows/review.md` for read-only code review.

Do not create combined mode names. A mode and workflow describe separate dimensions, such as `rigorous + debug`.

## Use roles

Treat roles as responsibility guides. One Agent can cover several roles in sequence. Delegate only when the host supports it and there is a useful independent work unit. Read only the role files required by the chosen workflow.

## Report

Finish with the selected mode and whether it was user-selected or recommended, the result, check statuses and evidence, and the next action. Use the status definitions in `protocol/contract.md`.

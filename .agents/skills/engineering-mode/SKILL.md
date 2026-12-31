---
name: engineering-mode
description: Select and apply a transparent engineering execution mode for coding, debugging, review, and larger project changes. Use when the user asks to choose a work mode, when a task needs explicit planning and verification depth, or when coordinating staged engineering work.
---

# Engineering Mode

Read the active project’s instructions and engineering-mode configuration first. Resolve engineering references against the project root if it ships this protocol (`protocol/project-onboarding.md` and `protocol/modes.yaml`); otherwise use `~/.local/share/engineering-modes/`. Read `protocol/project-onboarding.md`, `protocol/contract.md`, `protocol/modes.yaml` and only the workflow and role files needed for the current task.

## Select a mode

1. Check the project root for `.agent/engineering-mode.yaml`.
2. If absent, honor an explicit project default or an existing session-only choice first. Otherwise follow `protocol/project-onboarding.md`: open ONE interactive single-choice picker, with a short reason for the recommendation. Use Kettu's blocking `render_ui` when available, Pi's `choose_engineering_mode` in Pi, or the host's native choice tool. Wait for a real selection before edits. On cancellation stop without writing or asking again. Save the chosen project default unless the user requests session-only use.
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

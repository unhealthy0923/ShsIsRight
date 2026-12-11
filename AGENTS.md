# Project Agent Notes

## Branch Safety

- Do all project work on the `1998_login` branch.
- Before editing, verify the current branch. If it is not `1998_login`, inspect the working tree and switch to `1998_login` without discarding changes.
- Never edit, commit to, merge into, or push to the `main` branch.
- Do not publish or push the branch unless the user explicitly asks.
- Base all future visual design decisions on the user's latest attached reference image. Follow `.agent/design-concept.md` and do not restore superseded colors or styling.

Before changing this project, read `.agent/README.md`, `.agent/project-structure.md`, and `.agent/design-concept.md`.

After completing each substantive conversation about this project, append a concise dated entry to `.agent/conversation-log.md`. Record the user's goal, important decisions, files or behaviors changed, and validation performed. Keep the log as a useful summary rather than a verbatim transcript or tool-output dump. Do not record secrets. When a change alters the project structure or design direction, update the corresponding `.agent` document in the same task.

Preserve user edits, inspect the current files before editing, and keep changes consistent with the existing static HTML, CSS, and JavaScript setup.
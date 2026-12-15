# Local Markdown issue tracker

Use one directory per feature under `.scratch/<feature>/` in this project.

- Publish the specification as `spec.md`.
- Publish each approved ticket separately under `issues/<NN>-<slug>.md`. Number from 01 in dependency order, with blockers first.
- Include the behavior, direct blockers by number and title, a status line using the [triage labels](triage-labels.md) and testable acceptance criteria.
- Start work only when all direct blockers are complete. A ready label describes the clarity of the ticket, not the state of its dependencies.
- Append discussion at the end of the relevant file under a Comments heading.

The first feature is the [local daily edition](../../.scratch/local-daily-edition/spec.md).

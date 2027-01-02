# Productivity

General workflow tools, not code-specific.

## User-invoked

Reachable only when you type them (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).

- **[file-this](./file-this/SKILL.md)** — File information (a research finding, a meeting, a document) where the repo's information map says it belongs, linked back to its source. Needs the filing section of `/setup-skills`.
- **[grill-me](./grill-me/SKILL.md)** — Get relentlessly interviewed about a plan or design until every branch of the decision tree is resolved.
- **[handoff](./handoff/SKILL.md)** — Compact the current conversation into a handoff document so another agent can continue the work.
- **[triage-inbox](./triage-inbox/SKILL.md)** — Go through your inbox: a plan sorts every email by how much of your attention it needs, and only what you approve is applied. Rules are personal, kept in `.scratch/triage-inbox.md`.
- **[learn-from-first-principles](./learn-from-first-principles/SKILL.md)** — Learn any topic through guided conversation, growing understanding one branch at a time from its root insight.
- **[step-by-step](./step-by-step/SKILL.md)** — Turn a grilling session into step-by-step alignment: one step at a time, built up from the root, with a diagram of each agreed slice.
- **[teach](./teach/SKILL.md)** — Teach the user a new skill or concept over multiple sessions, using the current directory as a stateful teaching workspace.
- **[writing-great-skills](./writing-great-skills/SKILL.md)** — Reference for writing and editing skills well: the vocabulary and principles that make a skill predictable.

## Model-invoked

Model- or user-reachable (rich trigger phrasing so the model can reach for them).

- **[diagram](./diagram/SKILL.md)** — Draw Excalidraw diagrams the user and agent co-edit live in the browser, saved as `.excalidraw` files; a subagent draws to a shared standard, a fresh one reviews, and the user leaves notes on the canvas.
- **[grilling](./grilling/SKILL.md)** — Interview the user relentlessly about a plan, decision, or idea until every branch of the decision tree is resolved.

---
name: prototype
description: Build a throwaway prototype to answer a design question. Use when the user wants to sanity-check whether a state model or logic feels right, explore what a UI should look like, or choose how a style, character or place in an animated video looks and moves.
---

# Prototype

A prototype is **throwaway code that answers a question**. The question decides the shape.

## Pick a branch

Identify which question is being answered — from the user's prompt, the surrounding code, or by asking if the user is around:

- **"Does this logic / state model feel right?"** → [LOGIC.md](LOGIC.md). Build a tiny program, usually an interactive terminal app, that pushes the model through cases that are hard to reason about on paper.
- **"What should this look like?"** → [UI.md](UI.md). Generate several radically different UI variations on a single route, switchable via a URL search param and a floating bottom bar.
- **"What should this style, character or place look like in our videos?"** → [LOOK.md](LOOK.md). Show several different looks side by side, then how the chosen one moves, and keep the winner in the series.

The branches produce very different artifacts — getting this wrong wastes the whole prototype. If the question is genuinely ambiguous and the user isn't reachable, default to whichever branch better matches the surrounding code (a backend module → logic; a page or component → UI; a series of videos → look) and state the assumption at the top of the prototype.

## Rules

They apply to logic and UI. For a look, 1 to 5 apply where they make sense, and [LOOK.md](LOOK.md) replaces 6 and 7.

1. **Throwaway from day one, and clearly marked as such.** Locate the prototype code close to where it will actually be used (next to the module or page it's prototyping for) so context is obvious — but name it so a casual reader can see it's a prototype, not production. For throwaway UI routes, obey whatever routing convention the project already uses; don't invent a new top-level structure.
2. **One command to run.** Whatever the project's existing task runner supports — `pnpm <name>`, `python <path>`, `bun <path>`, etc. The user must be able to start it without thinking.
3. **No persistence by default.** State lives in memory. Persistence is the thing the prototype is _checking_, not something it should depend on. If the question explicitly involves a database, hit a scratch DB or a local file with a clear "PROTOTYPE — wipe me" name.
4. **Skip production hardening.** No tests of the prototype itself, no error handling beyond what makes the prototype _runnable_, no abstractions. The point is to learn something fast. For UI, this doesn't exempt the design rules — see [UI.md](UI.md).
5. **Surface the state.** After every action (logic) or on every variant switch (UI), print or render the full relevant state so the user can see what changed.
6. **Keep the code on its own branch.** Work on `prototype/<topic>`, in a new worktree, from the start. It never merges: the real version is built separately. Push it when the question is answered.
7. **Record the answer on the prototype's issue**: the question, the verdict and a link to the branch. If it has no issue, create one, and close it once it's answered. A spec that builds on the answer links to it. `docs/agents/specs/issue-tracker.md` says how.

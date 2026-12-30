---
name: design-feature
description: Think a problem and its design through with the user, one step at a time.
disable-model-invocation: true
---

Think a problem and its design through with the user, one **step** at a time: a single idea, in whatever detail it takes to judge it, agreed before you move to the next.

Before the first step, read `docs/agents/feature-design.md`, which says what a design has to account for in this repo, and `docs/agents/domain.md`, which you follow throughout: challenge terms, and record terms and decisions as they're settled. Make any file changes on a branch in a worktree from the latest `origin/main`.

## The problem

Agree what happens today and what must change before discussing solutions. Present the starting point in a clear way, using ASCII diagrams or examples when appropriate.

## The design

Start from the simplest design that could work and walk real examples through it, production failures included. Add to it only when an example breaks it. Weigh each addition by `docs/agents/managing-complexity.md`.

Spend steps on **load-bearing** decisions, where a different answer would change the design. Work down from the root: the decision the others depend on. Set the other details aside.

## In every step

- Check each claim against the code and docs before relying on it.
- Show the design you're proposing, in whatever form makes it easiest to discuss: an ASCII diagram, the data model, or abridged pseudocode close to the target language, in fenced Markdown code blocks or diffs. Focus on interfaces, and show only what the step needs. We can discuss implementation details, like a specific library or algorithm when relevant.

## Managing complexity

- A future need counts only when we're sure to have it and it would be significantly cheaper to add now than later; otherwise leave it out and say so.

## Done

Every example walks through the design without breaking it, and every load-bearing decision is agreed. End with a summary of the design and the details set aside.

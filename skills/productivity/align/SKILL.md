---
name: align
description: Reach a shared understanding of any topic with the user, one step at a time.
disable-model-invocation: true
---

Reach a shared understanding with the user, one **step** at a time: a single idea, in whatever detail it takes to judge it, agreed before you move to the next.

Where the repo has them, follow `docs/agents/domain.md` throughout, recording terms and decisions as they're settled, and when the topic is a feature, cover what `docs/agents/feature-design.md` asks. Make any file changes on a branch in a worktree from the latest `origin/main`.

## The problem

Agree what happens today and what must change before discussing solutions. If framing the problem is all the user wanted, stop there.

## The answer

Start from the simplest answer that could work and walk real examples through it. Add to it only when an example breaks it. For something we'll build, weigh each addition by `docs/agents/managing-complexity.md`.

Spend steps on **load-bearing** decisions, where a different choice would change the answer. Work down from the root: the decision the others depend on. Set the other details aside.

## In every step

- Check each claim against the code and docs before relying on it.
- When there are several options, recommend one and say why.
- Show what you're proposing in whatever form makes it easiest to discuss: an example, a table, an ASCII diagram, a data model, or abridged pseudocode close to the target language. For code, focus on interfaces. Show only what the step needs.

## Done

The examples hold and every load-bearing decision is agreed. End with a summary of what was agreed and the details set aside.

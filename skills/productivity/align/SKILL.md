---
name: align
description: Reach a shared understanding of any topic with the user, one step at a time.
disable-model-invocation: true
---

Reach a shared understanding with the user, one **step** at a time: a single idea, in whatever detail it takes to judge it, agreed before you move to the next.

The checkout you start in is often far behind. Before reading any code or docs, fetch `origin` and move into a worktree at the latest `origin/main`, or at the branch the topic is about. Read everything from there, and make any file changes there on a branch.

## What to read

Before the first step, read the docs that fit the topic, where the repo has them. If the topic turns into another kind, read that kind's docs then.

| Aligning on | Read | For |
| --- | --- | --- |
| Anything | `docs/agents/domain.md` | The project's terms and decisions. Follow it throughout, recording new ones as they're settled. |
| Anything | `docs/agents/managing-complexity.md` | Whether an addition is worth its cost. |
| Anything | `docs/agents/uncertainty.md` | What to do about decisions we're not sure of. |
| Anything | `docs/agents/communication/showing-ideas.md` | How to show an idea in text, and how it will render. |
| A feature | `docs/agents/engineering/feature-design.md` | What the design has to cover. |

## The root

Start from the root: the idea everything else follows from. If it changed, the rest would have to be rethought. Find it from first principles: what has to be true here, whatever we do today? When something needs to change, the root is usually the problem: what happens today, and why that isn't good enough.

Agree the root before discussing solutions. If that's all the user wanted, stop there.

## The answer

Start from the simplest answer that could work and walk real examples through it. Add to it only when an example breaks it.

Spend steps on **load-bearing** decisions, where a different choice would change the answer. Work down from the root, each step building only on what's already agreed. Set the other details aside.

## In every step

- Check each claim against the code and docs before relying on it.
- When there are several options, recommend one and say why.
- Show what you're proposing, and only what the step needs. For code, focus on interfaces.

## Done

The examples hold and every load-bearing decision is agreed. End with a summary of what was agreed, the hypotheses worth verifying and the details set aside.

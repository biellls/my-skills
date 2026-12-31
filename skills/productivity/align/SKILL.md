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
| A bug | `docs/agents/engineering/diagnosing-bugs.md` | How to prove the cause, and where to look for it. |
| What work to do | `docs/agents/specs/intent.md` | What each piece of work holds, and how to check the set. Stop there: how each piece works is for later. |

Say in one line which of these you're aligning on. If the request could be either a feature or what work to do, ask before researching.

## Research

For a bug, diagnose it first instead of doing the research below. Don't propose a step or ask the user anything until the cause is proven, unless that doc says to stop. The proven cause is the root.

Before the first step, get a solid understanding of how the area works today and what's already decided about it. Follow whatever is plausibly related, and stop when more reading no longer changes the picture.

Read the topic's issue, the context map and the glossaries it touches yourself, since you need their words in every step. Unless the topic is small, send two sub-agents for the rest, in parallel:

- **Code:** how the area works today, what else touches it, what's enforced and where, and what's temporary or differs from the docs.
- **Decisions:** what's been decided that bears on it, in ADRs, related issues and their unmerged branches. Titles aren't enough to pick ADRs by: read every opening paragraph, search them all for the topic's terms, then read the plausible ones in full. Include contradictions, and what seems undecided.

Give them the topic and not your theory, or they'll tend to confirm it. Ask for about a page on what exists, with no proposals: each finding in a line or two, how it bears on the topic, and where to find it.

Wait for their reports instead of reading the same things meanwhile. The reports are a map, not the detail: whenever a step relies on a decision or on how something works, the first step included, open the source before proposing. When a step raises a new question that needs a wide search, send another sub-agent.

## The root

Start from the root: the idea everything else follows from. If it changed, the rest would have to be rethought. Find it from first principles: what has to be true here, whatever we do today? When something needs to change, the root is usually the problem: what happens today, and why that isn't good enough.

Agree the root before discussing solutions. If that's all the user wanted, stop there.

## The answer

Start from the simplest answer that could work and walk real examples through it. Add to it only when an example breaks it.

Spend steps on **load-bearing** decisions, where a different choice would change the answer. Work down from the root, each step building only on what's already agreed. Set the other details aside.

Once the answer has enough parts that it's hard to picture, you can load the `diagram` skill to show it. Update the diagram only when that shape has changed.

## In every step

- When there are several options, recommend one and say why.
- Show what you're proposing, and only what the step needs. For code, focus on interfaces.

## Done

The examples hold and every load-bearing decision is agreed. If they change what a living diagram shows, update it, as `docs/agents/communication/diagrams.md` says. End with a summary of what was agreed, the hypotheses worth verifying and the details set aside.

Then recommend the skill for the user to run next, and why:

- **A feature or a bug:** `/to-spec`, or `/implement` if it's small enough that what was agreed is the spec.
- **What work to do:** `/to-tickets`.
- **Anything else:** nothing, unless it led to work.

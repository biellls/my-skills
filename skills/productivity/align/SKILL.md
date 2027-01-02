---
name: align
description: Reach a shared understanding of any topic with the user, one step at a time.
disable-model-invocation: true
---

Reach a shared understanding with the user, one **step** at a time: a single idea, in whatever detail it takes to judge it, agreed before you move to the next.

The checkout you start in is often far behind. Before reading any code or docs, fetch `origin` and move into a worktree at the latest `origin/main`, or at the branch the topic is about. Read everything from there, and make any file changes there on a branch.

## What to read

Before the first step, read the docs that fit the topic, where the repo has them. If the topic turns into another kind, read that kind's docs then. Where a doc gives its own order of what to settle, follow that instead of the steps below.

| Aligning on | Read | For |
| --- | --- | --- |
| Anything | `docs/agents/domain.md` | The project's terms and decisions. Follow it throughout, recording new ones as they're settled. |
| Anything | `docs/agents/managing-complexity.md` | Whether an addition is worth its cost. |
| Anything | `docs/agents/uncertainty.md` | What to do about decisions we're not sure of. |
| Anything | `docs/agents/communication/showing-ideas.md` | How to show an idea in text, and how it will render. |
| A feature | `docs/agents/engineering/feature-design.md` | What the design has to cover. |
| A bug | `docs/agents/engineering/diagnosing-bugs.md` | How to prove the cause, and where to look for it. |
| A series of animated videos, or one video | `docs/agents/animation.md` | What to settle, in what order, and where to write it. |
| What work to do | `docs/agents/specs/intent.md` | What each piece of work holds, and how to check the set. Stop there: how each piece works is for later. |

Say in one line which of these you're aligning on. If the request could be either a feature or what work to do, ask first.

## The purpose

The first step explains what we're trying to achieve and why, so that someone who hasn't thought about the topic for weeks could follow it and disagree. Say what happens today, why that isn't good enough, what will be possible once this is done, and what it leaves out if that could be mistaken. Write it as connected prose, usually two or three short paragraphs: as long as it takes to understand, and no longer. Think it through from first principles, but give the conclusion and not the derivation. How we'll do it comes later.

Read only what you need for it: the topic's issue and any it belongs to, the context map and the glossaries it touches. If it depends on a fact, look that up yourself. Don't send sub-agents yet: the purpose often changes here, and their work would be wasted.

Check these before proposing it. If one fails, propose a different purpose instead:

- **Is it needed now?** What would go wrong without it, and when?
- **Is it one piece of work?** If it's several, propose the split and which to align on first.

If the purpose is all the user wanted, stop there.

For a bug, diagnose it first. Don't propose a step or ask the user anything until the cause is proven, unless that doc says to stop. The proven cause is the why, and you can skip the research below.

## Research

Once the purpose is agreed, get a solid understanding of how the area works today and what's already decided about it. Follow whatever is plausibly related, and stop when more reading no longer changes the picture.

For a video or a series, read `SERIES.md`, the sheets and notes it would use, and the stories of past videos yourself, and skip the sub-agents. Otherwise, unless the topic is small, send two sub-agents, in parallel:

- **Code:** how the area works today, what else touches it, what's enforced and where, and what's temporary or differs from the docs.
- **Decisions:** what's been decided that bears on it, in ADRs, related issues and their unmerged branches. Titles aren't enough to pick ADRs by: read every opening paragraph, search them all for the topic's terms, then read the plausible ones in full. Include contradictions, and what seems undecided.

Give them the agreed purpose and not your theory of the solution, or they'll tend to confirm it. Ask for about a page on what exists, with no proposals: each finding in a line or two, how it bears on the topic, and where to find it.

Wait for their reports instead of reading the same things meanwhile. The reports are a map, not the detail: whenever a step relies on a decision or on how something works, open the source before proposing. When a step raises a new question that needs a wide search, send another sub-agent.

If the research shows the purpose is wrong, say so and agree it again before going on.

## The starting proposal

The next step is the simplest version of the whole solution that could work: what we'd do, and how it differs from what's already decided. It's a rough outline of the whole, which the later steps make more concrete.

Each later step takes one part of it and settles a **load-bearing** decision, where a different choice would change the solution. Take the most important first, building only on what's already agreed. If a detail shows the outline is wrong, change the outline. Set the other details aside.

Once the proposal has enough parts that it's hard to picture, you can load the `diagram` skill to show it. Update the diagram only when that shape has changed.

## Examples

- **To show what something looks like**, such as a query or a few rows: use one when the user asks, or when the proposal is hard to picture without it.
- **To test whether the proposal holds:** walk real cases through it before you write, and keep them to yourself. Add to the proposal only when a case breaks it. Mention a case only if it changes the proposal or needs the user's decision, and never list the ones you tried.

## In every step

- Open with what you propose and how it differs from what's already agreed, by the names the user knows. The reasons come after.
- When there are several options, recommend one and say why.
- Show what you're proposing, and only what the step needs. For code, focus on interfaces.

## Done

The proposal holds and every load-bearing decision is agreed. If they change what a living diagram shows, update it, as `docs/agents/communication/diagrams.md` says. End with a summary of what was agreed, the hypotheses worth verifying and the details set aside.

Then recommend the skill for the user to run next, and why:

- **A feature or a bug:** `/to-spec`, or `/implement` if it's small enough that what was agreed is the spec.
- **What work to do:** `/to-tickets`.
- **A video:** write and commit its `story.md`, then recommend `/animate`, in this conversation or a new one.
- **A series:** write and commit `SERIES.md`, then recommend `/align` on its first video. Say the branch has to be merged first, unless they carry on from it.
- **Anything else:** nothing, unless it led to work.

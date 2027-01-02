---
name: align
description: Reach a shared understanding of any topic with the user, one step at a time.
disable-model-invocation: true
---

Reach a shared understanding with the user, one **step** at a time: a single idea, agreed before the next.

Work from the latest code: fetch, and use a worktree at `origin/main`, or at the topic's branch with `origin/main` merged in.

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

Say in one line which of these you're aligning on. If the request could be either a feature or what work to do, ask first.

## Steps

1. **The purpose.** What we want to achieve and why, in prose that someone who hasn't thought about it for weeks could follow and disagree with. Question whether it's needed now, and whether it's one piece of work. Read only the issue and its parent, with their comments, and the glossaries for this. For a bug, prove the cause first.
2. **Research.** Send sub-agents to find out how the area works today and what's already decided about it. Give them the purpose, not your theory.
3. **The starting proposal.** The simplest version of the whole solution that could work.
4. **From proposal to design.** Each step brings us closer to a design we both agree on, from the architecture down to the implementation. Start with what's most likely to change the rest, and go as deep as the issue needs.

## Throughout

- Open with what you propose, recommend one option, and show only what's needed to judge it.
- Reserve your context for the conversation, in every step: hand searching, long reading and prototyping to sub-agents. DO NOT explore the code, go through other issues, open file after file or build prototypes yourself, even when it looks quick. Delegate it to sub-agents instead, to preserve your context.
- When the answer could change what we agree, prototype it: one question, and just enough building to answer it.
- Before proposing something, read the passage it rests on and check that it holds for a few real cases. Mention a case only if it changes the proposal.

## Done

Summarise what was agreed, what's worth verifying and what was set aside. Update any living diagram it changes. Then recommend `/to-spec`, `/to-tickets` for a set of work, or `/implement` if it's small.

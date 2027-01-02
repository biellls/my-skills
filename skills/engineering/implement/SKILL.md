---
name: implement
description: Implement a piece of work from a spec, a set of tickets or a fix agreed in the conversation, then review it and try it.
disable-model-invocation: true
---

Implement the work in the spec or tickets the user points to, or the fix agreed in this conversation, then review it and try it. An agreed fix is its own spec: sub-agents haven't seen the conversation, so give them the cause and what was agreed.

## Read first

- `docs/agents/engineering/codebase-design.md` and `docs/agents/engineering/testing.md`: how to build and test.
- `docs/agents/domain.md`: the project's terms and decisions.
- `docs/agents/uncertainty.md`: what to do about decisions we're not sure of.
- `docs/agents/engineering/standards.md`, if the repo has it: its code rules, and any file they name for the kind of change.
- `docs/agents/engineering/python.md` for Python, and `docs/agents/engineering/frontend-design.md` for UI.
- `docs/agents/engineering/diagnosing-bugs.md`, when the work fixes a bug.
- `docs/agents/specs/issue-tracker.md`, when the work comes from tickets.
- `docs/agents/communication/diagrams.md`, if the repo has it: keeping its living diagrams true.

Tell the sub-agents that build to read the same docs.

## Start

Work in a new git worktree, on a branch from the latest `origin/<default-branch>`. If the tickets name a **Starting branch**, or this conversation agreed the work on a branch of its own, start from that instead, and bring it up to date with the default branch before changing code.

When the work comes from tickets, move the parent Issue to **In progress** before changing code.

If the work rests on a `Working hypothesis` that has an issue still open, tell the user which, and carry on unless they'd rather check first.

## Build

With several slices, give each to a background sub-agent, blockers first, to keep your own context clear. Point it to its ticket, the spec and the docs instead of repeating them.

- **The spec's design is a guide.** Where part of it doesn't make sense in the code, do what does and keep going. Have sub-agents report where they deviated and why.
- **Close each Sub-issue as soon as its slice is committed with its tests passing**, never for failed or partial work. Don't wait for the review or for checks by hand: note any check still to do on the parent, which stays open.
- **When a step needs something only the user can do** (sign-ups, dashboards, credentials), load the `walkthrough` skill. Sub-agents can't talk to the user, so have them report the step for you to walk. Close a walkthrough Sub-issue only once its checks pass.

Run typechecking and the affected tests as you go, and the full suite once at the end. Commit the work before the review.

## Review

Start two fresh sub-agents in parallel, each with the command for the branch's diff. They only report.

- **Spec:** what's missing, wrong, or wasn't asked for, quoting the spec.
- **Standards:** where the change breaks the docs above or the repo's other documented standards.

A finding is a claim to evaluate, not an order. Whoever acts on it fixes what they agree with and says why they declined the rest.

Repeat with fresh reviewers until only nitpicks are left, five rounds at most. Don't ask the user about the number of rounds or bring it up.

## Try it in the browser

If the change touches the UI, start a fresh sub-agent once the review is done. It runs the app and uses what was built as the user would, with Playwright, taking screenshots and looking at them. It reports:

- what doesn't work or doesn't match the spec
- where the layout, alignment or hierarchy differs from the prototype's screenshots, if the spec links any. Not pixels: the data will differ.
- what looks wrong, or breaks `docs/agents/engineering/frontend-design.md`

Nothing it does may reach the real world, such as sending an email.

Fix what you agree with, and have the affected screens checked again.

## Finish

If what you built changes what a living diagram shows, or it has "planned" parts you built, update it.

Commit the fixes, with the tests passing. Tell the user where you deviated from the spec, which findings you declined, what you moved behind disclosure, and where the screenshots are.

End by saying whether the work is ready for a PR. If it isn't, say what's left, including anything that couldn't be checked. If it's ready and there's something to try by hand, recommend the user run `/uat` first. Leave opening the PR to the user.

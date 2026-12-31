---
name: to-tickets
description: Publish the work we've agreed in this conversation to the issue tracker.
disable-model-invocation: true
---

Publish the work agreed in this conversation, or in a reference the user passes (a draft path, an issue URL), to the issue tracker. This skill publishes; it doesn't shape. Don't interview the user or make new decisions.

Read `docs/agents/specs/issue-tracker.md` first: how this repo creates, links and labels tickets.

## Publish the branch

If the conversation changed domain docs (`CONTEXT.md`, `CONTEXT-MAP.md` or ADRs) or living diagrams on a branch, or the spec names a map's branch that isn't merged yet, check the changes are committed, push the branch to `origin` and set its upstream before publishing the tickets. Add a **Starting branch** reference to every Issue and Sub-issue that depends on those changes, naming the remote branch and saying that implementation must start from it. Include it even when the parent Issue already links the branch: each ticket has to make sense on its own.

If there's no such branch, leave the reference out. Implementation then starts from the latest remote default branch.

## Publish what was agreed

Publish the parts that were agreed, and don't add missing ones.

- **Intent only** (`docs/agents/specs/intent.md`): one **Issue** per piece of work, with any `blocked-by` edges between them.
- **Functional description** (`docs/agents/specs/functional-issues.md`): one **Issue** carrying it.
- **Technical spec** (`docs/agents/specs/technical.md`): attached to the Issue, stored where `issue-tracker.md` directs.
- **Implementation slices** (`docs/agents/specs/implementation-slices.md`): **Sub-issues** of the Issue, wired with the tracker's native blocking relationship.
- **Hypotheses worth verifying:** one hypothesis issue each, as `issue-tracker.md` describes, unless it already has one. Link it from the note in the Issue or spec.

## How to publish

- Publish in dependency order, blockers first, so blocking edges can reference real identifiers.
- Label agent-grabbable work `ready-for-agent` and walkthrough slices `ready-for-human`, unless told otherwise. An Issue published without its technical spec gets `needs-definition` instead. Swap that for `ready-for-agent` when its spec is published.
- If the project has sprints and the user hasn't said where the tickets go, put every new Issue and Sub-issue in the current sprint.
- If the work already has an Issue, update it instead of creating another. Don't close it, and leave its parent alone.
- Avoid file paths and implementation code in issue bodies: they go stale. A spec keeps its agreed public interfaces and prototype snippets, per `docs/agents/specs/technical.md`.

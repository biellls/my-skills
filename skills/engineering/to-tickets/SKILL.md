---
name: to-tickets
description: Publish the work we've agreed to the issue tracker, or turn a finished map or a list of ideas into tickets.
disable-model-invocation: true
---

Publish the work agreed in this conversation, or in a reference the user passes (a draft path, an issue URL), to the issue tracker. Publish only what the user has agreed, and don't make new decisions about it. The one thing you may need to work out is which tickets there should be: if that isn't agreed yet, [draft the set](#draft-the-set) first.

Read `docs/agents/specs/issue-tracker.md` first: how this repo creates, links and labels tickets.

## Draft the set

Skip this when it's already agreed which tickets there should be, as it is with a spec, a single piece of work or a set agreed in `/align`.

Otherwise, work it out from the conversation, or from the map, issue or list of ideas the user passes. Read `docs/agents/specs/intent.md`, `docs/agents/domain.md` and `docs/agents/uncertainty.md`, and search the tracker for issues that already cover any of it. Stay at intent level: the details wait for `/to-spec`, when a piece is about to be built.

Check the set as `intent.md` says, then show all of it at once, in order, saying which pieces are new and which update an existing issue. Say where you were unsure, and revise it with the user. Publish once they agree.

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

## Done

Link what you published, then recommend what the user runs next, in a new session, since the tickets now hold everything it needs:

- **With a spec:** `/implement #<issue>`.
- **Without one:** `/align #<issue>` on the first unblocked Issue, or `/to-spec #<issue>` if how it works is already decided, as after a finished map.

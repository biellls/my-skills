---
name: to-spec
description: Turn what we've agreed, in this conversation, an issue or a finished map, into a spec an agent can implement from.
disable-model-invocation: true
---

Turn what was agreed in this conversation, or in an issue or finished map the user passes, into a spec: a functional description, a technical spec and, when the work needs splitting, implementation slices. The reader is an implementation agent that hasn't seen the conversation.

## Read first

- `docs/agents/specs/functional-issues.md`, `docs/agents/specs/technical.md` and `docs/agents/specs/implementation-slices.md`: what each part holds.
- `docs/agents/domain.md`: the project's terms and decisions.
- `docs/agents/uncertainty.md`: what to do about decisions we're not sure of.
- `docs/agents/communication/grilling.md`: how to ask what's still open.

## Start from what's decided

From an issue or a map, read the decisions it links and carry them over without reopening them. Work from the map branch if its Notes name one that isn't merged yet, and name it as the **Starting branch** in the spec. If something big is still open, say so rather than settling it here.

## Settle what's open

Draft the spec from what was agreed, checking the code as you go. Leave out the implementation slices when there would be only one. Drafting shows what was never settled, often details nobody has brought up yet.

Grill the user on those before presenting anything. They'll rarely review the spec, so the questions are where they get their say: never bury a decision they'd want to make in the spec. If nothing is open, ask nothing.

## Present the spec

Once nothing is open, present the whole spec in the conversation. Don't save or publish it. Point out anything that departs from what was agreed, and list the hypotheses worth verifying that don't have an issue yet.

---
name: to-spec
description: Turn what we've agreed in this conversation into a spec an agent can implement from.
disable-model-invocation: true
---

Turn what was agreed in this conversation into a spec: a functional description, a technical spec and implementation slices. The reader is an implementation agent that hasn't seen the conversation.

## Read first

- `docs/agents/functional-issues.md`, `docs/agents/technical.md` and `docs/agents/implementation-slices.md`: what each part holds.
- `docs/agents/domain.md`: the project's terms and decisions.
- `docs/agents/grilling.md`: how to ask what's still open.

## Settle what's open

Draft all three parts from what was agreed, checking the code as you go. Drafting shows what was never settled, often details nobody has brought up yet.

Grill the user on those before presenting anything. They'll rarely review the spec, so the questions are where they get their say: never bury a decision they'd want to make in the spec. If nothing is open, ask nothing.

## Present the spec

Once nothing is open, present all three parts in the conversation. Don't save or publish them. Point out anything that departs from what was agreed.

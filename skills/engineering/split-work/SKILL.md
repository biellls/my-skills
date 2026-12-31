---
name: split-work
description: Split what we've agreed, or a finished map, into pieces of work.
disable-model-invocation: true
---

Split what was agreed in this conversation, or in a map or issue the user passes, into pieces of work. Each should deliver something on its own, and be ready to specify when its turn comes.

## Read first

- `docs/agents/specs/intent.md`: what each piece holds. Stay at that altitude: the details wait for `/to-spec`, when a piece is about to be built.
- `docs/agents/domain.md`: the project's terms and decisions.
- `docs/agents/uncertainty.md`: what to do about decisions we're not sure of.
- `docs/agents/specs/issue-tracker.md`: how to find the existing issues. Build on those rather than adding new ones.

## Draft the whole set

Then check it as a whole:

- **Missing:** does everything that was agreed belong to a piece?
- **Size:** is one really several, or are two really one?
- **Overlap:** does a piece repeat another, or an existing issue?
- **Order:** which must come first, and which is worth having soonest?

## Present it

Show the whole set at once, in order. Say where you were unsure, and revise it with the user until it's agreed. Don't publish anything: that's `/to-tickets`.

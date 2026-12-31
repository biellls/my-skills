# Feature design

What a feature's design has to account for in this repo. Only the points the feature raises need discussing.

## Read first

- [`domain.md`](../domain.md): which glossaries and ADRs apply.
- [`codebase-design.md`](./codebase-design.md): what makes a design good.
- [`python.md`](./python.md): how that applies in Python. _(Drop if the repo has no Python.)_
- _(Link the repo's architecture overview, chosen technologies, data models and modelling conventions, where they exist.)_

## What a design answers

- **Outcome:** who it's for, what they can do afterwards, and what it leaves out.
- **Placement:** which module or layer owns each new concept. _(Name the repo's layers and link the rule for choosing between them, if it has one.)_
- **Data:** what is stored, and what must always be true of it.
- **Interfaces:** the public interfaces of the modules it adds or changes, and what crosses between them.
- **Access:** who may do it and see it.
- **Failure:** what can go wrong in production, what the user sees and how it recovers.
- **Testing:** the interfaces it's tested at, existing ones where possible.
- **New dependencies:** any library or provider it adds, and why what the repo has won't do.

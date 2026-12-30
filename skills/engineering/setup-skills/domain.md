# Domain

The words this project uses and the decisions behind it. Read them before exploring; update them as the model changes.

## Where things live

_(Keep the layout this repo uses.)_

- **Glossary:** `CONTEXT.md` at the root. _(Or: `CONTEXT-MAP.md` lists the contexts, where each `CONTEXT.md` lives and how they relate. Read the ones the topic touches. A shared term is defined once, in the context whose behaviour gives it its meaning; the others link to it.)_
- **Decisions:** `docs/adr/NNNN-slug.md`. _(Or: also `docs/adr/` within a context, for decisions only it is bound by.)_

If one is missing, carry on, and create it when there's something to put in it.

## Using the model

- Name things with the glossary's terms, never the ones under _Avoid_. If a concept is missing, either you're inventing language or there's a gap to fill.
- When something contradicts an ADR, say so once, then weigh it on its merits. If the user goes ahead, offer to update or supersede the ADR.

## Changing the model

- **Challenge conflicts.** "The glossary defines cancellation as X, but you seem to mean Y. Which is it?"
- **Sharpen vague terms.** "By account, do you mean the Customer or the User?"
- **Probe boundaries** with invented edge cases that force a precise answer.
- **Compare with the code.** "The code cancels whole Orders, but you said partial cancellation is possible. Which is right?"
- **Write a term down as soon as it's settled**, not in a batch at the end.

## Glossary entries

```md
**Order**:
What it is, in one or two sentences.
_Avoid_: Purchase, transaction
```

Pick one word per concept and list the others under _Avoid_. Include only terms specific to this project, and no implementation details.

## ADRs

When a decision is agreed, offer an ADR if it's hard to reverse, surprising without context, and a real trade-off between alternatives. Write it then, while the reasons and rejected alternatives are fresh.

```md
# Short title of the decision

One to three sentences: the context, what we decided, and why.
```

Add the options considered or the consequences only when they're worth remembering.

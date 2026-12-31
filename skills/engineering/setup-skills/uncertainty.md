# Uncertainty

Most decisions are working hypotheses: the best choice on what we know today. Make them and keep moving. Never wait for someone to confirm one, and never present one as more certain than it is.

## What a doubt deserves

Two questions decide it:

- **How sure are we that the decision is right?**
- **How bad is it if it's wrong?** It's bad if it would be hard to change, or if it would do serious harm, especially harm nobody would notice.

|                 | Not very bad if wrong | Very bad if wrong                      |
| --------------- | --------------------- | -------------------------------------- |
| **Fairly sure** | Just decide           | Decide and record                      |
| **Unsure**      | Just decide           | Decide, record and recommend verifying |

Before recording a doubt, try to make it smaller:

- **Look it up.** Code, data, documents and public sources may settle it.
- **Make being wrong cheaper.** A setting, or keeping data we couldn't recover later, may be enough. The fix has to be worth its own cost.

These aren't doubts:

- **A question no decision rests on.** Leave it out.
- **A value to fill in**, such as a percentage or a list of reasons. Collect those in an ordinary ticket for setting up the customer.

## Where it goes

- **Record** it beside what it affects, in the doc, ADR, ticket, spec or code, as `Working hypothesis: <what we assume>`. Always use those words, so a search finds them all.
- **Recommend verifying** by also opening a hypothesis issue, linked from that note. See `docs/agents/specs/issue-tracker.md`.

## Following up

- **Before building something that would make a hypothesis hard to change**, tell the user it's still unverified. Carry on unless they'd rather check first.
- **When you learn more**, from an answer, a test or real use, update the note and the issue. If the decision was wrong, open a ticket for changing it and what was built on it.

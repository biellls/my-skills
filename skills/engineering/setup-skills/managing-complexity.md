# Managing complexity

Complexity is an ongoing cost. It's worth paying when the benefits outweigh the extra effort to understand, maintain and change the system. This applies to anything we have to live with: code, a process, a document, a skill.

As the system grows, a small change should still require understanding only a small part of it.

## Where complexity earns its keep

Complexity accumulates through individually reasonable decisions.

- **Scope.** A useful feature can wait. The case for building it now is stronger when waiting would make it expensive to add later.
- **Safeguards.** A rare double charge warrants protection. A lost display preference is easy to fix. The consequences matter as much as the odds.
- **Design.** Enforcing a rule in one place frees every caller from having to remember it. Deleting that code would spread the complexity.

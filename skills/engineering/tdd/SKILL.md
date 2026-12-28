---
name: tdd
description: Test-driven development. Use when the user wants to build features or fix bugs test-first, mentions "red-green-refactor", or wants unit or integration tests.
---

# Test-Driven Development

TDD is the red → green loop. This skill is the reference that makes that loop produce tests worth keeping: what a good test is, where tests go, the anti-patterns, and the rules of the loop. Every section applies on every cycle — consult them before and during the loop, not after.

When exploring the codebase, read the domain glossary — the root `CONTEXT.md`, or in a multi-context repo the `CONTEXT.md` of each context relevant to the area, found via the root `CONTEXT-MAP.md` — if it exists, so test names and interface vocabulary match the project's domain language, and respect ADRs in the area you're touching.

Read `docs/agents/project-lifecycle.md` if present. Use the **Project development stage** as context for testing trade-offs: prototype learning speed, beta core behaviour and explicit invariants, or stable regression/error-mode protection. It is not a decision rule.

## What a good test is

Tests verify behavior through public interfaces, not implementation details. Code can change entirely; tests shouldn't. A good test reads like a specification — "user can checkout with valid cart" tells you exactly what capability exists — and survives refactors because it doesn't care about internal structure.

See [tests.md](tests.md) for examples and [mocking.md](mocking.md) for mocking guidelines.

## Seams — where tests go

A **seam** is the public boundary you test at: the interface where you observe behavior without reaching inside. Tests live at seams, never against internals.

**Unit tests show that a module does its job.** Test each module thoroughly through its public interface.

**Integration tests show that the modules work together to deliver the feature.** Test what only appears when they are combined, and don't re-test each module's logic through them.

Derive the tests from the spec; don't ask the user to confirm them. When behavior changes, update its tests instead of adding new ones beside them.

Tests must not have real-world effects, such as charging a card or printing a receipt. Run a local version of an external system where there is one, and a fake otherwise.

## Anti-patterns

- **Implementation-coupled** — mocks internal collaborators, tests private methods, or verifies through a side channel (querying the database instead of using the interface). The tell: the test breaks when you refactor but behavior hasn't changed.
- **Tautological** — the assertion recomputes the expected value the way the code does (`assert add(a, b) == a + b`, a snapshot derived by hand the same way, a constant asserted equal to itself), so it passes by construction and can never disagree with the code. Expected values must come from an independent source of truth — a known-good literal, a worked example, the spec.
- **Horizontal slicing** — writing all tests first, then all implementation. Bulk tests verify _imagined_ behavior: you test the _shape_ of things rather than user-facing behavior, the tests go insensitive to real changes, and you commit to test structure before understanding the implementation. Work in **vertical slices** instead — one test → one implementation → repeat, each test a **tracer bullet** that responds to what the last cycle taught you.

## Rules of the loop

- **Red before green.** Write the failing test first, then only enough code to pass it. Don't anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation per cycle.
- **Refactoring is not part of the loop.** It belongs to the review stage (see the `code-review` skill), not the red → green implementation cycle.

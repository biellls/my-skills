# Technical

How this repo shapes work at the **technical** altitude — the implementation decisions a competent agent needs before writing code.

The technical altitude's artifact is the **spec**. Functional value already lives on the Issue (see [functional-issues.md](./functional-issues.md)); the spec adds the technical layer on top — a testable **Requirements** contract plus the seams, decisions, and test strategy that satisfy it. It is requirements and decisions in prose, plus the agreed public interfaces as abridged code. Those guide the implementer, who may deviate when the code shows a better way and says so. Aim for the depth a competent builder could implement and test against without reopening the design; a spec that is only seams and a couple of bullets is under-shaped.

## Read first

- [`codebase-design.md`](./codebase-design.md): what makes a design good.
- [`testing.md`](./testing.md): what makes a good test, and where tests go.
- [`python.md`](./python.md): how the design principles apply in Python. _(Drop if the repo has no Python.)_

## Storage

Where the spec lives.

**Default:** a spec document attached to or linked from the Issue in the issue tracker.

**This repo uses:** _(record the choice if different.)_

## Default house shape

Use this shape unless the repo records a deliberate override below:

```md
## Requirements

Grouped, stable-ID, testable requirements — each suitable as the basis for one or more acceptance/TDD tests, and traceable to the functional altitude via `Derived from: US-*, AC-*` where it flows from one. These are the technical contract, not restated user stories. Only include groups that have requirements; omit empty sections.

### Functional requirements

FR-1. Observable product/system behaviour the implementation must exhibit.
Derived from: US-1, AC-1

### Authorization requirements

AR-1. Permission, access-control, privacy, or tenant-boundary behaviour.
Derived from: AC-2

### Technical requirements

TR-1. Internal/system behaviour needed to satisfy the functional contract (state, concurrency, idempotency, data lifecycle…).

### Integration requirements

IR-1. Behaviour at boundaries between modules, services, external systems, or workflows.

### Non-functional requirements

NFR-1. Performance, reliability, observability, compatibility, migration, or regression constraints.

## Seams

The seams the feature is tested at. Test each module at its public interface, and the feature where its caller enters. Prefer existing seams to new ones.

## Implementation Decisions

The decisions a builder needs to satisfy the Requirements, e.g.:

- Modules built or modified, and the interfaces of those modules
- Libraries used
- Architectural decisions and technical clarifications
- Invariants and error/failure modes to uphold
- Schema changes
- API contracts
- Specific interactions and sequencing

## Testing Decisions

- Which requirement IDs are covered at which seam
- What makes a good test here (test external behaviour, not implementation details)
- Prior art — similar test styles or behaviours already in the codebase

## Out of Scope

Technical work this spec deliberately does not cover.

## Further Notes

Anything else a builder should know, including the current Complexity / Uncertainty rationale if it isn't recorded elsewhere on the Issue.
```

## Rules

- **Hold technical altitude.** Capture how it's built and tested; the what/why already lives at the functional altitude — don't restate it, assume it. The **Requirements** here are the testable technical contract (`FR`/`AR`/`TR`/`IR`/`NFR`), not user stories with technical actors.
- **Requirements are testable and traceable.** Each requirement must be checkable by one or more acceptance/TDD tests, carry a stable ID, and cite the `US-*`/`AC-*` it derives from when it flows from the functional layer. Group by kind; omit empty groups. Vague prose that can't back a test isn't a requirement.
- **Test modules and the feature.** Test each module at its public interface, and the feature where its caller enters. Prefer existing seams to new ones.
- **No file paths or implementation code.** They go stale fast. Include code only where it states a decision more precisely than prose: the public interfaces agreed in shaping (endpoint and operation signatures, schemas), or a prototype snippet, trimmed to the decision-rich part and noting it came from a prototype.
- **Write in `CONTEXT.md` terms.** Use the canonical glossary (in a multi-context repo, the `CONTEXT.md` of the context the work belongs to); a missing concept is a gap to fill, per [domain.md](./domain.md).
- **Respect ADRs.** Cross-check relevant ADRs; don't echo a pattern a later ADR replaced. If a decision contradicts an ADR, surface it.
- **Weight decisions by the project stage.** Read `docs/agents/project-lifecycle.md` if present and use the **Project development stage** as context for how much the spec should invest in defensive handling, error handling, migration/compatibility paths, and test depth — prototype leans toward speed and isolation, stable toward compatibility and regression safety. It is context for trade-offs, not a decision rule.
- **Shaping never publishes.** Producing the spec is alignment — persisting it to the tracker is a separate step.

## Repo-specific overrides

_(Record any house-shape or storage overrides here. Leave blank to use the default.)_

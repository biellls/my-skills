---
name: shape-work
description: Grill the user to shape work by breadth or by depth. Breadth turns a goal, idea pile, or roadmap area into a set of Candidate Issues at intent altitude. Depth grills one idea one altitude at a time, asking whether to continue only after each altitude is aligned, and builds domain docs as it goes. Use when the user wants to plan, discover, or sharpen work before it's published.
disable-model-invocation: true
---

# Shape Work

Grill the user to shape work into agreed form before it's published. This skill **aligns**; it never writes to the tracker. It runs in one of two modes.

**Read current code.** The primary checkout may sit on an old branch far behind `origin`. Before reading any code or docs, fetch `origin` and move into a worktree at the latest `origin/<default-branch>` (or the remote map branch, when a `/wayfinder` map names one). Create it with your harness's native worktree tool where one exists, so the repo's worktree setup (such as copied gitignored files) applies. Shape from there.

Read `docs/agents/altitudes.md` first — it defines the four altitudes (intent, functional, technical, implementation slices) and points at their house shapes (`docs/agents/intent.md`, `docs/agents/functional-issues.md`, `docs/agents/technical.md`, `docs/agents/implementation-slices.md`). Everything below stays inside those altitudes. Also read the domain docs per `docs/agents/domain.md` before shaping, so you use the project's vocabulary.

## Branch domain-document changes

Shape in the conversation unless the work requires modifying domain docs (`CONTEXT.md`, `CONTEXT-MAP.md`, or ADRs). Before the first such edit, create a dedicated branch in the worktree you're shaping from.

If the input is a cleared `/wayfinder` map whose Notes name a **Map branch**, that branch is the shaping branch: check it out in that worktree, bring it up to date with `origin/<default-branch>` per the repo's merge or rebase convention, and carry it to handoff even if shaping adds no further file changes.

Make all domain-document changes in that worktree and commit them before handoff. Preserve the branch name in the aligned output so `/to-tickets` can push and reference it. Do not create a branch when shaping produces no file changes.

## Pick the mode

- **Breadth** — the input is a goal, idea pile, roadmap area, bug cluster, or messy request, and the question is *what work is here*. Produce a set of **Candidate Issues at intent altitude**. Many items, shallow — do NOT deepen any one.
- **Depth** — the input is a single idea and the question is *what exactly is this, and how should it work*. Grill it down one altitude at a time. One item, deep.

If the mode isn't obvious from the request, ask which one — one goal split into many items is breadth; one item sharpened is depth.

## Non-negotiable interaction contract

Shaping is an interview by default, not a synthesis task. Unless the user supplies an already-agreed draft and says to use it, load the `grilling` skill and run its round-by-round loop before presenting any shaped result. A full candidate list, functional description, or set of technical decisions produced from repo context alone is a failure. Exploration informs each recommended answer; it never replaces user confirmation.

While functional or technical shaping is not yet confirmed, your next response is one grilling round, with a recommended answer for each question — not a finished plan. Ask the whole current frontier of questions whose prerequisites are settled, then STOP and wait. The implementation-slices altitude is the exception: derive its proposed breakdown from the already-aligned functional description and technical spec, then ask only for alignment on that breakdown.

**When the input arrives already settled** — an agreed draft, or a body of decisions resolved elsewhere — don't re-derive it: carry those decisions into the house shape, zooming the source for detail instead of asking, and interview only what it genuinely leaves open (commonly the seams). If an open question is big enough that the source should have settled it, the source isn't finished — say so rather than quietly settling it here.

## Breadth mode

Produce a set of **Candidate Issues** at intent altitude, following the house shape in `docs/agents/intent.md`.

1. **Frame it.** State the outcome, problem area, or theme being shaped in one sentence.
2. **Inventory existing work.** Search existing Issues and known drafts for duplicates, siblings, and prerequisites before inventing new work. Prefer `merge-with-existing` / `pull-existing` over a duplicate.
3. **Shape breadth-first.** Load the `grilling` skill and aim its loop at the *breadth* of the set, not depth inside one item. Pressure-test across: **completeness** (what's missing?), **granularity** (which candidates are really several Issues?), **placement** (each candidate's disposition), **overlap** (which duplicate existing Issues?), **sequencing** (which Issue-level dependencies matter now?). Do NOT write functional descriptions, specs, or Sub-issues, and do NOT deepen one candidate to sharpen its Complexity / Uncertainty score.
4. **Capture each candidate's intent-altitude fields** per `docs/agents/intent.md` (title, intent, `Not:`, category, priority, provisional Complexity / Uncertainty, dependencies, disposition).
5. **Present the shaped set** grouped by disposition once the grilling loop has reached shared understanding. Ask for confirmation or edits.

## Depth mode

Grill one idea down through the altitudes, building domain docs as decisions land. This is the stateful, paper-trail-leaving interview — it does everything a plain grilling does *plus* loading the `domain-modeling` skill to keep the glossary and ADRs current.

Do **not** ask the user up front how deep the session should go. Identify the highest altitude already aligned in the supplied material, complete the next altitude, and when presenting it, say that you'll continue to the one after it unless the user says otherwise. If no prior altitude is aligned, functional is the first destination. Never interrupt an altitude to negotiate the eventual stopping point.

1. **Grill to the functional altitude.** Load the `grilling` skill and run it a round of questions at a time, each with a recommended answer, exploring the codebase instead of asking whenever possible. Settle the functional house shape in `docs/agents/functional-issues.md` — the problem, user value, user stories (real actors, `US-*`), scope, acceptance criteria (`AC-*`), boundary. Keep functional altitude: park how/seams/testing under "Open questions for technical definition."
2. **Confirm the completed functional shape, then offer the next altitude.** Incorporate any alignment edits first. Once it is agreed, continue to technical shaping unless the user said to stop.
3. **Load the `domain-modeling` skill and keep it running throughout.** When a term is fuzzy, overloaded, or new, sharpen it and record it in the `CONTEXT.md` of the context that owns it; record hard-to-reverse decisions as ADRs. This is what makes depth mode stateful.
4. **If the user continues, grill to the technical altitude** by resolving the parked questions into a **spec** per `docs/agents/technical.md`. The spec is not just seams — it carries a testable **Requirements** contract (`FR`/`AR`/`TR`/`IR`/`NFR`, each traceable to the functional `US-*`/`AC-*` it derives from) plus the seams to test at (each module at its public interface, and the feature where its caller enters; prefer existing), modules/interfaces touched, invariants and error modes, schema changes, API contracts, and the testing strategy (which requirement IDs are covered at which seam). Grill to the depth a builder could implement and test against without reopening the design — a spec that is only seams and a couple of bullets is under-shaped. Stay in prose and decisions — no file paths or code snippets (a `/prototype` snippet that pins a decision is the only exception). Treat the user as a senior engineer: put the real technical decisions to them — data shape, where logic lives, which interface owns an operation, trade-offs and failure modes — rather than settling them from the repo and asking for sign-off. Exploration grounds your recommended answers; skip explaining the basics.

   Before confirming the spec, always present a **Technical checkpoint** in chat: pseudocode of the changes, written for a senior engineer reviewing the design before any code exists. Show what they would want to check and might push back on, usually data models, interfaces and where operations live, and the important logic. Include an implementation detail only if it carries a decision the user might weigh in on, such as picking one library over another, an algorithm, or a trade-off. Leave out details that just carry out what the spec and tests already pin down. The checkpoint is a review aid, not part of the spec; fold the agreed decisions into the spec's prose. The spec isn't confirmed until the user signs off on the checkpoint.
5. **Confirm the completed technical spec, then offer the next altitude.** Incorporate any alignment edits first. Once it is agreed, continue to implementation slices unless the user said to stop.
6. **If the user continues, derive implementation slices without another grilling pass.** Use the aligned functional description and technical spec together to break the work into **Sub-issues** per `docs/agents/implementation-slices.md`: tracer-bullet vertical slices, each with its blocking edges (expand–contract for wide refactors). Do not ask new discovery or design questions at this altitude. If the breakdown exposes an unresolved functional or technical decision, return to that altitude and finish it rather than grilling at the slice altitude. Present the derived Sub-issues and ask the user only to confirm alignment on their boundaries, granularity, acceptance criteria, and blocking edges; incorporate requested alignment edits directly.
7. **Hand off after any completed altitude.** The aligned work — a functional Issue, an Issue + spec, or an Issue + spec + Sub-issue slices — is ready to publish whenever the user chooses to stop. Do not publish here; that's `/to-tickets`.

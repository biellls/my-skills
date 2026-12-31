---
name: wayfinder
description: Plan a huge chunk of work — more than one agent session can hold — as a shared map of decision tickets on your issue tracker, and resolve them one at a time until the way to the destination is clear.
disable-model-invocation: true
---

A loose idea has arrived — too big for one agent session, and wrapped in fog: the way from here to the **destination** isn't visible yet. Wayfinding is about finding that way, not charging at the destination. This skill charts the way as a **shared map** on the repo's issue tracker, then works its **decision tickets** — questions whose resolution is a decision, not slices of a build to execute — one at a time until the route is clear.

The destination varies per effort, and naming it is the first act of charting — it shapes every ticket. It might be a spec to hand off and iterate on, a decision to lock before planning starts, or a change made in place like a data-structure migration. The map is domain-agnostic — engineering work, course content, whatever fits the shape.

## Read first

- `docs/agents/specs/issue-tracker.md`: where the map and its tickets live, and how to work them.
- `docs/agents/domain.md`: the project's terms and decisions, and how to record new ones.
- `docs/agents/uncertainty.md`: what to do about decisions we're not sure of.
- `docs/agents/communication/grilling.md`: how to ask the user about open decisions.

## Plan, don't do

Wayfinder is **planning** by default: each ticket resolves a decision, and the map is done when the way is clear — nothing left to decide before someone goes and does the thing. The pull to just do the work is usually the signal you've reached the edge of the map and it's time to hand off. An effort can override this in its **Notes** — carrying execution into the map itself — but absent that, produce decisions, not deliverables.

## Refer by name

Every map and ticket is an issue, so it has a **name** — its title. In everything the human reads — narration, the map's Decisions-so-far — refer to it by that name, never by a bare id, number, or slug. A wall of `#42, #43, #44` is illegible; names read at a glance. The id and URL don't vanish — a name wraps its link — but they ride *inside* the name, never stand in for it.

## The Map

The map is a single issue on this repo's issue tracker, labelled `wayfinder:map` — the canonical artifact. Its tickets are child issues of the map.

The map is an **index**, not a store. It lists the decisions made and points at the tickets that hold their detail; a decision lives in exactly one place — its ticket — so the map never restates it, only gists it and links.

**Where the map, its child tickets, blocking, and frontier queries physically live is tracker-specific.** Consult the "Wayfinding" section of `docs/agents/specs/issue-tracker.md` for how _this_ repo expresses them. If the repo doesn't have that doc, ask the user to run `/setup-skills`.

### The map body

The whole map at low resolution, loaded once per session. Open tickets are **not** listed — they are open child issues, found by query.

```markdown
## Destination

<what reaching the end of this map looks like — the spec, decision, or change this effort is finding its way to. One or two lines; every session orients to it before choosing a ticket.>

## Notes

<domain; skills every session should consult; standing preferences for this effort>

<!-- Map branch: `wayfinder/<map-slug>` — added once a session first changes domain docs (CONTEXT.md, CONTEXT-MAP.md, or ADRs); see "Branches and worktrees" -->

## Decisions so far

<!-- the index — one line per closed ticket: enough to judge relevance, then zoom the link for the detail the ticket holds -->

- [<closed ticket title>](link) — <one-line gist of the answer, and the working hypothesis it rests on, if any>

## Not yet specified

<!-- see "Fog of war": in-scope fog you can't ticket yet; graduates as the frontier advances -->

## Out of scope

<!-- see "Out of scope": work ruled beyond the destination; closed, never graduates -->
```

### Tickets

Each ticket is a **child issue** of the map; the tracker's issue id is its identity. Its body is the question, sized to one 100K token agent session:

```markdown
## Question

<the decision or investigation this ticket resolves>
```

Each ticket carries a `wayfinder:<type>` label — one of `research`, `prototype`, `grilling`, `task` (see [Ticket Types](#ticket-types)).

A session **claims** a ticket by assigning it to the dev driving the map, **first**, before any work, so concurrent sessions skip it. That assignee _is_ the claim: an open, unassigned ticket is unclaimed.

Blocking uses the tracker's **native** dependency relationship — essential because it renders the frontier _visually_ in the tracker's own UI, so the human sees what's takeable without opening the map. Only a tracker that lacks native blocking falls back to a body convention. A ticket is **unblocked** when every ticket blocking it is closed; the **frontier** is the open, unblocked, unclaimed children — the edge of the known.

The answer isn't part of the body — it's recorded on resolution (see [Work through the map](#work-through-the-map)). Assets created while resolving a ticket are linked from the issue, not pasted in.

## Branches and worktrees

The map lives on the tracker; file changes never land in the primary checkout, which may sit on an old branch far behind `origin`. Every session works in its own git worktree, entered before reading any code or docs. Before creating one, fetch `origin` and identify the repository's remote default branch (`origin/main` when that is the default); do not base anything on a stale local branch.

- **The map branch.** Decisions that modify domain docs (`CONTEXT.md`, `CONTEXT-MAP.md`, or ADRs) accumulate on one branch per map, `wayfinder/<map-slug>`. The first session that needs such an edit creates it from the latest `origin/<default-branch>`, pushes it with an upstream, and records it in the map's **Notes** as the effort's **Map branch**. Later sessions create their worktree from the latest remote map branch, bring it up to date with `origin/<default-branch>` per the repo's merge or rebase convention, commit, and push before recording the resolution — sessions run in parallel, so an unpushed map branch is invisible to them. If the push is rejected, integrate the remote map branch and retry; never force-push it. Do not create the map branch when no session has produced domain-document changes.
- **Throwaway branches.** Research findings and prototypes are primary sources, not decisions: each goes on its own `research/<name>` or `prototype/<name>` branch, in its own worktree, created from the latest remote map branch if one exists or else from `origin/<default-branch>`. Push it and link it from the ticket. These branches never merge into the map branch; only the decision they settled does, if it touches domain docs.

When the map is cleared, the map branch is part of the handoff: see [Hand off a cleared map](#hand-off-a-cleared-map).

## Ticket Types

Every ticket is either **HITL** — human in the loop, worked *with* the user, who speaks for themselves — or **AFK**, driven by the agent alone. A HITL ticket only resolves through that live exchange; the agent never stands in for the user's side of it (a grilling agent that answers its own questions has broken this).

**Asking someone outside the map to confirm or tell us something is never a ticket, and never blocks one.** Decide on the best working hypothesis with the user, per `docs/agents/uncertainty.md`. One worth verifying gets a hypothesis issue, which lives outside the map.

- **Research** (AFK): Reading documentation, third-party APIs, or local resources like knowledge bases to surface a fact a decision waits on. Resolved by a **subagent** that works from primary sources, following each claim back to the source that owns it, and writes one Markdown file citing them. Use when knowledge outside the current working directory is required.
- **Prototype** (HITL): Raise the fidelity of the discussion by making a cheap, rough, concrete artifact to react to — an outline, a rough take, a stub, or UI/logic code by loading the `prototype` skill. Links the prototype as an asset. Use when "how should it look" or "how should it behave" is the key question.
- **Grilling** (HITL): Conversation. The default case. Always follow `grilling.md` and `domain.md`.
- **Task** (HITL or AFK): Manual work that must happen before a *decision* can be made — nothing to decide, prototype, or research, but the discussion is blocked until it's done. Signing up for a service so its API can be judged, provisioning access, moving data so its shape can be seen. This is the one type that *does* rather than decides — and it earns its place by unblocking a decision, not by delivering the destination. The agent drives it alone where it can (AFK); otherwise it hands the human a precise checklist (HITL). Resolved when the work is done; the answer records what was done and any resulting facts (credentials location, new URLs, row counts) later tickets depend on.

## Fog of war

The map is _deliberately_ incomplete: don't chart what you can't yet see. Beyond the live tickets lies the **fog of war** — the dim view of decisions and investigations you can tell are coming but can't yet pin down, because they hang on questions still open. Resolving a ticket clears the fog ahead of it, graduating whatever's now specifiable into fresh tickets — one at a time, until the way to the destination is clear and no tickets remain.

The map's **Not yet specified** section is where that dim view is written down: the suspected question, the area to revisit later. It's the undiscovered frontier _toward_ the destination — everything here is in scope, just not sharp enough to ticket. Write as loosely or as fully as the view allows; it doubles as a signpost for collaborators reading where the effort is headed.

**Fog or ticket?** The test is whether you can state the question precisely now — _not_ whether you can answer it now.

- **Ticket when** the question is already sharp — even if it's blocked and you can't act on it yet.
- **Not yet specified when** you can't yet phrase it that sharply. Don't pre-slice the fog into ticket-sized pieces: it's coarser than a ticket, and one patch may graduate into several tickets, or none, once the frontier reaches it.

**Not yet specified** excludes what's already decided (Decisions so far), what's already a live ticket, and what's out of scope (the next section).

## Out of scope

Fog only ever gathers _toward_ the destination. The destination fixes the scope, so work beyond it is **out of scope** — it isn't fog, and it doesn't belong in **Not yet specified**. It gets its own **Out of scope** section on the map: work you've consciously ruled out of _this_ effort. Scope, not sharpness, lands it here.

Out-of-scope work never graduates — the frontier stops at the destination — so it returns only if the destination is redrawn, and then as a fresh effort, not a resumption.

Ruling something out of scope is a scoping act, not a step on the route. When a ticket that already exists turns out to sit past the destination — mis-scoped in while charting, or exposed by a resolution — **close it** (a closed ticket is unambiguously off the frontier) and leave one line in the **Out of scope** section: the gist plus why it's out of scope, linking the closed ticket. It stays out of **Decisions so far**, which records the route actually walked — a scope boundary isn't a step on it.

## Invocation

Two modes. Either way, **never resolve more than one ticket per session** — with the exception of research tickets.

### Chart the map

User invokes with a loose idea.

1. **Name the destination.** Grill the user to pin down what this map is finding its way to — the spec, decision, or change. The destination fixes the scope, so it's settled first.
2. **Map the frontier.** Grill again, **breadth-first** this time: fan out across the whole space rather than deep on any one thread, surfacing the open decisions and the first steps takeable now. **If this surfaces no fog** — the way to the destination is already clear, the whole journey small enough for one session — you don't need a map. Stop and ask the user how they'd like to proceed.
3. **Create the map** (label `wayfinder:map`): Destination and Notes filled in, Decisions-so-far empty, the fog sketched into **Not yet specified**.
4. **Create the tickets you can specify now** as child issues of the map — then wire blocking edges in a **second pass** (issues need ids before they can reference each other). Wiring sorts them into the frontier and the blocked; everything you can't yet specify stays in the fog — the **Not yet specified** section.
5. **Fire the research subagents.** For each `research` ticket you just created, spin up a subagent to resolve it in parallel, capturing its findings on a throwaway `research/<name>` branch in its own worktree (see [Branches and worktrees](#branches-and-worktrees)) with a context pointer from the ticket.
6. Stop — charting is one session's work; it hand-resolves nothing. Hand off the frontier as in step 6 of [Work through the map](#work-through-the-map).

### Work through the map

User invokes with a map (URL or number). A ticket is **optional** — without one, you pick the next decision, not the user.

1. Load the **map** — the low-res view, not every ticket body.
2. Choose the ticket. If the user named one, use it. Otherwise take the first frontier ticket in order. **Claim it**: assign it to yourself before any work.
3. Resolve it — **zoom as needed**: fetch the full body of any related or closed ticket on demand; load the skills the `## Notes` block names. If in doubt, grill. Make any file changes in a worktree per [Branches and worktrees](#branches-and-worktrees).
4. Record the resolution: commit and push any domain-document changes to the map branch, open an issue for any hypothesis worth verifying, post the answer as a **resolution comment** (naming the commit when there is one), **close** the issue, and **append a context pointer** to the map's Decisions-so-far.
5. Add newly-surfaced tickets (create-then-wire); graduate any fog the answer has made specifiable, clearing each graduated patch from **Not yet specified** so it lives only as its new ticket. If the answer reveals a ticket — this one or another — sits beyond the destination, **rule it out of scope** rather than resolving it on the route. If the decision invalidates other parts of the map, update or delete those tickets.
6. **Hand off the next ticket.** Re-run the frontier query after step 5. End with a "Next up" list of the open, unblocked, unclaimed tickets in map order, recommending the first, each as `#<number> [<title>](<link>) (<type>)`. The number is there so the human can start the next session with `/wayfinder #<number>`. If none are free, say so and list what's blocked or claimed.

   If the map is **cleared**, [hand it off](#hand-off-a-cleared-map) instead.

When the user brings an answer to a hypothesis, record it as `docs/agents/uncertainty.md` says, and update the map. That can happen in any session, and doesn't count as resolving a ticket.

### Hand off a cleared map

A map is **cleared** when it has no open tickets and nothing left in **Not yet specified**. Hypotheses still to verify don't hold it open.

If its decisions change what a living diagram shows, update it on the map branch, as `docs/agents/communication/diagrams.md` says, creating the branch if there isn't one. Do it here rather than per ticket, since parallel sessions would clash over the file. Then push it, close the map, and recommend what to run next on it:

- **One piece of work:** `/to-spec`, starting from the map branch if there is one.
- **Several:** `/to-tickets`, which drafts the pieces for the user to agree. Each piece gets its spec when it's about to be built, which may be months away, so recommend merging the map branch into the default branch first, and leave the PR to the user.

If the map has research findings and `docs/agents/filing.md` exists, also recommend `/file-this` on the map. Findings stay on their branches unless the user files them.

The user may run unblocked tickets in parallel, so expect other sessions to be editing the tracker concurrently.

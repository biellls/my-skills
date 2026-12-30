# Engineering

Skills I use daily for code work.

## User-invoked

Reachable only when you type them (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).

- **[shape-work](./shape-work/SKILL.md)** — Shape work by breadth (a set of Candidate Issues at intent altitude) or by depth (grill functional and technical work one altitude at a time, then derive implementation slices from the aligned descriptions, building `CONTEXT.md` and ADRs as decisions land). Aligns only — publishing is `/to-tickets`.
- **[design-feature](./design-feature/SKILL.md)** — Think a problem and its design through with you, one step at a time, from the simplest design that could work.
- **[triage](./triage/SKILL.md)** — Move issues through a state machine of triage roles.
- **[improve-codebase-architecture](./improve-codebase-architecture/SKILL.md)** — Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **[setup-skills](./setup-skills/SKILL.md)** — Configure this repo for the engineering skills (issue tracker, triage labels, domain doc layout, frontend design rules when it has a UI, optionally filing). Run once per repo.
- **[to-tickets](./to-tickets/SKILL.md)** — Publish work that `/shape-work` has already aligned to the tracker — Issues at intent, a functional Issue, an Issue + spec, or an Issue + spec + Sub-issue slices — reading the house-shape and issue-tracker docs. No interview.
- **[implement](./implement/SKILL.md)** — Build the work described by a spec or set of tickets, driving `/tdd` and closing out with `/code-review` before committing.
- **[wayfinder](./wayfinder/SKILL.md)** — Plan a huge chunk of work — more than one agent session can hold — as a shared map of decision tickets on the issue tracker, resolved one at a time until the way to the destination is clear.
- **[uat](./uat/SKILL.md)** — Bring the app up with the feature just built — seeded data, files in `~/Downloads`, and a short test plan of links to open — so you can test it by hand.
- **[retro](./retro/SKILL.md)** — Look back over a coding session and propose improvements to the agent's environment — navigation pointers, automated checks, coding standards, leaner steering — most severe first. Proposes only.

## Model-invoked

Model- or user-reachable (rich trigger phrasing so the model can reach for them).

- **[prototype](./prototype/SKILL.md)** — Build a throwaway prototype to answer a design question: a runnable terminal app for state/logic, or several toggleable UI variations, reviewed against the repo's frontend design rules.

- **[diagnosing-bugs](./diagnosing-bugs/SKILL.md)** — Disciplined diagnosis loop for hard bugs and performance regressions: reproduce → minimise → hypothesise → instrument → fix → regression-test.
- **[github-tools](./github-tools/SKILL.md)** — Portable helpers for GitHub Issue types, native Priority, lifecycle labels, and Project single-select fields.
- **[research](./research/SKILL.md)** — Investigate a question against high-trust primary sources and capture the findings as a cited Markdown file in the repo, run as a background agent.
- **[tdd](./tdd/SKILL.md)** — Test-driven development with a red-green-refactor loop. Builds features or fixes bugs one vertical slice at a time.
- **[domain-modeling](./domain-modeling/SKILL.md)** — Actively build and sharpen a project's domain model — challenge terms, stress-test with scenarios, update `CONTEXT.md` and ADRs inline.
- **[codebase-design](./codebase-design/SKILL.md)** — Shared discipline and vocabulary for designing deep modules: small interfaces, clean seams, testable through the interface.
- **[code-review](./code-review/SKILL.md)** — Review of the diff since a fixed point on separate axes: **Standards** (does it follow the repo's coding standards, plus a Fowler smell baseline?), **Spec** (does it faithfully implement the originating issue/spec?), and, for UI changes, **Design** (does the rendered UI follow the repo's frontend design rules?), run as parallel sub-agents.
- **[resolving-merge-conflicts](./resolving-merge-conflicts/SKILL.md)** — Work through an in-progress git merge or rebase conflict hunk by hunk, resolving by intent traced to each side's primary source, then finish the operation — never `--abort`.
- **[delegate](./delegate/SKILL.md)** — Orchestrate worthwhile background agents through the Herdr-backed delegate tools, with parent status UI and isolated writer worktrees.
- **[walkthrough](./walkthrough/SKILL.md)** — Walk a human live through steps only they can perform (dashboards, credentials, CI secrets, one-off migrations) from a throwaway guide that adapts to what they actually see, verifying each step with scratch check scripts and never handling secrets.

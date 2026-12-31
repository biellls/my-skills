# The skills rewrite

_Temporary. When the rewrite is done, delete this file and the "skills rewrite" section of `CLAUDE.md`._

## Goal

Rebuild this collection from a small core, keeping only what earns its place. The `rethinking-skills` branch started over from `diagram`, `design-feature` and `setup-skills`. Everything else was removed, and comes back only once we've decided what to keep of it.

The old collection is still on `main`: read a skill there with `git show main:skills/<bucket>/<name>/SKILL.md`.

## The shape we're moving to

- **Skills are short instructions** that point to agent docs.
- **Agent docs hold the guidance**, in `docs/agents/`, where each repo can adapt it. `/setup-skills` writes them from its seeds.
- **Each thing is said in one place.**

## How we decide

Take one old skill or doc at a time, with `/align`:

1. What did it do well, and what went unused or didn't hold up in the projects that use it?
2. Should what's worth keeping be a skill, an agent doc, part of one we already have, or nothing?
3. Write only that, update whatever pointed to the old version, and take it off the list below.

## Decided

- `domain-modeling` became an agent doc, `domain.md`.
- `design-feature` became `align`, for reaching agreement on any topic. It replaces `step-by-step`. It researches before the first step: the agent reads the issue and glossaries itself, and sub-agents map the code and the decisions, pointing to sources it opens when a step relies on them.
- `showing-ideas.md` is a new agent doc on showing ideas in text. It stays minimal: add a line only when real replies turn out unclear, or to state how something renders.
- `diagrams.md` is a new agent doc on which diagrams are living docs, and where they go. The user creates or refreshes one with `/diagram <what to show>`. After that, whichever skill changes what it shows updates it: `align` and `wayfinder` once their decisions are made, tagging what's new "planned", and `implement` when it's built. When updating hospedia-suite, move its architecture diagram to where the doc says, correct it against the code (it shows unbuilt parts as built), and decide whether its TPV diagrams are living.
- `guardian` is a new skill: a second Claude session in its own herdr tab that watches the conversation and steps in to protect its quality and scope. It's separate from `align`, so it can work alongside any skill.
- `to-spec` is a new skill that turns an aligned conversation into a spec: `functional-issues.md`, `technical.md` and `implementation-slices.md`, kept as they were. It leaves the slices out when there would be only one. It presents the spec without persisting it, which is left to `to-tickets`.
- `to-tickets` came back almost as it was. It publishes whatever parts were agreed, so `altitudes.md` is gone.
- `issue-tracker.md` came back as one seed, written for GitHub, with the two labels `to-tickets` applies. Its sections for `triage` and `wayfinder` return with those skills, if they do.
- `github-tools` came back unchanged.
- `grilling` became an agent doc, `grilling.md`, almost word for word. If `to-spec` asks too much, add a line to the skill rather than relaxing the doc.
- `codebase-design` and `tdd` became agent docs, `codebase-design.md` and `testing.md`, mostly word for word, so designing, building and reviewing all work from the same guidance. The smells from `code-review` are in `codebase-design.md`. Whichever skills build and review should read both docs.
- `python.md` is a new agent doc with the Python guidance from `codebase-design`, only for repos with Python code.
- `implement` came back with the review inside it: a Spec and a Standards reviewer, briefed by the skill and working from the agent docs, so `code-review` is gone. It never asks about the number of rounds. It now tries UI changes in the browser after the review, and ends by saying whether the work is ready for a PR, which the user opens or asks for.
- `walkthrough` came back almost as it was. It now says to do every step the agent can itself, and to say what to put in each field.
- `frontend-design.md` came back almost word for word, for the builders and the browser check. The rules prototypes can skip are in `prototype`.
- `project-lifecycle.md` is cut: it rarely decided anything, and `managing-complexity.md` covers most of it. Whether an app is in use, or has to stay compatible, is a line in the project's own `CLAUDE.md`. When updating these projects, move what they added to the file before deleting it: reformas-base's security re-review goes to `docs/agents/engineering/standards.md`, and hospedia-suite's note on having one developer goes to its `CLAUDE.md`.
- `uat` came back almost as it was. Its test plan now has only what needs the user's eye, with every link checked and every credential given, and its seeded values could be real.
- The agent docs are grouped by when they're read: `communication/`, `specs/` and `engineering/`, with `domain.md` and `managing-complexity.md` at the top because every kind of work needs them.
- `prototype` came back almost as it was. Logic prototypes can also replay real data or cause failures, UI ones stay inside the real app, and the review tries each variant as well as judging its design. The code stays on its own branch, and the answer and screenshots go on the issue. When updating reformas-base, trim its `prototype-visual-acceptance.md` to what the skill doesn't cover.
- `shape-work` is replaced by `align`, `to-spec` and `to-tickets`. Its breadth mode is a kind of topic in `align`, "what work to do", so the agent knows from the start not to go deep on one piece. `to-tickets` drafts the set when nobody has agreed it yet, as with a list of ideas or a finished map, and publishes once the user agrees. The checks on a set are in `intent.md`. A separate `split-work` was dropped: it ran after `align`, too late to tell it what was being agreed.
- `intent.md` came back, cut to what real issues used, plus a section linking what's already decided.
- `uncertainty.md` is a new agent doc: decide on working hypotheses, and let how unsure we are and how bad being wrong would be say what each deserves. Those worth verifying get an issue in an epic per area, never on a map and never blocking.
- `wayfinder` came back almost as it was. Confirming something with someone outside is never a ticket. A finished map goes to `to-spec`, or to `to-tickets` when it holds several pieces, with its branch merged first. When updating hospedia-suite, split its Garden epic (#412) into one hypothesis issue per doubt.
- `research` is cut: only `wayfinder` loaded it, and its research tickets now say the same. The findings stay on branches that never merge, unless the user files them with `/file-this`.
- `needs-definition` replaces `needs-functional-definition` and `needs-technical-definition`, since `to-spec` does both in one go. When updating reformas-base, rename the first, which keeps it on its issues, and move the second's issues over.
- `diagram` is now run by an illustrator sub-agent that reads the conversation itself, so any skill can ask for a diagram in one sentence. `align` can use it to show the whole as it takes shape. The caller can also ask it to show a part, and gets the paths of images to open. To verify in use: that it reads the conversation correctly, and that `align` updates it neither too often nor too rarely.
- `diagnosing-bugs` became an agent doc, `diagnosing-bugs.md`, cut to what the agent wouldn't do by itself: prove the cause before a fix, and not stop until it's proven. `align` diagnoses a bug before its first step, and `implement` can build a fix agreed in the conversation. It stays minimal: add a line only when real bugs show something is missing. When updating each project, fill in its "Where to look".
- `file-this` came back almost as it was, with its optional `filing.md`. It now also follows up on the issues and hypotheses that were waiting on what it filed. When updating hospedia-suite, move the **Mail** paragraph in its copy of the skill to its `filing.md`, and drop `/research` from its `research-findings.md`.

## Still to decide

**Engineering skills:** `delegate`, `improve-codebase-architecture` (with `DESIGN-IT-TWICE.md` from `codebase-design`), `resolving-merge-conflicts`, `retro`, `triage`

**Productivity skills:** `grill-me`, `handoff`, `learn-from-first-principles`, `teach`, `writing-great-skills`

**Agent doc seeds** (in `skills/engineering/setup-skills/` on `main`): `triage-labels` (the roles `to-tickets` doesn't use)

**Current docs to revisit:** `feature-design` (what context does an agent designing a feature need?)

## Done when

Nothing is left to decide, nothing points to a skill or doc that no longer exists, and the branch is merged into `main`.

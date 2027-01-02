---
name: setup-skills
description: Write the agent docs the skills read into this repo. Run once per repo.
disable-model-invocation: true
---

# Setup skills

Write the agent docs that the skills point to into this repo's `docs/agents/`.

## 1. Explore

Read what exists; don't assume:

- `CLAUDE.md` and `AGENTS.md` at the repo root, and any `## Agent skills` section in them.
- `docs/agents/`: earlier output of this skill, which the user may have edited.
- `CONTEXT.md`, `CONTEXT-MAP.md` and `docs/adr/`, at the root and in any subfolder, and whether the repo holds several products or domains.
- Where issues are tracked: the git remote, the tracker's labels, and any GitHub Projects and their fields.
- Diagrams already in the repo, and where they're kept.
- Any information map: a doc that says where each kind of information lives.
- Whether the repo has a UI and, for each surface, who uses it and for what, its design system, and the choices it marks as deliberate.
- The repo's architecture overview, layers, chosen technologies, data models and modelling conventions.
- Where errors, logs and job runs are recorded, how to query the data and run the project locally, and what's off limits.

## 2. Draft and confirm

Ask the user whether this repo is for making animated videos. The default is no, unless it already has `animation.md`. If it's only for videos, skip the docs in `engineering/` and `specs/`, except `intent.md` and `issue-tracker.md`, and trim the block to match.

Draft each doc from its seed in this skill's folder, to the same path under `docs/agents/`:

- [managing-complexity.md](./managing-complexity.md): when complexity is worth its cost. Use as-is.
- [uncertainty.md](./uncertainty.md): what to do about decisions we're not sure of. Use as-is.
- [showing-ideas.md](./communication/showing-ideas.md): how to show an idea in text, and how it will render. Use as-is.
- [diagrams.md](./communication/diagrams.md): which diagrams are kept, where they go and how they stay true. Fill in its exceptions, or drop them if there are none.
- [feature-design.md](./engineering/feature-design.md): what a feature's design has to account for. Fill its placeholders from exploration, and drop any the repo has nothing for.
- [codebase-design.md](./engineering/codebase-design.md): what makes a design good. Use as-is.
- [testing.md](./engineering/testing.md): what makes a good test, and where tests go. Use as-is.
- [diagnosing-bugs.md](./engineering/diagnosing-bugs.md): how to prove a bug's cause, and where to look for it. Fill in "Where to look" from the repo's operations and development docs, and ask about what they don't cover.
- [python.md](./engineering/python.md): how the design principles apply in Python. Use as-is, only if the repo has Python code. Otherwise, drop the links to it from the other docs and the block.
- [frontend-design.md](./engineering/frontend-design.md): what makes a screen good. Only if the repo has a UI: fill in its project context and surfaces, and ask about what exploration doesn't show. Otherwise, drop the block's line for it.
- [intent.md](./specs/intent.md): what an issue holds before it's specified. Use as-is, keeping any overrides it already has.
- [functional-issues.md](./specs/functional-issues.md), [technical.md](./specs/technical.md) and [implementation-slices.md](./specs/implementation-slices.md): what each part of a spec holds. Fill in where the repo stores each one, and keep any overrides it already has.
- [issue-tracker.md](./specs/issue-tracker.md): how tickets are created, linked and labelled. Written for GitHub: fill in the repo's Projects, or drop that section if it has none. If the repo tracks issues somewhere else, keep the sections and rewrite the commands for that tracker. If it's unclear where, ask.
- [grilling.md](./communication/grilling.md): how to ask the user about open decisions. Use as-is.
- [domain.md](./domain.md): the project's glossary and decisions, and how to keep them current. Keep the layout the repo uses: one context unless it already has a `CONTEXT-MAP.md` or holds several products or domains. If it has several and no map, confirm them with the user and draft a root `CONTEXT-MAP.md` from [context-map.md](./context-map.md).
- [animation.md](./animation.md): what a series of animated videos keeps, and what to agree before making one. Only if the user said yes to videos: use as-is, keeping any overrides it already has. Otherwise, drop the block's line for it.
- [filing.md](./filing.md): where the repo's information map is, for `/file-this`. Only if it has one: fill in where it is and how to read it. The map and its guides are the user's to write. Otherwise, drop the block's line for it.

Show the user the drafts and the `## Agent skills` block, and let them edit before you write. For a doc that already exists, show what would change and keep the user's edits. If it's at another path, move it and update what links to it. The repo's own docs go in the folder they fit.

## 3. Write

Write the docs to `docs/agents/`, any drafted `CONTEXT-MAP.md` to the repo root, and add the block to `CLAUDE.md` if it exists, else `AGENTS.md`. If neither exists, ask the user which to create. Update an existing block in place, leaving the surrounding sections alone. Add the throwaway diagrams folder, `docs/diagrams/scratch/`, to `.gitignore`.

If the user said yes to videos, also add `.scratch/`, `.hyperframes/` and `videos/*/film/renders/` to `.gitignore`, and offer to install HyperFrames' skills, which `/animate` and `prototype` use:

```bash
npx skills@latest add heygen-com/hyperframes --skill hyperframes hyperframes-cli hyperframes-registry media-use --agent <the user's agents> -y
```

That installs them in this repo only. Don't use `npx hyperframes skills update`, which installs them for every project and agent on the machine.

```markdown
## Agent skills

- Managing complexity: when complexity is worth its cost. See `docs/agents/managing-complexity.md`.
- Uncertainty: what to do about decisions we're not sure of. Read before settling one. See `docs/agents/uncertainty.md`.
- Showing ideas: how to show an idea in text. Follow when explaining something to the user. See `docs/agents/communication/showing-ideas.md`.
- Diagrams: which diagrams are kept, where they go and how they stay true. Read before creating or looking for one, and when a change alters what one shows. See `docs/agents/communication/diagrams.md`.
- Feature design: what a feature's design has to account for. See `docs/agents/engineering/feature-design.md`.
- Codebase design: what makes a design good. Read before designing, writing or reviewing code. See `docs/agents/engineering/codebase-design.md`.
- Testing: what makes a good test, and where tests go. Read before writing or reviewing tests. See `docs/agents/engineering/testing.md`.
- Diagnosing bugs: how to prove a bug's cause, and where this project's logs and data are. Read before explaining why something is broken. See `docs/agents/engineering/diagnosing-bugs.md`.
- Python: how the design principles apply in Python. Read before designing, writing or reviewing Python. See `docs/agents/engineering/python.md`.
- Frontend design: what makes a screen good. Read before building or reviewing UI. See `docs/agents/engineering/frontend-design.md`.
- Specs: what an intent, a functional description, a technical spec and implementation slices hold. See `docs/agents/specs/intent.md`, `docs/agents/specs/functional-issues.md`, `docs/agents/specs/technical.md` and `docs/agents/specs/implementation-slices.md`.
- Issue tracker: how tickets are created, linked and labelled. Read before publishing or fetching one. See `docs/agents/specs/issue-tracker.md`.
- Grilling: how to ask the user about open decisions, in rounds. See `docs/agents/communication/grilling.md`.
- Domain: the project's glossary and decisions. Read before exploring; follow when a term or decision is being settled. See `docs/agents/domain.md`.
- Filing: where the information map is, which says where each kind of information lives. Read before filing any. See `docs/agents/filing.md`.
- Animation: what the series keeps so its videos belong together, and what to agree before making one. Read before working on a video, a character or the look. See `docs/agents/animation.md`.
```

Offer to commit everything you added, including any skills you installed. Say it has to be on the default branch on `origin` before they run another skill, since those work in new worktrees from there.

Tell the user they can edit the docs in `docs/agents/` directly afterwards.

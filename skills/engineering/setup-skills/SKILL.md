---
name: setup-skills
description: Write the agent docs the engineering skills read into this repo. Run once per repo.
disable-model-invocation: true
---

# Setup skills

Write the agent docs that the engineering skills point to into this repo's `docs/agents/`.

## 1. Explore

Read what exists; don't assume:

- `CLAUDE.md` and `AGENTS.md` at the repo root, and any `## Agent skills` section in them.
- `docs/agents/`: earlier output of this skill, which the user may have edited.
- The repo's architecture overview, layers, chosen technologies, data models and modelling conventions.

## 2. Draft and confirm

Draft each doc from its seed in this skill's folder:

- [managing-complexity.md](./managing-complexity.md): when complexity is worth its cost. Use as-is.
- [feature-design.md](./feature-design.md): what a feature's design has to account for. Fill its placeholders from exploration, and drop any the repo has nothing for.

Show the user the drafts and the `## Agent skills` block, and let them edit before you write. For a doc that already exists, show what would change and keep the user's edits.

## 3. Write

Write the docs to `docs/agents/`, and add the block to `CLAUDE.md` if it exists, else `AGENTS.md`. If neither exists, ask the user which to create. Update an existing block in place, leaving the surrounding sections alone.

```markdown
## Agent skills

- Managing complexity: when complexity is worth its cost. See `docs/agents/managing-complexity.md`.
- Feature design: what a feature's design has to account for. See `docs/agents/feature-design.md`.
```

Tell the user they can edit `docs/agents/*.md` directly afterwards.

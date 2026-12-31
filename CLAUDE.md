This repo is a personal collection of agent skills (slash commands and behaviours) loaded by Claude Code and other Agent-Skills-standard harnesses.

## The skills rewrite (temporary)

We're rewriting the skills from a small core: read [docs/skills-rewrite.md](./docs/skills-rewrite.md) for the goal before working on them. When the rewrite is done, delete that file and this section.

Until then, `rethinking-skills` takes the place of `main`, including where a skill says to start from `origin/main`:

- **Start** each worktree's branch from the local `rethinking-skills`, which may be ahead of origin.
- **Show the changes** by opening the worktree in VS Code after your first edit, so the user can follow along: `open -a "Visual Studio Code" <worktree> <edited file>`. Once per session is enough.
- **Finish** by merging back into it once the user agrees the work is done. Rebase your branch onto it first if it has moved, then run `git merge --ff-only <branch>` in the main checkout (the first entry in `git worktree list`), so its files are current for the next session.
- **Keep the main checkout on `rethinking-skills`.** New sessions load their skills and agent docs from it. If uncommitted changes there block the merge, leave them alone and tell the user.

## Organisation

Skills live in bucket folders under `skills/`:

- `engineering/` — daily code work
- `productivity/` — daily non-code workflow tools

Add more buckets as the collection grows (e.g. `misc/` for kept-but-rarely-used skills, `personal/` for setup-specific ones, `in-progress/` for drafts, `deprecated/` for retired ones). Keep drafts and personal-only skills out of the promoted buckets above.

Each skill is a folder containing a `SKILL.md` plus any reference docs, scripts, or templates it owns.

## Conventions

- Every skill in a bucket has an entry in that bucket's `README.md`, with the skill name linked to its `SKILL.md`. Bucket READMEs group entries into **User-invoked** and **Model-invoked**.
- Every skill also has a reference in the top-level `README.md`, grouped the same way.
- Every `SKILL.md` is either **user-invoked** (`disable-model-invocation: true`, reachable only by the human) or **model-invoked** (model- or user-reachable). See [.agents/invocation.md](./.agents/invocation.md) for how this shapes the `description` field and cross-skill dependencies.
- Cross-skill dependencies are expressed as an instruction to load the skill ("Load the `grilling` skill"), at every step that needs it, not a passing `/grilling` mention or a deep `../other-skill/FILE.md` link. Shared reference material lives inside the skill that owns it.

## Using the skills in this repo

This repo runs its own skills from source, so what we use is always what we're editing:

- `.claude/skills/<name>` is a symlink to the skill's folder under `skills/`. Add one for each new skill.
- Each doc in `docs/agents/` is a symlink to its seed at the same path in `skills/engineering/setup-skills/`. Add one for each new seed. Don't run `/setup-skills` here: it would write through the symlinks and overwrite the seeds.

## Installing into the harness

Skills install from GitHub via the [`skills`](https://skills.sh) CLI: `npx skills@latest add biellls/my-skills` (whole collection) or `npx skills@latest add biellls/my-skills/skills/engineering/<name>` (one skill). Add `--agent claude-code` to target an agent or `-g` for a global install; `npx skills update` pulls later changes. `scripts/list-skills.sh` prints every `SKILL.md` path locally. The projects that use these skills are listed in `projects.local.md` (gitignored); when asked to update the skills in our projects, apply the update to each one listed there.

## Attribution

These skills started from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) and are being adapted. See `LICENSE`.

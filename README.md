<p align="center">
  <img src="./assets/readme-hero.png" alt="A bright anime-style adventurer holding glowing skills in their hands" width="680" />
</p>

<h1 align="center">My Agent Skills</h1>

<p align="center">
  Small, sharp workflows for getting useful work out of coding agents.
  <br />
  Not a spec factory. Not a prompt dump. A little spellbook for repeatable agent work.
</p>

<p align="center">
  <a href="#install"><strong>Install</strong></a> ·
  <a href="#skill-index"><strong>Skill index</strong></a>
</p>

---

This is my personal collection of agent skills — slash commands and model-invoked behaviours used by Claude Code and other Agent-Skills-standard harnesses.

## Install

Install straight from GitHub with the [`skills`](https://skills.sh) CLI:

```bash
# the whole collection
npx skills@latest add biellls/my-skills

# a single skill by its path
npx skills@latest add biellls/my-skills/skills/productivity/diagram

# target specific agents, or install globally
npx skills@latest add biellls/my-skills --agent claude-code cursor
npx skills@latest add biellls/my-skills -g
```

`npx skills list` shows what's installed; `npx skills update` pulls the latest.

Then run `/setup-skills` once in each repo where you use the skills. It writes the agent docs they read:

| File | What it holds |
| --- | --- |
| `docs/agents/domain.md` | Where the glossary and ADRs live, and how to use and update them. |
| `docs/agents/filing.md` | Where the information map is, which says where each kind of information lives. Only for repos that have one. |
| `docs/agents/managing-complexity.md` | When complexity is worth its cost. |
| `docs/agents/uncertainty.md` | What to do about decisions we're not sure of. |
| `docs/agents/communication/diagrams.md` | Which diagrams are kept as living docs, where they go and how they stay true. |
| `docs/agents/communication/grilling.md` | How to ask you about open decisions, in rounds. |
| `docs/agents/communication/showing-ideas.md` | How to show an idea in text, and how it will render. |
| `docs/agents/engineering/codebase-design.md` | What makes a design good: deep modules, seams, dependencies and smells. |
| `docs/agents/engineering/diagnosing-bugs.md` | How to prove a bug's cause, and where this repo's logs and data are. |
| `docs/agents/engineering/feature-design.md` | What a feature's design has to account for in this repo. |
| `docs/agents/engineering/frontend-design.md` | What makes a screen good, and who each one is for. Only for repos with a UI. |
| `docs/agents/engineering/python.md` | How the design principles apply in Python. Only for repos with Python code. |
| `docs/agents/engineering/testing.md` | What makes a good test, where tests go, and when to mock. |
| `docs/agents/specs/functional-issues.md` | What a functional description holds. |
| `docs/agents/specs/implementation-slices.md` | How a spec is split into independently buildable slices. |
| `docs/agents/specs/intent.md` | What an issue holds before it's specified: what it is and why. |
| `docs/agents/specs/issue-tracker.md` | Where issues live, and how to create, link and label them. |
| `docs/agents/specs/technical.md` | What a technical spec holds. |

## Skill index

### Engineering ([`skills/engineering`](./skills/engineering/README.md))

#### User-invoked

| Skill | Use it to |
| --- | --- |
| [`implement`](./skills/engineering/implement/SKILL.md) | Build a spec, a set of tickets or a fix agreed in the conversation, review it with fresh agents, and try it in the browser. |
| [`setup-skills`](./skills/engineering/setup-skills/SKILL.md) | Write the agent docs the skills read into a repo. Run once per repo. |
| [`split-work`](./skills/engineering/split-work/SKILL.md) | Split what you've agreed, or a finished map, into pieces of work. |
| [`to-spec`](./skills/engineering/to-spec/SKILL.md) | Turn what you've agreed in a conversation into a spec an agent can implement from, asking about any detail still open. |
| [`to-tickets`](./skills/engineering/to-tickets/SKILL.md) | Publish the work you've agreed in a conversation to the issue tracker. |
| [`uat`](./skills/engineering/uat/SKILL.md) | Bring the app up with the feature just built, ready for you to test by hand. |
| [`wayfinder`](./skills/engineering/wayfinder/SKILL.md) | Plan a huge, foggy effort as a map of decision tickets, resolved one at a time until the way is clear. |

#### Model-invoked

| Skill | Use it to |
| --- | --- |
| [`github-tools`](./skills/engineering/github-tools/SKILL.md) | Inspect and update GitHub Issue types, native Priority, lifecycle labels, and Project single-select fields using bundled helpers. |
| [`prototype`](./skills/engineering/prototype/SKILL.md) | Build a throwaway prototype to answer a design question about logic or UI. |
| [`walkthrough`](./skills/engineering/walkthrough/SKILL.md) | Be guided live through steps only you can do, such as dashboards and credentials, with each one checked. |

### Productivity ([`skills/productivity`](./skills/productivity/README.md))

#### User-invoked

| Skill | Use it to |
| --- | --- |
| [`align`](./skills/productivity/align/SKILL.md) | Reach a shared understanding of any topic with you, one step at a time, from the simplest answer that could work. |
| [`file-this`](./skills/productivity/file-this/SKILL.md) | File a document, a meeting, emails or research findings where the repo's information map says they belong, and follow up on what was waiting on them. |
| [`guardian`](./skills/productivity/guardian/SKILL.md) | Have a second agent watch the conversation from its own [herdr](https://herdr.dev) tab, and step in to protect its quality and scope. |

#### Model-invoked

| Skill | Use it to |
| --- | --- |
| [`diagram`](./skills/productivity/diagram/SKILL.md) | Draw Excalidraw diagrams you and the agent co-edit live in the browser, saved as `.excalidraw` files in the repo. |

## Maintainer notes

Each skill lives in a bucket folder under `skills/` and contains a `SKILL.md` plus any files it owns. When adding, removing, or renaming skills, update the bucket README and this README. The language for this repo lives in [`CONTEXT.md`](./CONTEXT.md).

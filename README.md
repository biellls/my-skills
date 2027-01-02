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
  <a href="#how-it-works"><strong>How it works</strong></a> ·
  <a href="#install"><strong>Install</strong></a> ·
  <a href="#skill-index"><strong>Skill index</strong></a>
</p>

---

This is my personal collection of agent skills — slash commands and model-invoked behaviours used by Claude Code and other Agent-Skills-standard harnesses.

> **v2 is in alpha.** It's a rewrite from a small core: short skills that point to guidance each repo can adapt. Some skills from v1 are gone, and things may still change. v1 stays on `main` for now.

## How it works

You run a skill for each step, and each builds on what the last one left. Between them, you and the agent agree what to build, write it down, build it and try it.

![The main route from an idea to tested work, the skills that help along the way, and what they all read and write](./assets/diagrams/overview.png)

### Which skills to run

It depends on what you start with. Start with `/align` for most things, `/to-tickets` for a list of ideas, and `/wayfinder` when it's too big and unclear for one session.

![Which skills to run, in order, for a small fix, one piece of work, several pieces, a list of ideas, something too big and unclear for one session, and a series of animated videos](./assets/diagrams/routes.png)

### Animated videos

A repo can also hold a series of animated videos that clearly belong together. Run `/align` on the series to agree what it is and how it looks, then `/align` and `/animate` for each video. The series keeps the looks you approved, with notes and example code, so a later session starts from them. `/setup-skills` asks whether you want this.

### What they read and write

Skills are short. How to work in a repo is in its **agent docs**, in `docs/agents/`, which `/setup-skills` writes and you can edit. The rest is in places you already use: the conversation, the issue tracker, the glossary and ADRs, and the code.

![Which skills write to and read from the conversation, issue tracker, glossary and ADRs, code, video series, and agent docs](./assets/diagrams/reads-and-writes.png)

The full diagram, including which skill reads which agent doc, is [`docs/diagrams/architecture.excalidraw`](./docs/diagrams/architecture.excalidraw). Open it at [excalidraw.com](https://excalidraw.com).

## Install

Install straight from GitHub with the [`skills`](https://skills.sh) CLI:

```bash
# the whole collection, v2 alpha
npx skills@latest add biellls/my-skills@v2.0.0-alpha.1

# the whole collection, v1
npx skills@latest add biellls/my-skills

# a single v2 skill
npx skills@latest add biellls/my-skills@v2.0.0-alpha.1 --skill diagram

# target specific agents, or install globally
npx skills@latest add biellls/my-skills@v2.0.0-alpha.1 --agent claude-code cursor
npx skills@latest add biellls/my-skills@v2.0.0-alpha.1 -g
```

`npx skills list` shows what's installed. An install from a tag stays on that version, so to move to a newer one, run `add` again with its tag.

Then run `/setup-skills` once in each repo where you use the skills. It writes the agent docs they read:

| File | What it holds |
| --- | --- |
| `docs/agents/animation.md` | What a series of animated videos keeps, and what to agree before making one. Only if you say you'll make them. |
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
| [`to-spec`](./skills/engineering/to-spec/SKILL.md) | Turn what you've agreed in a conversation into a spec an agent can implement from, asking about any detail still open. |
| [`to-tickets`](./skills/engineering/to-tickets/SKILL.md) | Publish the work you've agreed to the issue tracker, or turn a finished map or a list of ideas into tickets. |
| [`uat`](./skills/engineering/uat/SKILL.md) | Bring the app up with the feature just built, ready for you to test by hand. |
| [`wayfinder`](./skills/engineering/wayfinder/SKILL.md) | Plan a huge, foggy effort as a map of decision tickets, resolved one at a time until the way is clear. |

#### Model-invoked

| Skill | Use it to |
| --- | --- |
| [`github-tools`](./skills/engineering/github-tools/SKILL.md) | Inspect and update GitHub Issue types, native Priority, lifecycle labels, and Project single-select fields using bundled helpers. |
| [`prototype`](./skills/engineering/prototype/SKILL.md) | Build a throwaway prototype to answer a design question about logic, UI, or how a video's style, characters and places look. |
| [`walkthrough`](./skills/engineering/walkthrough/SKILL.md) | Be guided live through steps only you can do, such as dashboards and credentials, with each one checked. |

### Productivity ([`skills/productivity`](./skills/productivity/README.md))

#### User-invoked

| Skill | Use it to |
| --- | --- |
| [`align`](./skills/productivity/align/SKILL.md) | Reach a shared understanding of any topic with you, one step at a time: first what you're about to do and why, then the simplest version that could work. |
| [`animate`](./skills/productivity/animate/SKILL.md) | Make an agreed video in the look of its series, with a storyboard and a preview to approve. Needs [HyperFrames](https://github.com/heygen-com/hyperframes)' skills. |
| [`file-this`](./skills/productivity/file-this/SKILL.md) | File a document, a meeting, emails or research findings where the repo's information map says they belong, and follow up on what was waiting on them. |
| [`guardian`](./skills/productivity/guardian/SKILL.md) | Have a second agent watch the conversation from its own [herdr](https://herdr.dev) tab, and step in to protect its quality and scope. |

#### Model-invoked

| Skill | Use it to |
| --- | --- |
| [`diagram`](./skills/productivity/diagram/SKILL.md) | Draw Excalidraw diagrams you and the agent co-edit live in the browser, saved as `.excalidraw` files in the repo. |

## Maintainer notes

Each skill lives in a bucket folder under `skills/` and contains a `SKILL.md` plus any files it owns. When adding, removing, or renaming skills, update the bucket README, this README and the diagram, and replace its images in `assets/diagrams/`. The language for this repo lives in [`CONTEXT.md`](./CONTEXT.md).

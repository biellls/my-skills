# Productivity

General workflow tools, not code-specific.

## User-invoked

Reachable only when you type them (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).

- **[align](./align/SKILL.md)** — Reach a shared understanding of any topic with you, one step at a time: first what you're about to do and why, then the simplest version that could work.
- **[animate](./animate/SKILL.md)** — Make an agreed video in the look of its series, with a storyboard and a preview to approve. Needs [HyperFrames](https://github.com/heygen-com/hyperframes)' skills.
- **[file-this](./file-this/SKILL.md)** — File a document, a meeting, emails or research findings where the repo's information map says they belong, and follow up on what was waiting on them. Needs an information map.
- **[guardian](./guardian/SKILL.md)** — Watch the conversation from its own herdr tab, and step in to protect its quality and scope. Needs [herdr](https://herdr.dev).

## Model-invoked

Model- or user-reachable (rich trigger phrasing so the model can reach for them).

- **[diagram](./diagram/SKILL.md)** — Draw Excalidraw diagrams the user and agent co-edit live in the browser, saved as `.excalidraw` files; an illustrator sub-agent reads the conversation, or the system itself for the diagrams that are kept, decides what to show and gets it reviewed, and the user leaves notes on the canvas.

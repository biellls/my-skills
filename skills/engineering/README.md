# Engineering

Skills I use daily for code work.

## User-invoked

Reachable only when you type them (Claude Code: `disable-model-invocation: true`; Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`).

- **[implement](./implement/SKILL.md)** — Build a spec, a set of tickets or a fix agreed in the conversation, review it with fresh agents, and try it in the browser.
- **[setup-skills](./setup-skills/SKILL.md)** — Write the agent docs the skills read into a repo. Run once per repo.
- **[to-spec](./to-spec/SKILL.md)** — Turn what we've agreed in a conversation into a spec an agent can implement from, asking about any detail still open.
- **[to-tickets](./to-tickets/SKILL.md)** — Publish the work you've agreed to the issue tracker, or turn a finished map or a list of ideas into tickets.
- **[uat](./uat/SKILL.md)** — Bring the app up with the feature just built, ready for you to test by hand.
- **[wayfinder](./wayfinder/SKILL.md)** — Plan a huge, foggy effort as a map of decision tickets, resolved one at a time until the way is clear.

## Model-invoked

Reachable by the model or by you.

- **[github-tools](./github-tools/SKILL.md)** — Portable helpers for GitHub Issue types, native Priority, lifecycle labels, and Project single-select fields.
- **[prototype](./prototype/SKILL.md)** — Build a throwaway prototype to answer a design question: a small program that tests the logic, several UI variations inside the real app, or several looks for a style, character or place in a video. UI variations are reviewed and tried before you see them.
- **[walkthrough](./walkthrough/SKILL.md)** — Guide you live through steps only you can do, such as dashboards and credentials, checking each one.

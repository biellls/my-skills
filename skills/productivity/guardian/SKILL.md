---
name: guardian
description: Watch this conversation from its own herdr tab, and step in to protect its quality and scope.
disable-model-invocation: true
---

A guardian is a second Claude session, in its own herdr tab, that watches this conversation to protect its quality and scope. Open one:

1. Get this session's address from ListAgents: its name and the code in brackets.
2. Run `${CLAUDE_SKILL_DIR}/open.sh '<name> [<code>]' ${CLAUDE_SESSION_ID} $PPID`.
3. Tell the user in one line that the guardian is on, or what went wrong.

It reads this conversation by itself, so don't brief it or message it. When it sends advice, judge it critically. If any of it holds up, send your last message again in full with the changes worked in, so the user only has to read the new one. Start it with a line on what changed, and what you rejected and why. If none of it holds up, say so in a line.

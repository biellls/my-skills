---
name: diagram
description: Draw Excalidraw diagrams that the user and agent co-edit live in the browser, saved as `.excalidraw` files in the repo. Use when an idea would be clearer shown than told, or when the user asks to draw, sketch, diagram or visualise something.
---

# Diagram

An illustrator sub-agent does all the work: it reads this conversation, and the system itself when that's the subject, decides what to show, draws it and gets it reviewed.

- **To draw, or to bring an existing diagram up to date with the system:** launch it in the background with only this prompt, filling in the subject: "Read `${CLAUDE_SKILL_DIR}/illustrator.md` and follow it. Draw <subject, in a few words>. Work in <path of the checkout or worktree you're in>."
- **To change or update it**, including when the user has left notes on it: send the same sub-agent "Update it." If it can't be resumed, launch a new one and add the diagram's path.
- **To see it yourself**, when the user refers to something in it or a note isn't clear without the picture: send the same sub-agent "Show me <what>." It replies with the paths of images to open.

Don't brief it or describe the conversation: it reads that itself. Carry on with what you were doing, and when it finishes, tell the user in one line. If it passes on a note, take it up with the user, looking at the image it names if the words aren't enough. Once that's settled, tell it to update.

**Living diagrams**, the ones `docs/agents/communication/diagrams.md` says we keep, need two more things:

- They're drawn from the code, so work from current code. If you aren't in a worktree yet, fetch `origin` and create one on a branch from the latest `origin/<default-branch>` first.
- They're part of your work, so wait for the illustrator before you finish, and commit the diagram with the change it belongs to.

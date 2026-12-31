---
name: diagram
description: Draw Excalidraw diagrams that the user and agent co-edit live in the browser, saved as `.excalidraw` files in the repo. Use when an idea would be clearer shown than told, or when the user asks to draw, sketch, diagram or visualise something.
---

# Diagram

`SCRIPTS` is this skill's `scripts/` folder.

## Where diagrams live

Read `docs/agents/communication/diagrams.md` to decide whether the diagram is throwaway or living, and where it goes. If the doc doesn't exist, ask the user where to put the diagram, and suggest they run `/setup-skills` to write it.

## Drawing

Delegate each drawing or redraw to a subagent, so the drawing work stays out of this conversation. Brief it like a plan: the idea to illustrate, who it's for, what they should grasp at a glance, and the file path. Describe the concept, not the shapes or layout. Tell it to read `drawing.md` in this skill's folder (give the absolute path) and follow it.

Continue the same drawing subagent for every revision of a diagram, restructures included. Start a fresh one for a new diagram, or when it starts working from stale assumptions (misreading the current layout, redoing what the user rejected); give a fresh one the brief, the user's standing preferences, and `node SCRIPTS/diagram.mjs outline FILE` to get its bearings.

After a new diagram or a substantial revision, have a fresh subagent review it: give it the brief and the file path, and tell it to read `reviewing.md` in this skill's folder and follow it. Pass its issues to the drawing subagent once, then hand over to the user.

The diagram stays open in the browser; the user and the subagent can both edit it at any time.

## When the user writes

While a diagram is in play, run `node SCRIPTS/diagram.mjs changes FILE` before replying: the user may have edited it. When it reports changes, it prints an outline of the diagram with them marked and the path of a render; look at the render.

It also lists the user's notes: comments on the diagram, each saying what it points at or sits beside. Once you've addressed a note, remove it: `node SCRIPTS/diagram.mjs resolve FILE NOTE_ID`.

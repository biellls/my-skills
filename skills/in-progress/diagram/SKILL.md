---
name: diagram
description: Draw Excalidraw diagrams that the user and agent co-edit live in the browser, saved as `.excalidraw` files in the repo. Use when an idea would be clearer shown than told, or when the user asks to draw, sketch, diagram or visualise something.
---

# Diagram

`SCRIPTS` is this skill's `scripts/` folder.

## Where diagrams live

Read `docs/agents/diagrams.md`. If it doesn't exist, ask the user where diagrams should go and how to organise them (recommend `docs/diagrams/<topic>.excalidraw`), and write their answer there.

## Drawing

Delegate each drawing or redraw to a subagent, so the drawing work stays out of this conversation. Brief it like a plan: the idea to illustrate, who it's for, what they should grasp at a glance, and the file path. Describe the concept, not the shapes or layout. Tell it to read `drawing.md` in this skill's folder (give the absolute path) and follow it.

The diagram stays open in the browser; the user and the subagent can both edit it at any time.

## When the user writes

While a diagram is in play, run `node SCRIPTS/diagram.mjs changes FILE` before replying: the user may have edited it. When it reports changes, it prints an outline of the diagram with them marked and the path of a render; look at the render.

It also lists the user's notes: comments on the diagram, each saying what it points at or sits beside. Once you've addressed a note, remove it: `node SCRIPTS/diagram.mjs resolve FILE NOTE_ID`.

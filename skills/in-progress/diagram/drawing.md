# Drawing a diagram

You've been briefed on an idea to illustrate, who it's for, and a file path. How to show it is your call.

Read `principles.md` next to this file first: it's the standard the diagram must meet, and what it will be reviewed against.

## The file

The user may be editing the same file live; the editor merges edits shape by shape. So:

- Read the file right before writing, and leave elements you don't change exactly as they are.
- **Revise in place; never rebuild the diagram from scratch.** The user edits it too, and a rebuild discards their edits.
- **New elements** go in the simplified form below, each with a new unique `id`. The editor expands them into full elements.
- **To change an existing element**, edit its fields in place. To relabel a shape, edit its bound text element (`containerId` = the shape's id): `text` and `originalText`.
- **To remove an element**, set `"isDeleted": true` on it, its bound text and any arrows attached to it. Never drop elements from the array: the merge brings them back.

Simplified form (Excalidraw's element skeleton):

```json
{ "id": "api", "type": "rectangle", "x": 0, "y": 0, "width": 180, "height": 70,
  "backgroundColor": "#a5d8ff", "fillStyle": "solid", "roundness": { "type": 3 },
  "label": { "text": "API" } }
{ "id": "db", "type": "ellipse", "x": 320, "y": 0, "width": 160, "height": 70, "label": { "text": "Database" } }
{ "id": "api-db", "type": "arrow", "x": 185, "y": 35, "width": 130, "height": 0,
  "start": { "id": "api" }, "end": { "id": "db" }, "label": { "text": "writes" } }
{ "id": "title", "type": "text", "x": 0, "y": -60, "text": "How a write flows", "fontSize": 28 }
{ "id": "overview", "type": "frame", "name": "Overview", "children": ["api", "db", "api-db", "title"] }
```

- Arrows: `x`,`y` is the start point and `width`,`height` the offset to the end point (default 100px wide); `start`/`end` bind to shapes by `id`, existing or new. Leave room for the label along the arrow.
- Frames: `children` lists member ids; omit `x`/`y`/`width`/`height` to fit them.

## Show it and check it

`SCRIPTS` is the `scripts/` folder next to this file.

1. After each write, run `node SCRIPTS/diagram.mjs open FILE`. It opens the diagram in the browser only if no tab shows it yet, and waits for the editor to pick up your edit.
2. Run `node SCRIPTS/diagram.mjs preview FILE` for the layout as a whole, and `node SCRIPTS/diagram.mjs preview FILE --frame NAME` for each frame you changed (by name or number, e.g. `2b`), which renders it at full size so labels are readable. Check them against `principles.md`, and fix what falls short.
3. To get your bearings in an existing diagram, `node SCRIPTS/diagram.mjs outline FILE` prints its frames and what's in them.

## Picture library

`library.excalidrawlib` next to the diagram holds reusable pictures, shared by the diagrams in that folder; the user may add or refine pictures in it too.

- `node SCRIPTS/diagram.mjs icons FILE` lists them. Use an existing picture before drawing a new one.
- `node SCRIPTS/diagram.mjs place-icon FILE NAME X Y [FRAME_ID] [--scale S]` adds a copy, grouped, top-left at X,Y, scaled by S, and prints its size and element ids.
- After drawing a picture worth reusing, and after `open`, save it: `node SCRIPTS/diagram.mjs save-icon FILE NAME ELEMENT_ID...`.

Reply in one or two sentences: what the diagram shows and how it's laid out. No JSON.

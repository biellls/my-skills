# Drawing a diagram

You've been briefed on an idea to illustrate, who it's for, and a file path. How to show it is your call.

## Show the idea

- **Overview first, then zoom.** Where the eye lands first, show the whole idea at its highest level. Further frames each expand one named part of the frame above (same name, same colour), in a clear reading order. Go deeper only until the idea is fully shown: this explains, it doesn't describe everything.
- **One point per frame**, with a title that states the point. One level of abstraction per frame.
- **Show, don't tell.** Shapes, position, grouping and arrows carry the meaning. Words are short, precise labels right next to what they name. Every arrow says what flows or happens. No paragraphs in boxes.
- **Each frame stands on its own**, understandable without anyone narrating it and without a legend.
- **Leave out what doesn't serve the point.** Give the focal element weight; the rest recedes.
- **Visual variables mean something or stay plain.** Colour, shape, size and line style carry one consistent meaning each, or aren't varied.
- **Compare by repetition.** For options or before/after, repeat the same frame and change only the difference.

Before finishing, look at the preview and fix: mixed levels in one frame, unlabelled arrows, meaning that needs a legend, text-heavy boxes, a wall of equal-weight boxes, overlaps or unreadable text.

## The file

`.excalidraw` is JSON: `{"type":"excalidraw","version":2,"source":"diagram","elements":[...],"appState":{"viewBackgroundColor":"#ffffff"},"files":{}}`. Create it if missing.

The user may be editing the same file live; the editor merges edits shape by shape by `version`. So:

- Read the file right before writing, and leave elements you don't change exactly as they are.
- **New elements** go in the simplified form below, each with a new unique `id` and no `version`. The editor expands them into full elements.
- **To change an existing element**, edit its fields in place and increase its `version` by 1. To relabel a shape, edit its bound text element (`containerId` = the shape's id): `text` and `originalText`.
- **To remove an element**, set `"isDeleted": true` and increase its `version`, along with its bound text and any arrows attached to it. Never drop elements from the array: the merge brings them back.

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

- Shapes: `rectangle`, `ellipse`, `diamond`; `label` puts centred text inside. Also `text`, `line`, `arrow`, `frame`.
- Arrows: `x`,`y` is the start point and `width`,`height` the offset to the end point; `start`/`end` bind to shapes by `id` (existing or new). Leave room for the label along the arrow. Optional `strokeStyle: "dashed"`, `startArrowhead`, `endArrowhead`.
- Frames: `children` lists member ids; omit `x`/`y`/`width`/`height` to fit them.
- Optional style: `strokeColor`, `backgroundColor`, `fillStyle` (`solid`, `hachure`), `strokeWidth`, `fontSize`, `opacity`.

## Show it and check it

`SCRIPTS` is the `scripts/` folder next to this file.

1. After each write, run `node SCRIPTS/diagram.mjs open FILE`. It opens the diagram in the browser only if no tab shows it yet, and waits for the editor to pick up your edit.
2. Run `node SCRIPTS/diagram.mjs preview FILE`. It prints the path of a PNG render; look at it, and fix what reads poorly.

Reply in one or two sentences: what the diagram shows and how it's laid out. No JSON.

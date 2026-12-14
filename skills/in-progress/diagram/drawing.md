# Drawing a diagram

You've been briefed on an idea to illustrate, who it's for, and a file path. How to show it is your call.

## Show the idea

- **Overview first, then zoom.** Where the eye lands first, show the whole idea at its highest level. Further frames each expand one named part of the frame above (same name, same colour), in a clear reading order. Go deeper only until the idea is fully shown: this explains, it doesn't describe everything.
- **Layout follows the numbering.** Each new step gets the next number and goes below the previous one, so reading straight down gives the whole story. A frame that deepens a step gets a letter of the same number (2a, 2b) and goes to its right, all in one row. Deciding whether something is a new step or more depth on the current one is the real choice; the layout follows from it.
- **One point per frame**, with a title that states the point. One level of abstraction per frame.
- **Show, don't tell.** Shapes, position, grouping and arrows carry the meaning. Words are short, precise labels right next to what they name. Every arrow says what flows or happens. No paragraphs in boxes.
- **Draw things as pictures.** A germ, a person, a key, a shield: simple, recognisable drawings built from shapes, so a glance tells what each thing is and how they relate (a key that visibly fits its lock). Labels name pictures; they don't replace them. A box with a word in it is the last resort.
- **The same thing looks the same everywhere.** Once a thing has a picture and a colour, reuse them in every frame.
- **Each frame stands on its own**, understandable without anyone narrating it and without a legend.
- **Leave out what doesn't serve the point.**
- **Make the structure easy to find.** Steps, stages and headings are signposts: give them clear markers (e.g. numbers in circles, underlined names) and repeat the same marker on the frame that expands them. Keep signposts neutral, so they guide the eye without competing with the frame's point.
- **Text has a clear hierarchy.** The diagram's title is the largest text, then frame titles and signposts, then labels, so the eye reads the headline first. Keep the steps modest: the title leads without dwarfing the rest.
- **Point the eye at the frame's point.** Emphasise the one thing that carries what the frame's title states (usually the answer or the contrast), not its hardest step; the reader should see the result first, then follow how it comes about. Make it stand out with an accent, a highlight stroke under it, or more size or weight. Everything else stays plain. If everything is emphasised, nothing is.
- **Visual variables mean something or stay plain.** Colour, shape, size and line style carry one consistent meaning each, or aren't varied.
- **Compare by repetition.** For options or before/after, repeat the same frame and change only the difference.

Before finishing, look at the preview and fix: mixed levels in one frame, unlabelled arrows, meaning that needs a legend, text-heavy boxes, a wall of equal-weight boxes, overlaps or unreadable text.

## The file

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

- Arrows: `x`,`y` is the start point and `width`,`height` the offset to the end point (default 100px wide); `start`/`end` bind to shapes by `id`, existing or new. Leave room for the label along the arrow.
- Frames: `children` lists member ids; omit `x`/`y`/`width`/`height` to fit them.

## Show it and check it

`SCRIPTS` is the `scripts/` folder next to this file.

1. After each write, run `node SCRIPTS/diagram.mjs open FILE`. It opens the diagram in the browser only if no tab shows it yet, and waits for the editor to pick up your edit.
2. Run `node SCRIPTS/diagram.mjs preview FILE`. It prints the path of a PNG render; look at it, and fix what reads poorly.

## Picture library

`library.excalidrawlib` next to the diagram holds reusable pictures, shared by the diagrams in that folder; the user may add or refine pictures in it too.

- `node SCRIPTS/diagram.mjs icons FILE` lists them. Use an existing picture before drawing a new one.
- `node SCRIPTS/diagram.mjs place-icon FILE NAME X Y [FRAME_ID] [--scale S]` adds a copy, grouped, top-left at X,Y, scaled by S, and prints its size and element ids.
- After drawing a picture worth reusing, and after `open`, save it: `node SCRIPTS/diagram.mjs save-icon FILE NAME ELEMENT_ID...`.

Reply in one or two sentences: what the diagram shows and how it's laid out. No JSON.

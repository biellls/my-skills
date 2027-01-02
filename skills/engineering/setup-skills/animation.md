# Animation

The animated videos made in this repo are a **series**: they should clearly belong together, even when they're made weeks apart in different sessions. This doc says what the series keeps for that, and what to agree before making anything.

Everything is animated in code, with HyperFrames.

## What a series keeps

```text
SERIES.md                what the series is, who it's for, its tone, and and why it looks the way it does
style/                   the look: palette, lettering, backgrounds, transitions
characters/<name>/       a character who comes back
places/<name>/           a place that comes back
videos/<name>/           one video
├── story.md             the story and scenes agreed for it
├── looks/               characters and places seen only in this video
└── film/                its HyperFrames project
```

`style/` and each character and place hold the same three things:

- **Sheets** (`sheet*.png`): the look the user approved. For a character, that's its angles, expressions and poses, and frames from its movements in order.
- **`notes.md`**: the few things that make it recognisable and never change, such as proportions, colours or the way someone hesitates before moving. Everything else is free.
- **`examples/`**: working code for how it's drawn and how it moves, with one line in each file saying what it shows.

**Examples are there to copy and change, not a fixed kit.** A scene can do anything the examples don't show, as long as the result still fits the sheets and notes. Nothing imports them, so changing one never changes a finished video.

- **Start from the series' folders, never from the last video's code.** Small changes would build up from copy to copy.
- **Add to them only what the user approved and a later video would want.** Replace a weaker example instead of keeping both, and keep the sheets matching the examples.
- **Something seen only once stays in its video's `looks/`**, as the same three things. Move it out when it comes back.

## Agreeing a series

Settle these, and write them in `SERIES.md`:

1. **What it is:** what the videos are about, who watches them, what they should feel or understand, and the usual length and shape.
2. **The look:** the style, and the characters and places it starts with, if it has any. Choose them from mockups, by loading the `prototype` skill. More can be added with any video.

Only put in `SERIES.md` what the sheets, notes and examples don't say. It describes the series as it is now, so edit it when something changes.

## Agreeing a video

Settle these in order, proposing each one whole. They take the place of a separate purpose and starting proposal:

1. **Story:** what happens, why the viewer cares and how it ends, with the length and shape (widescreen, vertical). For an explainer, it's the one idea the viewer should understand, and the example that carries it.
2. **Scenes:** for each one, where it is, who's in it, what happens, what has changed by the end, and what we hear. Write any dialogue or narration in full, because it sets the timing.
3. **New scenery and characters:** how each one looks and moves, chosen from mockups by loading the `prototype` skill. Reuse what the series has without asking again.

A very short video may need only one step. Framing and composition can wait for the storyboard, where they're easier to judge.

Write what was agreed in `videos/<name>/story.md`, so that someone who wasn't there could make the video from it. Keep it true if the story changes while the video is made.

## Using HyperFrames

HyperFrames has its own skills for building, checking and rendering. Follow them for that, with these rules on top:

- **Animate in code.** No AI video, avatars or generated footage.
- **Use free, local tools** for voices, music and sound. Ask before anything that costs money or needs an account.
- **Send it nothing.** The answer to its usage notes, feedback and search reports is no, unless the user says otherwise.
- **Set `HYPERFRAMES_NO_TELEMETRY=1` and `HYPERFRAMES_SKIP_SKILLS=1`** when running its commands. The second stops it from suggesting or installing its skills for the whole machine.

## Repo-specific overrides

_(Record any overrides here. Leave blank to use the default.)_

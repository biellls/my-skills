# Animation

The animated videos made in this repo are a **series**: they should clearly belong together, even when they're made weeks apart in different sessions. This doc says what the series keeps for that, and what to agree before making anything.

Everything is animated in code, with HyperFrames.

## What a series keeps

```text
SERIES.md                what the series is, who it's for, its tone, and why it looks the way it does
style/                   the look: palette, lettering, backgrounds, transitions
characters/<name>/       a character who comes back
places/<name>/           a place that comes back
videos/<name>/           one video
├── story.md             the story and scenes agreed for it
├── looks/               characters and places seen only in this video
└── film/                its HyperFrames project
```

`style/` and each character and place hold the same three things:

- **Sheets** (`sheet*.png`): the look the user approved. For a character, that's its angles, expressions and poses, and frames from its movements in order. They're committed, so keep each under about 1 MB.
- **`notes.md`**: the few things that make it recognisable and never change, such as proportions, colours or the way someone hesitates before moving. Everything else is free.
- **`examples/`**: working code for how it's drawn and how it moves, with a few lines in each file saying what it shows and how to use it. They include what draws the sheets, so the sheets can be rendered again. If one needs code from another folder, such as the style's, it says so.

A character who speaks also has a voice, which stays as fixed as its look: `voice.wav`, a short recording the user approved, and in its notes, the model and voice that made it and the directions for how it speaks. A narrator is a character too. If it's never seen, its folder holds only the voice and the notes.

Any of these folders can also have **`sounds/`**: effects the user approved and a later video would want, such as a character's gasp, a place's background or a transition's swish. A `CREDITS.md` beside them says where each came from and its licence.

**Examples are there to copy and change, not a fixed kit.** A scene can do anything the examples don't show, as long as the result still fits the sheets and notes. Nothing imports them, so changing one never changes a finished video.

- **Start from the series' folders, never from the last video's code.** Small changes would build up from copy to copy.
- **Add to them only what the user approved and a later video would want.** Replace a weaker example instead of keeping both, and keep the sheets matching the examples.
- **Something seen only once stays in its video's `looks/`**, as the same three things. Move it out when it comes back.

## Agreeing a series

Settle these in order. They take the place of a separate purpose and starting proposal:

1. **What it is:** what the videos are about, who watches them, what they should feel or understand, and the usual length and shape.
2. **The voice model**, if anyone speaks, and its cost. Agree it here, once for the series.
3. **The look and voices:** the style, and the characters and places it starts with, if it has any. Choose them from mockups, by loading the `prototype` skill. More can be added with any video.

Looks and voices go in their own folders. The rest goes in `SERIES.md`, which describes the series as it is now, so edit it when something changes.

## Agreeing a video

First read `SERIES.md`, the sheets and notes, and the stories of past videos. Then settle these in order, proposing each one whole. They take the place of a separate purpose and starting proposal:

1. **Story:** what happens, why the viewer cares and how it ends, with the length and shape (widescreen, vertical). For an explainer, it's the one idea the viewer should understand, and the example that carries it.
2. **Scenes:** for each one, where it is, who's in it, what happens, what has changed by the end, and what we hear, or that it's silent. Write any dialogue or narration in full, because it sets the timing.
3. **New scenery and characters:** how each one looks and moves, chosen from mockups by loading the `prototype` skill. Reuse what the series has without asking again.

A very short video may need only one step. Framing and composition can wait for the storyboard, where they're easier to judge.

Write what was agreed in `videos/<name>/story.md`, so that someone who wasn't there could make the video from it. Keep it true if the story changes while the video is made.

## Using HyperFrames

HyperFrames has its own skills for building, checking and rendering. Follow them for that, with these rules on top:

- **No AI video**, avatars or generated footage.
- **Voices:** use the model named in `SERIES.md`. We suggest Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`), which takes directions on how to say each line, costs a few cents a minute and needs `GEMINI_API_KEY` in the environment. Kokoro is free and works offline, but can't be directed.
  - If the key is missing, ask the user to set it. Never replace an agreed voice with another.
  - For Gemini, load the `media-use` skill and use its audio engine with `"provider": "gemini"`, not `hyperframes tts`, which is only Kokoro.
  - The engine takes one voice per run. Run it once for each voice, with `--only tts`, or it may make paid music too, and with its own `--out` and line ids, or it overwrites the last run. A line's `style` replaces the character's directions, so repeat them in it.
- **Sound effects:** use the series' own first. Then look for real recordings on Openverse, which needs no account but limits searches per day. HyperFrames' bundled effects are mostly interface clicks and whooshes. Keep any credits they ask for.
- **Music:** use free tools that need no account. Make it in a run with `GEMINI_API_KEY` and `GOOGLE_API_KEY` set to empty, or it uses a paid model with that key. Ask before anything else that costs money, and before downloading a music model.
- **Skip its HeyGen sign-in**, which it offers for voices and music.
- **Send it nothing.** The answer to its usage notes, feedback and search reports is no, unless the user says otherwise.
- **Set `HYPERFRAMES_NO_TELEMETRY=1` and `HYPERFRAMES_SKIP_SKILLS=1`** when running its commands. The second stops it from suggesting or installing its skills for the whole machine.

## Repo-specific overrides

_(Record any overrides here. Leave blank to use the default.)_

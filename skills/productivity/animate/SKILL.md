---
name: animate
description: Make an agreed video in the look of its series, with a storyboard and a preview to approve.
disable-model-invocation: true
---

# Animate

Make the video the user points to from its `story.md`, so that it clearly belongs to its series.

## Read first

- `docs/agents/animation.md`: what a series keeps and how it's used. If it's missing, recommend the user run `/setup-skills`.
- The video's `story.md`. If the video was agreed in this conversation but not written down, write it. If it hasn't been agreed, recommend the user run `/align`.
- `SERIES.md`, `style/`, and the folder of every character and place in the story. Look at the sheets, and read the notes and examples.

Work in the worktree and branch that hold the story. If it's already on the default branch, create a new worktree and branch from the latest `origin/<default-branch>`.

## Using HyperFrames

Load the `hyperframes` skill before each step below and follow it for how to build, check and render. If it isn't installed, recommend the user run `/setup-skills`, which installs it in this repo. It's written to run a whole film by itself, so where they differ, these win:

- **The story is settled.** Skip its storylines and work from `story.md`.
- **The look is the series'.** Write its `SPEC.md` from the series' style, sheets and notes. What the series does on purpose is never a default to avoid.
- **Everything is animated in code.** No AI video, avatars or generated footage. Use free, local tools for voices, music and sound, and ask before anything that costs money or needs an account.
- **Send nothing to HyperFrames.** The answer to its usage notes, feedback and search reports is no, unless the user says otherwise. Set `HYPERFRAMES_NO_TELEMETRY=1` when running its commands.
- **The user approves twice**, at the storyboard and at the preview. Don't stop for anything else the skill would ask about approach or style.

## 1. Storyboard

Pose the key moment of every scene, starting from the series' examples, and show the user the stills as a storyboard. Compare them with the sheets yourself first. Say what you added that the story doesn't mention.

If something new that matters to the story has no agreed look, load the `prototype` skill and agree it first.

Wait for the user to approve the storyboard, and change only the frames they comment on.

## 2. Animate

Animate from the approved stills. Movement is where videos most often go wrong while every still looks right, so check each important movement as a sequence of frames: contact with the ground and with props, what moves first, the pauses, and the frames on either side of each cut.

## 3. Review

Do HyperFrames' own review. Then start a fresh sub-agent with the story, `SERIES.md`, the sheets and notes, and the commands to see any moment of the film. It only reports:

- **Does it belong to the series?** Anything that looks or moves unlike its sheet or notes.
- **Does it tell the story?** It describes what happens from the film alone, then compares that with `story.md`.
- **Is anything broken?** Movement, timing, overlaps, unreadable text, and sound that's missing or out of place.

A finding is a claim to evaluate, not an order. Fix what you agree with, and have the changed moments checked again.

## 4. Preview

Give the user the preview, and mention any finding you didn't fix. Change what they ask for until they approve it. If a comment is about the series and not only this video, such as how a character should react, it belongs in the series' notes too.

## 5. Finish

1. Render the final file and check it: its length, size, sound, and a few frames.
2. Update the series as `docs/agents/animation.md` says: new looks, expressions, movements, places and transitions worth reusing. Render the sheets again if they changed, and look at them.
3. Commit the video's source and the series' changes, but not the rendered file.

Tell the user where the rendered file is, and that it's only in this worktree. Say what you added to the series, and anything you couldn't check.

---
name: animate
description: Make an agreed video in the look of its series, with a storyboard and a preview to approve.
disable-model-invocation: true
---

# Animate

Make the video the user points to from its `story.md`, so that it clearly belongs to its series.

## Read first

- `docs/agents/animation.md`: what a series keeps, and the rules for using HyperFrames. If it's missing, recommend the user run `/setup-skills`.
- The video's `story.md`. If the video was agreed in this conversation but not written down, write it. If it hasn't been agreed, recommend the user run `/align`.
- `SERIES.md`, `style/`, and the folder of every character and place in the story, including the video's own `looks/`. Look at the sheets, and read the notes and examples.

Work in the worktree and branch that hold the story. If it's already on the default branch, create a new worktree and branch from the latest `origin/<default-branch>`.

## Using HyperFrames

Follow the `hyperframes` skill for how to build, check and render. The project goes in the video's `film/` folder. Delete the `CLAUDE.md` and `AGENTS.md` that `init` adds there, since they send agents straight to HyperFrames. If the skill isn't installed, recommend the user run `/setup-skills`. It's written to run a whole film by itself, so where they differ, these win:

- **The story is settled.** Skip its storylines and work from `story.md`.
- **The look is the series'.** Write its `SPEC.md` from the series' style, sheets and notes. Its list of looks to ban doesn't apply to what the series does on purpose.
- **Skip its `REVIEW.md`.** What's worth keeping goes in the series.
- **The user approves the storyboard and the preview.** Don't stop for anything else the skill would ask about approach or style.

## 1. Storyboard

If something that matters to the story has never been shown to the user, or someone who speaks has no agreed voice, load the `prototype` skill and agree it first.

Load the `hyperframes` skill. Pose the key moment of every scene, compare the stills with the sheets yourself, and show them to the user as a storyboard. Say what you added that the story doesn't mention.

Wait for the user to approve the storyboard, and change only the frames they comment on.

## 2. Animate

Load the `hyperframes` skill. Record any speech first, with each character's voice and directions, because it sets the timing. Check from a transcript that every line says what `story.md` says.

Then animate from the approved stills. Movement is where videos most often go wrong while every still looks right, so check each important movement as a sequence of frames: contact with the ground and with props, what moves first, the pauses, and the frames on either side of each cut.

Once the movement is final, add the sounds `story.md` asks for, with few effects and each one caused by something on screen. You can't hear them, so measure the rendered sound: each effect starts on its frame, and even the quietest stands clear of the background.

## 3. Review

Load the `hyperframes` skill and do its review of a film. Then start a fresh sub-agent with the path of the story, `SERIES.md`, the sheets and notes, and the commands to see any moment of the film, with the settings `docs/agents/animation.md` asks for. It only reports:

- **Does it belong to the series?** Anything that looks or moves unlike its sheet or notes.
- **Does it tell the story?** It writes down what happens in the film before opening `story.md`, then compares them.
- **Is anything broken?** Movement, timing, overlaps, unreadable text, and sound that's missing or out of place.

A finding is a claim to evaluate, not an order. Fix what you agree with, and have the changed moments checked again.

## 4. Preview

Give the user the preview, and mention any finding you didn't fix. If it has sound, list what plays when, and ask them to listen to it. Load the `hyperframes` skill and change what they ask for until they approve it. If a comment is about the series and not only this video, such as how a character should react, it belongs in the series' notes too.

## 5. Finish

1. Load the `hyperframes` skill, render the final file to `film/renders/` and check it: its length, size, sound, and a few frames.
2. Update the series as `docs/agents/animation.md` says. Render the sheets again if they changed, and look at them.
3. Commit the video's source and the series' changes, but not the rendered file.

Tell the user where the rendered file is, and that it's only in this worktree. Say what you added to the series, and that the branch has to be merged for the next video to have it. Mention anything you couldn't check.

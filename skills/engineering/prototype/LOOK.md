# Look Prototype

Show **several clearly different looks** for a style, a character or a place, side by side, then how the chosen one moves. The user picks one, or mixes them, and the result becomes part of the series.

Read `docs/agents/animation.md` for what a series keeps and the rules for using HyperFrames. If it's missing, or HyperFrames' skills aren't installed, recommend the user run `/setup-skills` and stop. Read `SERIES.md` and look at the sheets in `style/`, if they exist: a new character or place has to fit the style already agreed.

## How this differs from the other prototypes

The mockups are throwaway, but the look that wins is kept. So these replace the shared rules 1, 6 and 7:

- Build the mockups in `.scratch/looks/<topic>/`, on the branch you're on, or a new one if that's the default branch. Make sure `.scratch/` is gitignored.
- Record the answer in the series' folders, not on an issue.

Build them as HyperFrames compositions, so the code that wins can become the examples. Use its skills only for how to build and render: what to show and when to stop is decided here.

## 1. Looks

Load the `hyperframes` skill. Make **3 variants**, 5 at most. They have to disagree about something that matters: the shapes, the medium it seems made of, the proportions, how much detail there is. The same drawing in other colours isn't a variant.

- **A style** is judged on a real moment: the same scene in each, with a character in it if the series has any. In a new series, choose the style and its main character together.
- **A character** is shown whole, close up, and with two expressions that are far apart, such as calm and terrified.
- **A place** is shown with a character in it, at the size they'd appear, if the series has any.

Look at the stills yourself and fix what's broken. Then put them on one page, labelled A, B, C, open it for the user, and say in a line each what makes them different.

Expect "B, but with A's colours". Go round again with that until the user is happy with one.

## 2. Movement

A look that works as a still can fall apart when it moves. Load the `hyperframes` skill, render short clips of the chosen one and add them to the page:

- **A character:** the movement that's most its own, such as a hesitation, then how it gets about, a strong reaction, and a few seconds doing nothing.
- **A style:** a transition and how lettering appears, if its videos will have them.
- **A place:** only if something in it moves.

Check them as sequences of frames before showing them, and change them until the user approves.

## 3. Voice

Only if a character speaks and has no voice yet. If the voice is all that's open, such as for a narrator who's never seen, do just this step.

If `SERIES.md` doesn't name a voice model, agree the model and its cost first. Then add 3 clearly different voices to the page, all saying the same line from the story, or one the character might say. Each is a voice plus directions for how it speaks.

## 4. Keep it

Save what was approved where `docs/agents/animation.md` says, in the series or in the one video that uses it: the sheets, the notes, the example code and the voice. Write in the notes what the user reacted to, because that's often what makes it recognisable. Look at the finished sheets and show them to the user, since they're what every later video is compared with. Once they're approved, commit everything except the mockups.

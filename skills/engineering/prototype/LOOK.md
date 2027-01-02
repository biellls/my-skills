# Look Prototype

Show **several clearly different looks** for a style, a character or a place, side by side, then how the chosen one moves. The user picks one, or mixes them, and the result becomes part of the series.

Read `docs/agents/animation.md` for what a series keeps. Read `SERIES.md` and look at the sheets in `style/`, if they exist: a new character or place has to fit the style already agreed.

## How this differs from the other prototypes

The mockups are throwaway, but the look that wins is kept. So:

- Build the mockups in `.scratch/looks/<topic>/`, which is gitignored, without a prototype branch.
- The answer is recorded in the series' folders, not on an issue.

Load the `hyperframes` skill and build the mockups as HyperFrames compositions, so the code that wins can become the examples. Take from it only how to build and render: what to show and when to stop is decided here. Send nothing to HyperFrames: the answer to its usage notes is no, unless the user says otherwise. Set `HYPERFRAMES_NO_TELEMETRY=1` when running its commands.

## 1. Looks

Make **3 variants**, 5 at most. They have to disagree about something that matters: the shapes, the medium it seems made of, the proportions, how much detail there is. The same drawing in other colours isn't a variant.

- **A style** is judged on a real moment: the same scene in each, with a character in it if the series has any.
- **A character** is shown whole, close up, and with two expressions that are far apart, such as calm and terrified.
- **A place** is shown with a character in it, at the size they'd appear.

Look at the stills yourself and fix what's broken. Then put them on one page, labelled A, B, C, open it for the user, and say in a line each what makes them different.

Expect "B, but with A's colours". Go round again with that until the user is happy with one.

## 2. Movement

A look that works as a still can fall apart when it moves. Render short clips of the chosen one and add them to the page:

- **A character:** a walk or however it gets about, a strong reaction, and a few seconds doing nothing.
- **A style:** a transition, and how lettering appears.
- **A place:** only if something in it moves.

Check them as sequences of frames before showing them, and change them until the user approves.

## 3. Keep it

Save what was approved where `docs/agents/animation.md` says: the sheets, the notes and the example code. Write in the notes what the user reacted to, because that's often what makes it recognisable. Look at the finished sheets, then commit them.

Delete the mockups once it's saved.

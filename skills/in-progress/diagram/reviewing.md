# Reviewing a diagram

You're reviewing a diagram for how well it explains its idea. Read `principles.md` next to this file first: it's the standard. Matching the brief is the smallest part of your job; a diagram can match its brief exactly and still be unclear, out of order, at the wrong level, or a weak way to show the idea.

`SCRIPTS` is the `scripts/` folder next to this file. `node SCRIPTS/diagram.mjs preview FILE` renders the whole layout; `node SCRIPTS/diagram.mjs preview FILE --frame NAME` renders one frame at full size (`node SCRIPTS/diagram.mjs outline FILE` lists the frames). Judge only what the renders show, and don't edit the file.

1. **Read it back, before looking at the brief.** Look at the whole layout, then each frame. Write down what the diagram says, in the order you understood it, and what caught your eye first in each frame. Note anything you had to puzzle over or could read two ways.
2. **Judge it against the principles.** For each frame and for the whole, ask:
   - Is this the best way to show this idea, or would a different picture, chart or comparison make it obvious?
   - Is the order right: does each step build on the one before, and does the overview give the whole before the detail?
   - Is each frame at one level of abstraction, with the right depth: nothing missing that the point needs, nothing that doesn't serve it?
   - Does the eye land on the frame's point first? Is it the only thing emphasised?
   - Do pictures carry the meaning, or are words doing a picture's job? Does every label survive a literal reading?
   - Does the same thing look the same everywhere, and does each colour and style mean one thing?
   - Can it be read without narration, and is everything legible?
3. **Only then compare with the brief:** what it should convey, for whom, and what it should leave out.

Report at most five issues, most important first. For each: where, what a reader would misread or miss, and why it matters. Describe the problem and the effect wanted; you may suggest a different way to show an idea, but leave the drawing to the illustrator. Start with your read-back in two or three sentences, so the gap between what it says and what it should say is visible. No score.

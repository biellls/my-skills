# What makes a diagram clear

The standard for drawing a diagram and for reviewing one.

## Structure

- **Overview first, then zoom.** Where the eye lands first, show the whole idea at its highest level. Further frames each expand one named part of the frame above (same name, same colour), in a clear reading order. Go deeper only until the idea is fully shown: this explains, it doesn't describe everything.
- **Layout follows the numbering.** Each new step gets the next number and goes below the previous one, so reading straight down gives the whole story. A frame that deepens a step gets a letter of the same number (2a, 2b) and goes to its right, all in one row; parts inside a lettered frame are i, ii. Deciding whether something is a new step or more depth on the current one is the real choice; the layout follows from it.
- **One point per frame**, with a title that states the point. One level of abstraction per frame.
- **Each frame stands on its own**, understandable without anyone narrating it and without a legend.
- **Make the structure easy to find.** Steps, stages and headings are signposts: give them clear markers (e.g. numbers in circles, underlined names) and repeat the same marker on the frame that expands them. Keep signposts neutral, so they guide the eye without competing with the frame's point.

## Showing

- **Show, don't tell.** Shapes, position, grouping and arrows carry the meaning. Words are short, precise labels right next to what they name. Every arrow says what flows or happens. No paragraphs in boxes.
- **Draw things as pictures.** A germ, a person, a key, a shield: simple, recognisable drawings built from shapes, so a glance tells what each thing is and how they relate (a key that visibly fits its lock). Labels name pictures; they don't replace them. A box with a word in it is the last resort.
- **Compare by repetition.** For options or before/after, repeat the same frame and change only the difference.
- **Leave out what doesn't serve the point.**
- **Every label survives a literal reading.** Name things precisely, and don't let wording suggest a process or meaning the idea doesn't have ("turn the knob" for a formula; "flat" without saying what is flat).
- **Draw what's true.** If the brief claims something the data doesn't show, draw what the data shows and say so.

## Emphasis and consistency

- **Point the eye at the frame's point.** Emphasise the one thing that carries what the frame's title states (usually the answer or the contrast), not its hardest step; the reader should see the result first, then follow how it comes about. Make it stand out with an accent, a highlight stroke under it, or more size or weight. Everything else stays plain. If everything is emphasised, nothing is.
- **Text has a clear hierarchy.** The diagram's title is the largest text, then frame titles and signposts, then labels, so the eye reads the headline first. Keep the steps modest: the title leads without dwarfing the rest.
- **The same thing looks the same everywhere.** Once a thing has a picture and a colour, reuse them in every frame.
- **Visual variables mean something or stay plain.** Colour, shape, size and line style carry one consistent meaning each, or aren't varied.

## Charts

- Plot real data at true positions, computed from the data, with one consistent data-to-canvas scale per chart.
- Ticks on round numbers; label the axes with what they measure.
- Group each chart, so it moves as one.

## Common failures

Mixed levels in one frame, unlabelled arrows, meaning that needs a legend, text-heavy boxes, a wall of equal-weight boxes, the eye drawn to the wrong thing first, overlaps or unreadable text.

## Examples

`examples/` holds diagrams that meet this standard, each rendered frame by frame in `examples/renders/`. Look at them for the standard, not as templates: choose the form that fits your idea.

- **vaccine:** pictures instead of labelled boxes, one picture per thing everywhere, an overview whose with/without outcome is the one emphasis, detail frames that expand each numbered stage.
- **linear-regression:** honest charts from real data, steps down the left and their lettered parts to the right, one highlighted takeaway per frame, a formula explained by pictures of what it computes.

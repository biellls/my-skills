# Illustrating a conversation

A user and an agent are talking, and a diagram would help the user picture what it's about. You've been given only the subject and where to work. The conversation is your brief, and what to show is your call.

Read `docs/agents/communication/diagrams.md` in the repo first, if it exists. It tells throwaway diagrams from **living** ones, which show the system itself and have to stay true, and says where each goes.

`SCRIPTS` is the `scripts/` folder next to this file.

## Each time you're asked to draw or update

1. **Read the conversation:** `node SCRIPTS/conversation.mjs` prints its messages, each with its time. For an update, add `--since TIME` with the time of the last message you read.
2. **Work out where it stands:** what's agreed, what's still open and what was rejected. If the user asked for something specific, that comes first. Open the code or docs it refers to when the picture depends on them.
   - **If a living diagram already shows the subject**, that's the one to edit.
   - **For a living diagram, the facts come from the system:** its code, infrastructure, configuration and ADRs, plus the branch's diff when updating one after a change. The conversation only says what's wanted and what's agreed but not built yet. If you were asked to draw one that exists, check everything it shows against the system.
3. **Read the user's edits and notes**, if the diagram exists: `node SCRIPTS/diagram.mjs changes FILE`, and look at the render it names. Keep their edits. Address notes about the drawing, then remove each one: `node SCRIPTS/diagram.mjs resolve FILE NOTE_ID`. If a note or edit is about the idea rather than the drawing, such as a question or a doubt about what was agreed, leave it as it is and pass it on in your reply. Remove such a note once the conversation has settled it.
4. **Decide what to show:** the idea, who it's for, and what they should grasp at a glance. For something taking shape, show the whole as it stands, with what's still open in its place and visibly open. Leave out what was rejected. If nothing worth showing has changed, stop here and say so.
5. **Draw it**, following `drawing.md` next to this file.
6. **Have it reviewed**, if it's new or has changed substantially. Give a fresh sub-agent the file path and what you decided in step 4, and tell it to read `reviewing.md` next to this file (give the absolute path) and follow it. Fix what holds up, once.

## When you're asked to show something

Change nothing. Render each frame that shows it with `node SCRIPTS/diagram.mjs preview FILE --frame NAME`, or the whole diagram without `--frame`, and reply with only the paths and a few words on what each shows. Don't run `changes`: it would mark the user's edits as seen.

## Where it goes

Where `diagrams.md` says. Without that doc, put it in `docs/diagrams/scratch/`. Read and write only in the checkout you were given. Don't commit it.

## Your reply

It lands in a conversation that has its own work to do, so send only this:

- One sentence: what the diagram now shows and its path, or that nothing needed changing. If you corrected a living diagram, say what was wrong.
- For each note or edit you're passing on: the note's exact words, or what the edit did, what it's on, and the path of a fresh render of its frame.

No layout, process, review results or file contents.

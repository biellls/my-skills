# Diagrams

Which diagrams we keep, and where they go. They're Excalidraw files, drawn with the `diagram` skill.

## Two kinds

If it became wrong, would we fix it?

- **No: it's throwaway.** It gets an idea across now, to explore, compare or decide. This is the default.
- **Yes: it's living.** It's the current picture of one part of the system, at one level of zoom, for whoever next needs to understand that part. Edit it in place; git keeps the old versions.

Create a living diagram only when the user asks for one: each has to be kept true from then on.

## Where they go

The path is the level of zoom. Living diagrams are committed; `scratch/` is gitignored, so its files are lost when their worktree is deleted.

```text
docs/diagrams/
├── architecture.excalidraw       the whole system: what runs where, and how a request travels
├── modules.excalidraw            the whole codebase: its modules, and which may use which
├── <part>/
│   ├── overview.excalidraw       the part as a whole
│   └── <topic>.excalidraw        one piece of it
└── scratch/                      throwaways
```

- Add a level only when a box needs a diagram of its own to explain it.
- Views of the same part, such as its code and its infrastructure, sit side by side, or share a diagram when that's clearer.
- To promote a throwaway, move it to its part's folder and commit it.

## Keeping living diagrams true

The user steers by them and may not read the code, so a wrong one is worse than none.

- **If your change alters what a living diagram shows, update it**, in the same branch, by loading the `diagram` skill. That goes for a design you've agreed as much as for code you've written. If no living diagram shows it, there's nothing to do.
- **Tag what's agreed but doesn't exist yet "planned"**, in words, in one colour used for nothing else. Tag a group once rather than each thing in it. Anything untagged is built.
- **What's going away stays, untagged, until it's gone from the system.** Its replacement appears beside it as "planned".
- **Whoever builds a planned part removes its tag**, and corrects the drawing if it was built differently.
- **If two branches changed the same diagram**, take the default branch's file and redo your change on it. Never merge the JSON by hand.
- **If a doc embeds an image of the diagram**, replace the image in the same commit.

## Exceptions

_(Any diagram this repo keeps elsewhere, and why. Drop this section if there are none.)_

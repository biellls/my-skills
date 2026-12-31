# Diagrams

Which diagrams we keep, and where they go. They're Excalidraw files, drawn with the `diagram` skill.

## Two kinds

If it became wrong, would we fix it?

- **No: it's throwaway.** It gets an idea across now, to explore, compare or decide. This is the default.
- **Yes: it's living.** It's the current picture of one part of the system, at one level of zoom, for whoever next needs to understand that part. Edit it in place; git keeps the old versions.

## Where they go

The path is the level of zoom. Living diagrams are committed; `scratch/` is gitignored, so its files are lost when their worktree is deleted.

```text
docs/diagrams/
├── architecture.excalidraw       the whole system
├── <part>/
│   ├── overview.excalidraw       the part as a whole
│   └── <topic>.excalidraw        one piece of it
└── scratch/                      throwaways
```

- Add a level only when a box needs a diagram of its own to explain it.
- Views of the same part, such as its code and its infrastructure, sit side by side, or share a diagram when that's clearer.
- To promote a throwaway, move it to its part's folder and commit it.

## Exceptions

_(Any diagram this repo keeps elsewhere, and why. Drop this section if there are none.)_

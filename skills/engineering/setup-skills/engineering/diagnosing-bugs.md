# Diagnosing bugs

Find the cause and prove it before discussing a fix. A plausible explanation isn't a cause: reading the code shows what could happen, not what did.

The proof is evidence, either records of what happened or a reproduction with the same symptom. When you need to reproduce it, consider a sub-agent that knows the report but not your theory, so it doesn't build a case to fit it.

Work on your own until the cause is proven. Two reasons to stop earlier:

- **You could do harm.** Ask before anything that could disrupt a real system, change real data or be hard to undo, when there's no safer way.
- **You're truly stuck.** What's left needs something only the user has, or would break a rule. Say what you know, what you tried, and why you can't do the rest yourself.

The fix is held to the same standard: it works when the original symptom is gone, not when it should be.

## Where to look

_(Link the project's own docs: where errors, logs and job runs are recorded, how to query the data, how to run it locally, and what's off limits. Where nothing is written down, say it here in a line.)_

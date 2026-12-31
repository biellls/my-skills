# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues. Use the `gh` CLI for all operations. It infers the repo from `git remote -v` when run inside a clone.

## Conventions

- **Create an issue**: `gh issue create --title "..." --body "..."`. Use a heredoc for multi-line bodies.
- **Read an issue**: `gh issue view <number> --comments`, filtering comments by `jq` and also fetching labels.
- **List issues**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` with appropriate `--label` and `--state` filters.
- **Comment on an issue**: `gh issue comment <number> --body "..."`
- **Apply / remove labels**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`
- **Close**: `gh issue close <number> --comment "..."`
- **Set the Issue Type, Priority or a Project's single-select fields, or swap one label for another**: load the `github-tools` skill.

## Linking issues

Both links take the other issue's numeric **database id** (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`), _not_ its `#number` or `node_id`.

- **Sub-issue**: `gh api --method POST repos/<owner>/<repo>/issues/<parent>/sub_issues -F sub_issue_id=<child-db-id>`. Where sub-issues aren't enabled, add the child to a task list in the parent body and put `Part of #<parent>` at the top of the child body.
- **Blocking**: `gh api --method POST repos/<owner>/<repo>/issues/<blocked>/dependencies/blocked_by -F issue_id=<blocker-db-id>`. Where dependencies aren't available, put a `Blocked by: #<n>, #<n>` line at the top of the blocked issue's body.

An issue is unblocked when every blocker is closed.

## Labels

- `needs-definition`: agreed, but it needs a spec before anyone builds it.
- `ready-for-agent`: an agent can pick it up as it is.
- `ready-for-human`: only a person can do it, such as a walkthrough slice.
- `hypothesis`: a decision worth verifying.

## Hypotheses

Decisions worth verifying, per `docs/agents/uncertainty.md`.

- **Epic:** one issue per area, titled `Uncertainty: <area>`. Its body holds the doubts that are only recorded and have no doc to live in yet.
- **Hypothesis issue:** a sub-issue of its area's epic, labelled `hypothesis`, titled with what we assume. One doubt each, so it can be answered and closed. Never make it a sub-issue of the work it affects, and never have it block anything.

```md
**We assume:** <the hypothesis, linking the decision that rests on it>
**Could confirm it:** <who, or which test>
**If it's wrong:** <what happens, and what has to change>
**Verify before:** <what we'd build that makes it hard to change>
```

- **Priority:** by how bad it is if wrong and how unsure we are. Set the milestone that would make it hard to change, if the repo uses them.
- **Status**, if the repo has a Project: `Todo` is to verify, `In Progress` is asked, `Done` is answered. Set **Who can answer** too.
- **Answered:** close it with a comment starting `Confirmed` or `Wrong`, with who or what told us and what changed. If it stopped mattering, close it as not planned.
- **List them:** `gh issue list --label hypothesis`.

## Wayfinding

Used by `/wayfinder`. The **map** is one issue, and its tickets are sub-issues of it, linked and blocked as above.

- **Labels:** `wayfinder:map` on the map, and `wayfinder:research`, `wayfinder:prototype`, `wayfinder:grilling` or `wayfinder:task` on each ticket.
- **Frontier:** the map's open sub-issues, in map order, without an assignee or an open blocker (`issue_dependencies_summary.blocked_by` is 0). List them with `gh api --paginate repos/<owner>/<repo>/issues/<map>/sub_issues`.
- **Claim:** `gh issue edit <n> --add-assignee @me`, before any other work.
- **Resolve:** comment with the answer, close the ticket, then add its line to the map's **Decisions so far**.

## Projects

_(Delete this section if the repo doesn't track issues in GitHub Projects.)_

| Project | Owner | Number | Holds |
| ------- | ----- | ------ | ----- |
| _name_  | _owner_ | _n_ | _what belongs here_ |

- **One Project per issue.** When publishing, add the issue to the single Project whose **Holds** fits best: `gh project item-add <number> --owner <owner> --url <issue-url>`. If two fit, choose the one where the issue's main question lives. Sub-issues go in their parent's Project.
- **Set single-select fields** with the `github-tools` skill. It takes the Project from `AGENT_GITHUB_PROJECT_OWNER` and `AGENT_GITHUB_PROJECT_NUMBER`: set them to the issue's Project.
- **Set the sprint** with `gh project item-edit`, since `github-tools` doesn't handle sprint fields. _(Name the sprint field, or drop this line if the Project has none.)_
- **Uncertainty view:** a board filtered by `label:hypothesis`, grouped by the single-select **Who can answer** field. _(Drop this line if the Project has neither.)_
- **Scope lists to a Project** with GitHub search: add `--search "project:<owner>/<number>"` to `gh issue list`; it combines with `--label` and `--state`. `gh issue view <n> --json projectItems` shows which Project an issue is in.

## When a skill says "publish to the issue tracker"

Create or update a GitHub issue. Functional Issues are normal GitHub issues; implementation Sub-issues are attached to their parent.
Specs are attached as a comment to the issue. Retain the functional definition in the issue description.

## Images

Attach images to the issue, never commit them.

- **Attach:** `gh issue comment <number> --body-file <file> --attach '<image>#<alt text>'`, repeating `--attach` for each one.
- **Download:** `curl -sL -H "Authorization: token $(gh auth token)" -o <file> <url>`. In a private repo, the URL gives a 404 without the token.

## When a skill says "fetch the relevant ticket"

Run `gh issue view <number> --comments`.

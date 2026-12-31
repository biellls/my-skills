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

- `ready-for-agent`: an agent can pick it up as it is.
- `ready-for-human`: only a person can do it, such as a walkthrough slice.

## Projects

_(Delete this section if the repo doesn't track issues in GitHub Projects.)_

| Project | Owner | Number | Holds |
| ------- | ----- | ------ | ----- |
| _name_  | _owner_ | _n_ | _what belongs here_ |

- **One Project per issue.** When publishing, add the issue to the single Project whose **Holds** fits best: `gh project item-add <number> --owner <owner> --url <issue-url>`. If two fit, choose the one where the issue's main question lives. Sub-issues go in their parent's Project.
- **Set single-select fields** with the `github-tools` skill. It takes the Project from `AGENT_GITHUB_PROJECT_OWNER` and `AGENT_GITHUB_PROJECT_NUMBER`: set them to the issue's Project.
- **Set the sprint** with `gh project item-edit`, since `github-tools` doesn't handle sprint fields. _(Name the sprint field, or drop this line if the Project has none.)_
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

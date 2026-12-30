#!/bin/sh
# Open a guardian for a Claude session, in a new herdr tab beside it.
# Usage: open.sh <session address> <session id> <session process>
set -e
address=$1 session=$2 process=$3
guardian=guardian-$process
instructions=$(cd "$(dirname "$0")" && pwd)/guardian.md
transcript=$(ls ~/.claude/projects/*/"$session".jsonl)

label=$(herdr tab get "$HERDR_TAB_ID" | jq -r .result.tab.label)
pane=$(herdr tab create --workspace "$HERDR_WORKSPACE_ID" --label "guardian: $label" --cwd "$PWD" --no-focus | jq -r .result.root_pane.pane_id)

tries=0
until sleep 1 && herdr agent start "$guardian" --kind claude --pane "$pane" -- \
  --append-system-prompt-file "$instructions" --disallowedTools=Edit,Write,NotebookEdit; do
  tries=$((tries + 1)) # the new tab takes a moment to be ready
  [ $tries -lt 5 ]
done

herdr agent prompt "$guardian" "Guard the session '$address'. Its process is $process and its transcript is $transcript"

#!/usr/bin/env bash
# Deletes the merged branches on GitHub, except main and dev. A branch with unmerged commits is kept.
# bash scripts/clean-branches.sh
set -euo pipefail

git fetch --quiet --prune origin '+refs/heads/*:refs/remotes/origin/*'

found=
while read -r sha ref; do
  branch=${ref#refs/remotes/origin/}
  case "$branch" in main | dev | HEAD) continue ;; esac
  found=1
  if [ -z "$(git rev-list -1 "$sha" --not origin/main)" ]; then
    # The lease refuses the deletion if someone pushed to the branch meanwhile.
    git push --quiet --force-with-lease="refs/heads/$branch:$sha" origin ":refs/heads/$branch"
    echo "Deleted: $branch"
  else
    echo "Kept, not merged into main: $branch"
  fi
done < <(git for-each-ref --format='%(objectname) %(refname)' refs/remotes/origin)

[ -n "$found" ] || echo "Nothing to delete: only main and dev."

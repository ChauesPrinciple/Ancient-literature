# PLAYBOOK: deploy (Lane DEPLOY)

## Only on his instruction
1. Run `manager.py check` and `manager.py diff`; report results first.
2. Stage only the files the task changed: `git add "<file>"` for each. Never `git add -A` (untracked test files and backups are in the tree).
3. Commit with the message he approved.
4. `git push origin main`. GitHub Pages publishes from `main`.
5. Report the commit hash.

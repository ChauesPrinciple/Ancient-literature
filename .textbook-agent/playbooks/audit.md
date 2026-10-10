# PLAYBOOK: audit (Lane AUDIT)

## Routine
1. `python .textbook-agent/manager.py check`
2. `python .textbook-agent/manager.py diff`
3. `git --no-optional-locks status --short`
4. Compare the results with MAP.md section 10. New findings are added there with the date; resolved ones are removed when he confirms the fix.

## Keeping documents current
- MAP.md, root `AGENTS.md`, `modules/AGENTS.md`, `assets/AGENTS.md`, and `.windsurf/` files are updated only to match the repository, never to describe planned work as done.
- Counts in documents (terms, lines, pages) are taken from the files, not carried forward.

## Reporting
Group findings by page. For each: what is wrong, how many instances, and the proposed fix. Proposals that would touch primary-text markup (for example, removing links copied from a source site) wait for his decision.

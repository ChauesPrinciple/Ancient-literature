# PLAYBOOK: script_change (Lane SCRIPT)

## glossary.js
- Back up first. Export the term list and definitions before editing and compare after; the count and every definition must match character for character.
- Keep the `<span class="glossary-term">` structure.
- The file also runs the mobile Menu toggle, progress bar, back-to-top, and lazy-loading; a change to one must leave the others working.

## margins.js
- Follow the root `AGENTS.md` section "The Margin" in full.
- Never rename a `data-text` slug or remove the script from a page without his decision about that text's stored notes.
- All stored data renders through `esc()`; the `clean*` validators stay in place.
- Do not paste Firebase keys or instructor emails unless he supplies them.

## index.html accordion
- Keep `aria-expanded`, `aria-controls`, and Enter/Space handling.

## Verify
`manager.py check`, `manager.py diff`, and a browser test he can run; state that behavior was not exercised by the checks.

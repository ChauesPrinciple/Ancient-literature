# PLAYBOOK: style_change (Lane STYLE)

## Rules
- Back up `assets/style.css` to `backups/YYYY-MM-DD_<task>/assets/style.css` first.
- Do not change the fonts (Cinzel, Libre Baskerville, Lato) or the `:root` color tokens without his instruction.
- No `!important`. Do not add another definition of a selector that already has two (`.module-card h3`, `.module-card .btn`, `.welcome-section h2`, `.module-card p`).
- Add new rules at the end in a commented block with date, purpose, and "Content Impact: NONE".
- Use the existing breakpoint, `max-width: 768px`.
- `closure_axiom(1).html` is styled internally; never link `style.css` to it.

## Verify
- `manager.py check` and `manager.py diff` (a style change should report no removed text).
- Describe which templates the change affects: home, module page, primary-text page. Rendering is not covered by the checks; say so.

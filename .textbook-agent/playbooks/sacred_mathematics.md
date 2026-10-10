# PLAYBOOK: sacred_mathematics (Lane SACRED_MATH)

## Source of truth
The root `AGENTS.md` section on `closure_axiom(1).html` is current. `.windsurf/workflows/closure-axiom.md` is out of date on panel count and on the Klein bottle; where they differ, follow the root `AGENTS.md` and flag the workflow file.

## Rules
- The page is self-contained. No `style.css`, no `glossary.js`.
- Panel order 1 to 12 is fixed; pairings are fixed (2 with 3, 6 with 7, 9 with 10).
- Mathematical claims, citations, and caveats (Baez as a blog post, the unverified Nozick chapter, the Klein bottle as contrast) change only on his instruction.
- Canvas drawing uses CSS pixels with `setTransform(dpr,...)` and `dims(id)`; static panels redraw on input only.
- Quote the filename in shell commands.
- Make a dated `.bak` copy before editing, as the existing ones are named.

## Verify
Open the page and exercise every slider in a browser; the manager's checks treat this page as standalone and do not test it.

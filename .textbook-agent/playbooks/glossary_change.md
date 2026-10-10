# PLAYBOOK: glossary_change (Lane GLOSSARY)

## Facts
- `glossary.html` is the page; `assets/glossary.js` holds a separate inline copy used for highlighting.
- The two lists differ today (MAP.md section 10, item 1). Do not reconcile them without his instruction about which is the source.

## Adding or changing a term
1. Get the term and the definition from him or from a source file in the repository (`Literary Terms.docx`, `Terms.docx`). Definitions are academic text; copy exactly, including the source attribution.
2. Add it to both `glossary.html` (alphabetical `.glossary-item` with `<dt>`/`<dd>`) and `glossaryData` in `glossary.js`.
3. Run `manager.py check`; the parity lines should change only by the term added.
4. Update the term count wherever AGENTS files state it.

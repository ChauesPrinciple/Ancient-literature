# AGENTS.md: assets/

This folder contains the three shared resources that every page in the project depends on. Touch these files with extreme care.

---

## Files

### style.css: MASTER STYLESHEET (1,435 lines)

Every HTML file in the project (except `closure_axiom(1).html`) links to this file. It is the only stylesheet that matters.

**Do not:**
- Delete any rule without verifying no page depends on it
- Add `!important` declarations
- Change font families (Cinzel, Libre Baskerville, Lato)
- Change color variables or brand colors

**Repeated selectors (do not add more):**
- `.modules-grid` is defined at lines 781 and 1298
- `.modules-grid .module-card` is defined at lines 792 and 1308
- `.modules-grid .module-card h3` (1314) and `.modules-grid .module-card .btn` (1320) override `.module-card h3` (883) and `.module-card .btn` (927)
- Selectors repeated inside the `max-width: 768px` media blocks are intended responsive overrides

If asked to consolidate, keep the later definition (later in cascade order = higher precedence) unless visual testing proves otherwise.

---

### glossary.js: AUTO-HIGHLIGHTING (329 lines)

Runs on every module page. Wraps the 66 defined literary terms in `<span class="glossary-term">` elements with tooltip definitions.

**The 66 terms (must remain exactly as defined, and must match `glossary.html` word for word):**
Abject, Allegory, Alliteration, Allusion, Anathema, Antagonist, Apostrophe, Archetype, Aristeia, Canto, Catharsis, Chivalric, Climax, Comitatus, Courtly Love, Cultural Area, Denouement, Deus Ex Machina, Dharma, Diction, Didactic, Epithet, Exposition, Feudalism, Figure Fulfillment, Foreshadowing, Frame Narrative, Hero, Heroic System, Hubris, Hyperbole, Imagery, In media res, Intertextuality, Irony, Juxtaposition, Karma, Kenning, MacGuffin, Metafiction, Metaphor, Metonymy, Monotheistic, Motif, Narrator, Orientalism, Parody, Personification, Point of View, Polytheistic, Post Traumatic Stress Disorder, Propaganda, Protagonist, Redress, Satire, Semiotics, Simile, Soliloquy, Subtext, Symbolic, Syncretic, Syndesis, Themis, Verisimilitude, Wergild, Zero Sum

**Rules for modifying glossary.js:**
1. Never delete or rename a term
2. Never alter a definition: these are academic definitions
3. If optimizing (e.g., moving regex compile outside the loop), export all 66 terms to a text file first, verify count = 66, verify definitions character-perfect, then make the change, then verify again
4. Do not change the `<span class="glossary-term">` structure: CSS and any future JS depends on this class name

The file also runs the mobile sidebar "Menu" toggle, the reading progress bar, the back-to-top button, and lazy-loading of images after the first. The term regex is compiled once, before the DOM walk.

---

### media/: Images and Media

Hero images and other visual assets. Do not rename or delete files without checking all HTML files that reference them. Image filenames are hardcoded in HTML `src` attributes.

---

## What closure_axiom(1).html Does NOT Use

`closure_axiom(1).html` is fully self-contained. It has its own internal `<style>` block and `<script>`. It does **not** load:
- `assets/style.css`
- `assets/glossary.js`

Do not add those links to it. See the root `AGENTS.md` and `.windsurf/workflows/closure-axiom.md` for its separate architecture.

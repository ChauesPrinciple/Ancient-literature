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

Runs on every module page. Defines 160 terms. Wraps matching terms (the original 70 on primary readings) in `<span class="glossary-term">` elements with tooltip definitions.

**The 160 terms (must remain exactly as defined, and must match `glossary.html` word for word):**
Abject, Agon, Allegory, Alliteration, Alliterative Verse, Allusion, Anagnorisis, Analepsis, Anaphora, Anathema, Antagonist, Antihero, Antithesis, Apostrophe, Archetype, Aristeia, Aside, Assonance, Asyndeton, Binary Opposition, Blank Verse, Caesura, Canto, Catalogue, Catharsis, Chanson de Geste, Characterization, Chevalier, Chiasmus, Chivalric, Chorus, Climax, Comitatus, Conceit, Connotation, Consonance, Cosmogony, Couplet, Courtly Love, Cultural Area, Dactylic Hexameter, Denotation, Denouement, Deus Ex Machina, Dharma, Dialogism, Diction, Didactic, Diegesis, Dramatic Irony, Dramatic Monologue, Ekphrasis, Elegy, Embedded Narrative, Enjambment, Epic, Epic Simile, Epiphany, Epistolary Form, Epithet, Euphemism, Exemplum, Exposition, Fable, Fabliau, Fabula, Feudalism, Figure Fulfillment, Focalization, Foil, Foreshadowing, Frame Narrative, Genre, Hamartia, Hauberk, Hero, Heroic Couplet, Heroic System, Heteroglossia, Hubris, Hyperbole, Iambic Pentameter, Imagery, In medias res, Intertextuality, Invocation, Irony, Juxtaposition, Karma, Katabasis, Kenning, Laisse, Largesse, Litotes, MacGuffin, Malapropism, Medieval Romance, Metafiction, Metaphor, Meter, Metonymy, Mimesis, Mock Epic, Monotheistic, Motif, Narratee, Narrator, Onomatopoeia, Oral Formula, Oral Tradition, Orientalism, Oxymoron, Paradox, Parallelism, Paratext, Parody, Peripeteia, Persona, Personification, Point of View, Polyphony, Polysyndeton, Polytheistic, Post-Traumatic Stress Disorder, Prolepsis, Prologue, Propaganda, Protagonist, Redress, Refrain, Register, Revenge Tragedy, Rhyme Scheme, Satire, Scansion, Semiotics, Signified, Signifier, Simile, Situational Irony, Sjuzhet, Soliloquy, Stanza, Stichomythia, Subtext, Symbol, Symbolic, Syncretic, Syndesis, Synecdoche, Terza Rima, Theme, Themis, Tragedy, Unreliable Narrator, Vassal, Verbal Irony, Verisimilitude, Wergild, Zero Sum

**Rules for modifying glossary.js:**
1. Never delete or rename a term
2. Never alter a definition: these are academic definitions
3. If optimizing (e.g., moving regex compile outside the loop), export all 160 terms to a text file first, verify count = 160, verify definitions character-perfect, then make the change, then verify again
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

# AGENTS.md: Ancient Literature (ENGL-2310)

## What This Project Is

A complete online academic textbook for **ENGL-2310: Early World Literature**, taught by Professor Robert Ladd. It is a static HTML/CSS/JS website: no build system, no framework, no package.json. Every file is a standalone HTML page. The course covers ancient and medieval world literature through three philosophical lenses across 15 modules.

**Live site:** deployed via GitHub (repository: ChauesPrinciple/Ancient-literature, branch: main)

---

## Tech Stack

- **Pure HTML5 + vanilla JavaScript + CSS3**: no React, no Vue, no bundler
- **Google Fonts:** Cinzel (display headings), Libre Baskerville (body headings), Lato (body text)
- **No npm, no node_modules, no build step**: edit files and push; that's it
- **Git workflow:** `git add`, `git commit -m "..."`, `git push origin main`
- **Filename with parentheses:** always quote `"closure_axiom(1).html"` in shell commands

---

## File Structure

```
/
├── AGENTS.md                          ← this file
├── index.html                         ← landing page (accordion navigation)
├── glossary.html                      ← 160 literary terms with search
├── video_gallery.html                 ← supplementary video library
├── references.html                    ← works cited / citations
├── closure_axiom(1).html              ← Sacred Mathematics (Dante geometry)
├── assets/
│   ├── style.css                      ← MASTER stylesheet (1,435 lines)
│   ├── glossary.js                    ← defines 160 terms; also runs the mobile menu toggle, reading progress bar, back-to-top button, and image lazy-loading
│   ├── margins.js                     ← social annotation layer for primary-text pages (see "The Margin" below)
│   └── media/                         ← hero images and media
├── classwork/                         ← 20 class-work pages (16 discussions + 4 Final Work pages), one shared layout
└── modules/
    ├── module-1-introductions/        ← 3 files
    ├── module-2-cosmogonies/          ← 5 files
    ├── module-3-gilgamesh/            ← 4 files
    ├── module-4-the-inferno/          ← 4 files
    ├── module-5-don-quixote/          ← 4 files
    ├── module-6-the-iliad/            ← 6 files
    ├── module-7-the-bhagavad-gita/    ← 4 files
    ├── module-8-beowulf/              ← 4 files
    ├── module-9-song-of-roland/       ← 4 files
    ├── module-10-hamlet/              ← 5 files
    ├── module-10-atsumori/            ← 3 files (the other play for Module 10)
    ├── module-11-medea/               ← 7 files
    ├── module-12-one-thousand-and-one-nights/  ← 4 files
    ├── module-13-the-wife-of-bath/    ← 4 files
    ├── module-14-the-book-of-the-city-of-ladies/  ← 4 files
    └── module-15-final-work/          ← 4 files
```

**Do not modify:**
- `extracted/`, `extracted_pages/`, `source_citation_extracted/`, and all other `*_extracted/` folders: legacy backup content
- `.imscc`, `.docx`, `.zip`, `.txt` dump files: source documents, reference only

---

## Course Structure

### Three Chapters, Three Philosophical Lenses

**Chapter I: The Drive**: Ernest Becker, *Terror Management Theory*
- Module 1: Foundations (hero systems)
- Module 2: Cosmogonies (Works & Days, Popol Vuh)
- Module 3: Gilgamesh
- Module 4: The Inferno
- Module 5: Don Quixote

**Chapter II: The Warrior**: Dr. Jonathan Shay, *Achilles in Vietnam*
- Module 6: The Iliad (includes chapter intro)
- Module 7: The Bhagavad Gita
- Module 8: Beowulf
- Module 9: Song of Roland
- Module 10: Hamlet

**Chapter III: The Woman**: Julia Kristeva, Feminist Semiotics
- Module 11: Medea (includes chapter intro)
- Module 12: One Thousand and One Nights
- Module 13: The Wife of Bath
- Module 14: The Book of the City of Ladies
- Module 15: Final Work

### Standard Module Pattern (most modules have 3 pages)
1. Background & Summary: historical context, author bio
2. Text: primary reading (often full text)
3. Professor's Analysis: philosophical lens applied to the text

Exceptions: Module 1 has 2 pages; Module 2 has 4 (two primary texts); Module 6 has 4 (Chapter Two introduction); Module 10 has 4 (the Olivier film page) for Hamlet and 3 for Atsumori; Module 11 has 5 (Chapter Three introduction and the Oxford performance).

### Module 10: Hamlet or Atsumori
Students read one of two plays. The Background, Text and Analysis pages of both plays open with `nav.play-choice` ("Module 10 Background: Hamlet | Atsumori"), which links to the same page for the other play. The choice stays on the page, not in the sidebar. The `note-area` class keeps it out of the line-number index.

### Class Work (moved out of the textbook on 2026-12-25)
All discussions and the Final Work assignments live in `classwork/` and are listed under the "Class Work" tab on the home page, below Chapter III. The textbook no longer links them from module sidebars or previous/next chains; the last page of each module carries one `aside.classwork-link` to its class work (the numbering script and the project check skip that element). Each old address under `modules/` is a short forwarding page (`meta http-equiv="refresh"`), kept so links already in Brightspace still work: do not delete them. `modules/module-15-final-work/` holds forwarding pages only. Class-work pages keep their original `data-section` keys (for example `m8-05`).

---

## ABSOLUTE RULES: Read Before Touching Anything

### 1. Zero Content Loss
**NEVER** delete or modify any of the following:
- Text content, prose, analysis, quotations
- Citations, author names, dates, historical facts
- Philosophical concepts and definitions (Becker, Shay, Kristeva, Campbell, Weil)
- Video URLs or embedded content sources
- The 160 glossary terms and their definitions (see `assets/AGENTS.md`)
- Navigation links (prev/next between modules)

### 2. Permitted Changes
- CSS styling (visual only)
- Adding ARIA attributes (accessibility)
- Adding or improving JavaScript functionality
- Wrapping existing HTML in semantic containers
- Adding new files
- Reorganizing CSS rules (only if rendered output is identical)

### 3. Backup Before Major Changes
For any change touching more than one file, or modifying `assets/style.css`, create a timestamped backup first.

### 4. Verify After Every Change
- Check that all text content is unchanged
- Verify navigation links still work
- Test in browser before committing

---

## HTML Template Structure

Every module page follows this structure:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- meta, title, Google Fonts, link to assets/style.css -->
</head>
<body>
  <!-- Sidebar navigation with dropdown -->
  <main>
    <!-- Content area -->
  </main>
  <!-- Footer: prev/next navigation -->
  <!-- Site footer: CC license -->
  <script src="../../assets/glossary.js"></script>
</body>
</html>
```

**Every page loads `glossary.js`**: it defines 160 literary terms. Do not remove this script tag.

**Relative paths matter.** Pages in `modules/module-X-name/` use `../../assets/` to reach the assets folder. Pages in root use `assets/`.

---

## CSS Rules

The **only** stylesheet that matters is `assets/style.css`. It is 1,435 lines and covers everything.

**Repeated selectors in style.css** (do not add more):
- `.modules-grid` is defined at lines 781 and 1298
- `.modules-grid .module-card` is defined at lines 792 and 1308
- `.modules-grid .module-card h3` (1314) and `.modules-grid .module-card .btn` (1320) override `.module-card h3` (883) and `.module-card .btn` (927)
- Selectors repeated inside the `max-width: 768px` media blocks are intended responsive overrides

---

## JavaScript Rules

`assets/glossary.js` runs on every page. It:
- Compiles one combined regex for the applicable terms, once, before walking the DOM
- Walks the DOM and wraps matching terms in `<span class="glossary-term">` elements with tooltips
- Runs the mobile sidebar "Menu" toggle (`.nav-toggle`), the reading progress bar, the back-to-top button, and lazy-loading of images after the first

The definitions in `glossaryData` match `glossary.html` word for word. Any term added or changed goes into both files. Do not modify `glossary.js` without preserving all 160 term definitions exactly.

---

## Professor Ladd's Voice and Feedback Style

When writing or editing any course content, teaching materials, assignment prompts, or discussion guidance, follow these rules:

### Tone
- Direct but warm
- Diagnose root causes, not symptoms
- Concrete and specific: never vague
- Conditional framing: "Try...", "You could...", "Think about..."

### Forbidden Words/Phrases
- "sharp" (word)
- "Excellent work!", "Great job!", "Well done!", "Keep up the good work!"
- Em dashes (U+2014) anywhere in feedback
- "The [Name] response": use "Your response to [Name]"
- Any cross-student comparisons whatsoever

### Student Writing Requirements (ENGL-2310)
Forbidden in student submissions:
- "I think", "I believe", "I want to talk about"
- Second person ("you", "your") in academic writing
- Plot summary instead of analysis
- Biography unless directly relevant
- Opening with a simple sentence or statement of fact
- Informal register

Required:
- Theoretical framework applied (Becker, Campbell, Shay, Weil, Kristeva)
- Evidence rooted in the text
- MLA formatting
- Challenges ideas: no "I agree" posts

---

## closure_axiom(1).html: Sacred Mathematics

This file is special. It is a fully self-contained interactive mathematics visualization page. It has its own internal CSS and JavaScript: it does **not** load `assets/style.css` or `glossary.js`.

See `.windsurf/workflows/closure-axiom.md` for the complete agent workflow covering its architecture, domain knowledge (S³ geometry, qibla calculation, Dante's cosmos), canvas inventory, drawing functions, and hard rules from previous sessions.

**Quick reference, 14 panels (5 parts, 12 numbered sections + references):**

Part I. Closure:
1. Platonic Solids: five closures, Euler V−E+F=2

Part II. The triangle, and the sphere it is drawn on:
2. Sacred Triangle: spherical triangle (North Pole, Observer, Mecca)
3. Qibla: Al-Bīrūnī's spherical trig on S²/S³ (sections 2+3 side by side in .wrap)
4. Astrolabe: stereographic projection from south celestial pole to equatorial plane; conformality test; qibla triangle overlay

Part III. The three-sphere:
5. Ladder: S⁰ → S¹ → S² → S³ dimension explorer
6. Dante's S³: ψ-slices showing spheres growing to Primum Mobile, shrinking to God
7. The Rope (journey): Dante's world-line (Hell/Purgatory/Celestial/Empyrean); down-becomes-up inversion; Klein bottle canvas showing 4D-in-3D self-intersection with 4D rotation slider
8. Coordinates: ψ/θ/φ explorer
9. Geodesic: great circle on S³; γ(t) = cos t · u + sin t · v; tilt controls ψ range
10. Whole Object: S³ by stereographic projection (Peterson model + Florensky vs Peterson framing)

Part IV. What the geometry costs:
11. Ladder of Vision: Boethius/Leibniz/Dante on free will and eternal vision; 3D/4D/5D metaphor

Part V. The question that won't die:
12. Why Is There Something Rather Than Nothing?: Leibniz's PSR applied to existence itself; 7 attempts visualized as a chain of nodes (cQuestion canvas) where each explains one link and assumes the next; connects the page's closure arc to its philosophical limit

**Canvas IDs (14):** cSolids, cTriangle, cSphere, cQS3, cAstro, cLadder, cRope, cDante, cCoord, cPilgrim, cFull, cVision, cQuestion, cKlein

**ψ-mapping (Peterson's model):**
- ψ=0: Satan (Earth's center): pole
- ψ≈0.15: Earth's surface
- ψ≈0.30: Top of Purgatory (approximately Moon's sphere)
- ψ=π/2: Primum Mobile: equator, maximum S² (where hemispheres glue)
- ψ=π: God (punto): pole
- Celestial spheres GROW from Purgatory to Primum Mobile
- Empyrean angelic orders SHRINK from Primum Mobile to God

**Hard rules for this file:**
- Panel 10 (whole object) uses stereographic projection of S³ (from Satan's pole) via `cFull`.
- Panel 7 (journey) includes a Klein bottle canvas (`cKlein`) shown as a CONTRAST to Dante's inversion, not a parallel. The Klein bottle provably cannot embed in R³ at any rotation angle; the 4D rotation slider changes which crossings are visible but cannot remove them all. S³ is smooth, simply connected, and orientable at ψ=0; the "down becomes up" inversion is a coordinate artifact of polar coordinates (θ becoming undefined at the pole), not a topological crossing. The Klein bottle is non-orientable; S³ is orientable. The two phenomena are unrelated. The previous claim that rotation "opens the self-intersection into a clean tube" was mathematically false and has been removed.
- Panel 1 (Platonic solids): the (r−2)(n−2)<4 constraint is described as a "closure constraint," not "the same family" as the S³ boundary argument. The honest bridge is Euler characteristic χ=2, which all five solids share and which extends to the closed-manifold property of S³.
- Panels 4 and 10 are explicitly parallel: both use stereographic projection, one on S² (astrolabe), one on S³ (whole object). Both are conformal. Panel 10's opening prose echoes panel 4's language to show the same mathematical move carried one dimension up. Panel 4's default Mecca longitude offset is 127°E, matching the Nashville observer (36°N, 87°W) used in panel 3.
- Part V opens by making the "closure" double meaning explicit: geometric closure (no boundary) vs explanatory closure (PSR). The page uses their resonance as a thread, not a proof. A transition paragraph bridges Part IV (free will under eternal vision) to Part V (what explains the chain at all).
- Baez citation is flagged as a blog post (Azimuth, January 18, 2026), not peer-reviewed. Nozick chapter number (Chapter 6) is flagged as unverified pending check against physical copy.
- Florensky (non-orientable) vs Peterson (S³, orientable) is presented as a live disagreement, not a merger.
- Panel order is fixed: 1-2-3-4-5-6-7-8-9-10-11-12. Sections 2+3 are side by side in a `.wrap` grid (the triangle and the qibla it solves); Dante+Rope (6+7) adjacent; Geodesic+Whole (9+10) in wrap pair.
- The world-line (`knotPoint()`) encodes the journey structure. Do not replace with arbitrary math.
- ψ panels (Rope, Dante, QS3) draw the vertical axis through `psiToFrac()`/`fracToPsi()`: Hell, Purgatory, Celestial, Empyrean each get one quarter of the axis. Sphere widths still use sinψ exactly. The Rope/Dante sliders travel on this display axis (value 75 = Primum Mobile).
- Panel 10 uses true stereographic R = cot(ψ/2) but draws it on a log radial scale (`dispR()`), so the Primum Mobile (R=1) sits at half-radius. Both scalings are stated on the canvases/captions; do not remove the notes.
- Panel 4 (astrolabe) and panel 10 (whole object) both use stereographic projection: panel 4 on S², panel 10 on S³. The cross-reference between them is explicit in the prose.
- Panel 9 (geodesic): γ(t) = cos t · u + sin t · v with u,v orthonormal. ψ = arccos(x₃), x₃(t) = u₃cos t + v₃sin t, amplitude a = √(u₃²+v₃²). ψ range is [arccos(a), arccos(−a)]. In this panel's parameterization a = |cos τ|, giving the equivalent [τ, π−τ]. Every geodesic crosses ψ = π/2 (the Primum Mobile). Only planes with tilt ≤ 8.6° from the polar axis reach Hell (ψ < 0.15). The Klein bottle cross-reference in panel 9's note is flagged as analogy, not structural identity (Klein bottle is non-orientable, S³ is orientable).
- Panel 11 (ladder of vision): the 3D/4D/5D framing is an interpretive visualization metaphor, not a literal mathematical claim. The VKEYS text frames the freedom/ignorance link as the tradition's argument, not a demonstrated fact. Citations verified: the "lofty height" survey image is Boethius's (Consolation V.6); the road-and-travellers form is Aquinas's refinement (commentary on De Interpretatione 9); Marco Lombardo's free will speech is Purg. XVI.67-78 (broader speech to 145).
- Panel 12 (the question): includes a `cQuestion` canvas showing a vertical chain of 7 nodes, one per attempt to answer Leibniz's question. Each node has a solid link above (what it explains) and a dashed link below (what it assumes but does not explain). The chain ends in a gap marked with a question mark. A slider selects an attempt and displays its details. The pattern: every proposal explains a shape existence could take given some prior structure, and leaves the prior structure unexplained. The section connects the page's closure arc (śulba sūtras → al-Bīrūnī → Dante → Leibniz) to its philosophical limit. References for this section include Tryon (1973), Guth (1981), BGV (2003), Tegmark (2008), Coleman (1977), Parfit (1998), Holt (2012), Nozick (1981), Weinberg (1993), Hawking (1988), Rundle (2004), Wigner (1960).
- All canvases use CSS-pixel drawing with `ctx.setTransform(dpr,0,0,dpr,0,0)` for retina support. Drawing functions use `dims(id)` for dimensions, not `c.canvas.width/height`.
- Static panels use dirty flags and only redraw on slider input. Animated panels redraw every frame.
- `IntersectionObserver` skips off-screen canvases. `prefers-reduced-motion` stops animation.
- The script is wrapped in an IIFE `(function(){ 'use strict'; ... })()`: internal functions are not on `window`. Test via DOM events, not direct function calls.
- `favicon.svg` exists in the repo root and is referenced by the page.
- The word "sharp" is forbidden in this course's voice rules. Do not reintroduce it.

---

## The Margin (assets/margins.js)

A social-annotation layer, adapted from a prototype ("Margins Reader"), loaded on all 15 primary-text pages via one script tag: `<script src="../../assets/margins.js" data-text="SLUG"></script>` immediately after the glossary.js tag.

**Pages carrying it (data-text slug):** popol-vuh, works-and-days, gilgamesh, inferno, don-quixote, iliad, bhagavad-gita (file is misspelled `03-the-bhagavad-ghita.html`, slug is spelled correctly), beowulf, song-of-roland, hamlet, atsumori, medea, one-thousand-nights, wife-of-bath, city-of-ladies.

**Architecture:**
- Scans `article.prose` for annotatable blocks (`p`, `blockquote`, `li` with non-empty text, excluding nav/aside/footer). Each gets `data-mga` index and `mg-block` class only: NOT `tabindex` or `role="button"` (≈1,300 tab stops per page is unacceptable). Passages are selected by clicking, by highlighting text (a floating "Annotate" button appears), or by pressing Enter with the caret/selection inside a passage (the keyboard path).
- Notes anchor to block index + a 60-char text `hint` (`blockHints[]`, computed at scan time, excluding `.mg-mark` badge text) used to re-anchor if the page is edited (`resolveAnchor()`).
- Six note kinds: comment, question, gloss, connection, performance, response. Replies are notes with `parent` set.
- Active reading time: 5s ticks while page is visible and user acted within 60s; flushed every 60s and on tab-hide. Stored in an instructor-only collection, NOT in the shared notes doc. Per Clinton-Lisell 2023, reading time (not note count) predicts grades: measured deliberately.
- Instructor = verified email in `MARGINS_INSTRUCTORS` (top of file), must match the email list in the Firestore rules. Instructor notes write to `guide_notes/{text}` and get a red badge; instructor sees the Class view dashboard (per-reader counts, verified email, active minutes, per-text requirement editor).
- Panel hides with `visibility:hidden` (not just `transform`) so it leaves the tab order when closed. Escape closes and returns focus to the Margin toggle.

**Storage (Firestore, per-text scope):**
- `texts/{text}/readers/{uid}`: that user's notes on that text (read: any signed-in; write: owner)
- `texts/{text}/reading/{uid}`: active seconds (read: instructor only; write: owner, monotonic non-decreasing, capped 86400)
- `guide_notes/{text}`: instructor-seeded notes (read: signed-in; write: instructor)
- `guide_settings/{text}`: per-text requirement (read: signed-in; write: instructor)
- `profiles/{uid}`: display name (read: signed-in; write: owner)
- `directory/{uid}`: verified email (read: instructor only; write: owner)
- SDK: Firebase compat 10.14.1 loaded from gstatic CDN only when `MARGINS_FIREBASE.apiKey` is configured.

**Auth:** email-link (passwordless). `MARGINS_EMAIL_DOMAIN` optionally restricts sign-in to a school domain (enforce the same in rules for real restriction). Email-link sign-in gives verified emails → stable cross-device identity and email-based instructor status. Signed-out users see a sign-in panel.

**Modes:** `shared` (signed in), `signin` (Firebase up, not signed in), `local` (preview: unconfigured OR connection failed). If configured but unreachable, `S.connFailed` shows a prominent warning: never let a failed connection look like normal shared mode.

**Rules:**
- All stored note data is untrusted: always render through `esc()`. `cleanNote/cleanNotes/cleanSettings/cleanSecs` validate everything read from the store.
- Injected CSS is scoped under `mg-` prefixes; it does not touch `style.css`.
- `hintOf()` must NEVER include `.mg-mark` text: use `textOf(el)` which skips margin-injected children.
- The `mg-name` display-name field binds to `S.nameDraft` (re-renders must not wipe typed input).
- Do not remove the script tag from a text page without also deciding what happens to that text's stored notes.
- Deleting a note with replies leaves a tombstone ("This note was deleted") rather than breaking threads.
- Firestore error codes are hyphenated (`invalid-argument`, `permission-denied`, `resource-exhausted`): `onWriteError` handles these; don't re-add underscore spellings.

---

## Git Commit Convention

```
git add [files]
git commit -m "[what changed and why; be specific]"
git push origin main
```

Examples of good commit messages:
- `"Rope panel: structured journey Hell/Purgatory/Celestial/Empyrean with named circles, Virgil/Beatrice guides"`
- `"Stereographic S3 visualization: nested spheres from Satan(infinity) to God(center), Florensky vs Peterson"`
- `"Fix ordering: Triangle+Qibla adjacent, Rope+Dante adjacent"`

---

## Known Issues (Do Not Introduce More)

1. Repeated selectors in `style.css` (listed above)
2. Don Quixote text: the Doré illustrations from the Project Gutenberg edition (366 files) are not in the repository. The `img` and `a` markup is kept and hidden by a `<style>` block in the page head until the files are added to `modules/module-5-don-quixote/images/`.
3. Beowulf text: cantos VI to IX, XVI to XVIII, XXV to XXX, and XL to XLII are not on the page (the Brightspace export is the same). Index entries that pointed into those cantos are plain text.
4. On sidebar pages `glossary.js` turns the site name into a button (`.site-switch`, with `aria-expanded` and `aria-controls`) that opens the site list on click and closes it on Escape or a click elsewhere; without the script the list opens on hover and focus. The home page's top-bar dropdown still opens on hover and focus and has no ARIA state. The home accordion carries `aria-expanded` and `aria-controls`; glossary terms carry `aria-label`.

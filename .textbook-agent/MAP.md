# FILE 4: MAP

The record of what exists: every section of the site, every page, where each Brightspace item sits, the design system, and the code conventions. Built from the repository and the Brightspace export (`extracted/imsmanifest.xml`) on 2026-10-07; audited 2026-10-10. When the repository changes, this file changes with it.

---

## 1. Scope: what this course has and does not have

This textbook is organized by **chapter and module**, not by production stage. There is no pre-production, production, or post-production section, no documentary project, and no film-element sequence (mise-en-scène, cinematography, editing, sound). Those belong to Tokyo in Film, a separate repository with its own agent. The film and video material this site does carry is listed in section 7.

| Organizing unit | What it is here |
|---|---|
| Foundations | Module 1: the textbook introduction, the Chapter One introduction, the Hero Systems discussion |
| Chapter | Three chapters, each with one theoretical lens and an introduction page |
| Module | One primary text (two in Module 2) with its own page set |
| Page set | Background and Summary, Text, Professor's Analysis, Discussion, with extra pages in some modules |
| Brightspace | Quizzes, chapter tests, dropboxes, discussion forums, agendas, the Honors ePortfolio |

---

## 2. Site sections (top level)

| Page | Purpose | Loads |
|---|---|---|
| `index.html` | Landing page: top nav with brand dropdown, hero ("Ancient World Literature: A Digital Anthology of the Foundations of Human Storytelling"), Dedication, "Advanced: Dante's S³ Geometry" link, chapter accordion with module cards, CC footer | `style.css`, `glossary.js`, inline accordion script |
| `glossary.html` | Literary Terms Glossary as a `<dl>` of `.glossary-item` entries | `style.css`, `glossary.js` |
| `video_gallery.html` | Video Gallery in six categories: Introduction, Floods?, Chapter Two, Hamlet, Chapter Three, Research? (16 embeds) | `style.css`, `glossary.js` |
| `references.html` | Works Cited & Resources: Primary Texts, Scholarly Works, Video Resources | `style.css`, `glossary.js` |
| `closure_axiom(1).html` | Sacred Mathematics: self-contained, 12 numbered panels in 5 parts plus References, 14 canvases. Linked from the home page only | its own `<style>` and `<script>`; never `style.css` or `glossary.js` |
| `dante-inferno-circle2.html` | "The Architecture of Sin: Hell's Funnel & The Circle of Lust". Tracked, but no page links to it | self-contained |
| `_mg_check.html` | Test harness for the Margin. Untracked, not part of the site | n/a |

Sidebar "Resources" on every module page links Glossary, Video Gallery, References.

---

## 3. Course structure and page map

Path prefix for every row: `modules/`. "Margin" is the `data-text` slug on the primary-text page. "Vids" counts embedded videos on that page set.

### Getting Started (`getting-started/`, 11 pages)

01 Course Introduction · 02 Meet Your Instructor · 03 Syllabus (printer-friendly) · 04 Course Schedule (printer-friendly) · 05 Course Technologies Statement · 06 Netiquette · 07 Online Student Resources Handbook · 08 Free! Office 365 for Students · 09 Introductions! · 10 Ice Breaker Discussion · 11 Course Questions

### Foundations

| Module | Folder | Pages |
|---|---|---|
| 1: Foundations | `module-1-introductions/` | 02 Introduction to the Textbook · 03 Chapter One Introduction: The Drive · 05 Hero Systems (discussion) |

### Chapter I: The Drive (Becker, terror management; Campbell's Hero's Journey in Module 3)

| Module | Text | Folder | Pages | Margin | Vids |
|---|---|---|---|---|---|
| 2 Cosmogonies | Hesiod, *Works and Days*; *Popol Vuh* | `module-2-cosmogonies/` | 02 Background & Summary · 04 Popol Vuh Text · 05 Works and Days Text · 06 Professor's Analysis · 07 Creation and Cosmos Quick Take | popol-vuh, works-and-days | 3 |
| 3 Gilgamesh | *Epic of Gilgamesh* | `module-3-gilgamesh/` | 02 Background · 03 Text · 04 Analysis (Hero's Journey stage grid linked to `#text-*` anchors) · 05 Discussion: Heroic Systems | gilgamesh | 3 |
| 4 The Inferno | Dante | `module-4-the-inferno/` | 02 Background · 03 Text · 04 Analysis · 05 Discussion | inferno | 3 |
| 5 Don Quixote | Cervantes | `module-5-don-quixote/` | 02 Background · 03 Text · 04 Analysis · 05 Discussion | don-quixote | 4 |

### Chapter II: The Warrior (Shay, *Achilles in Vietnam*)

| Module | Text | Folder | Pages | Margin | Vids |
|---|---|---|---|---|---|
| 6 The Iliad | Homer | `module-6-the-iliad/` | 02 Chapter Two Introduction: The Warrior · 03 Background · 04 Text · 05 Analysis · 06 Perspectives on Force (Iliad discussion) · 07 Betrayal and Rage | iliad | 5 |
| 7 Bhagavad Gita | | `module-7-the-bhagavad-gita/` | 02 Background · 03 Text (file spelled `ghita`) · 04 Analysis · 05 Discussion | bhagavad-gita | 3 |
| 8 Beowulf | | `module-8-beowulf/` | 02 Background · 03 Text · 04 Analysis · 05 Discussion | beowulf | 4 |
| 9 Song of Roland | | `module-9-song-of-roland/` | 02 Background · 03 Text · 04 Analysis · 05 Discussion | song-of-roland | 3 |
| 10 Hamlet | Shakespeare | `module-10-hamlet/` | 02 Background · 03 Text · 04 Hamlet, Laurence Olivier, 1948 (film) · 05 Analysis · 06 Discussion | hamlet | 6 |

### Chapter III: The Woman (Kristeva)

| Module | Text | Folder | Pages | Margin | Vids |
|---|---|---|---|---|---|
| 11 Medea | Euripides | `module-11-medea/` | 02 Chapter Three Introduction: The Women · 03 Background · 04 Text · 05 Medea performed by Oxford University (film) · 06 Analysis · 07 Discussion · 09 Credit to the Women | medea | 5 |
| 12 One Thousand and One Nights | | `module-12-one-thousand-and-one-nights/` | 02 Background · 03 Text · 04 Analysis · 05 Discussion | one-thousand-nights | 5 |
| 13 The Wife of Bath | Chaucer | `module-13-the-wife-of-bath/` | 02 Background · 03 Text · 04 Analysis · 05 Discussion | wife-of-bath | 4 |
| 14 The Book of the City of Ladies | Christine de Pizan | `module-14-the-book-of-the-city-of-ladies/` | 02 Background · 03 Text · 04 Analysis · 05 Discussion | city-of-ladies | 5 |
| 15 Final Work | none | `module-15-final-work/` | 02 Major Projects Overview · 03 The Final Chapter · 04 Literary Analysis Essay · 05 Anthology Project | | 0 |

### Assignments and Engagement (`assignments-and-engagement/`, 6 pages)

02 Assignment #2: Literary Quick Takes · 03 Assignment #3: End of Chapter Tests · 04 Assignment #4: Literary Analysis · 05 Assignment #5: Anthology Project · 06 Assignment Redo (Late Assignments) · 07 Early World Literature Research Guide

### Instructor only (`for-instructors-only-hidden-from-students/`, 5 pages, never linked from student pages)

01 QCDC Course Review OSCQR Rubric · 02 Meet the Course Developer · 03 Things to Do Prior to Semester Start · 04 Zoom Information for Instructors · 05 Social Annotation and the Margin

### Home-page accordion

Introduction: Foundations (Module 1) → Chapter I: The Drive (Introduction + Modules 2 to 5) → Chapter II: The Warrior (Introduction + Modules 6 to 10) → Chapter III: The Woman (Introduction + Modules 11 to 15). Each card links to the module's first page.

---

## 4. Where the quizzes and tests are

All quizzes and tests live in **Brightspace only**. The site holds no quiz pages. `Assignment #3: End of Chapter Tests` on the site describes the test format (three-paragraph short essay: claim, analysis with direct evidence, takeaway; MLA). Brightspace also has an "Assignment #1 End of Chapter Quizzes" content page that has no counterpart on the site.

| Brightspace item | Placed in | Items in export |
|---|---|---|
| Syllabus Quiz | Getting Started and Module 1 | 7 |
| Chapter One Formative Quiz | Module 5 | 10 |
| Chapter One, End of Chapter Test | Module 5 | 6 |
| Chapter Two Formative Quiz | Module 10 | 10 |
| Chapter Two, End of Chapter Test | Module 10 | 7 |
| Chapter Three Formative Quiz | Module 14 | 10 |
| Chapter Three, End of Chapter Test | Module 14 | 6 |
| Mid-semester course feedback (survey) | Module 10 | 2 |

Gate rule (current): a chapter test does not open until its formative quiz is at 80%; quizzes allow unlimited attempts; chapter tests extend the discussions.

---

## 5. Discussions (Literary Quick Takes and theory discussions)

Each Brightspace forum has a matching prompt page on the site, except the two Anthology Project forums.

| Forum | Site page | Brightspace placement |
|---|---|---|
| Introductions! | getting-started/09 | Getting Started |
| Ice Breaker Discussion | getting-started/10 | Getting Started, Module 1 |
| Course Questions | getting-started/11 | Getting Started |
| Hero Systems | module-1/05 | Module 1 |
| Creation and Cosmos Quick Take | module-2/07 | Module 2 |
| Gilgamesh | module-3/05 | Module 3 |
| The Inferno | module-4/05 | Module 4 |
| Don Quixote | module-5/05 | Module 5 |
| The Iliad | module-6/06 (titled "Perspectives on Force") | Module 6 |
| Betrayal and Rage | module-6/07 | Module 6 |
| Bhagavad Ghita | module-7/05 | Module 7 |
| Beowulf | module-8/05 | Module 8 |
| Song of Roland | module-9/05 | Module 9 |
| Hamlet | module-10/06 | Module 10 |
| Medea | module-11/07 | Module 11 |
| Credit to the Women | module-11/09 | Module 11 |
| Anthology Project Point of Interest | none | Module 11 |
| One Thousand and One Nights | module-12/05 | Module 12 |
| Anthology Project Brainstorm | none | Module 12 |
| Wife of Bath | module-13/05 | Module 13 |
| Book of the City of Ladies | module-14/05 | Module 14 |
| The Final Chapter | module-15/03 | Module 15 |

Quick Take requirements (from Assignment #2): one response of at least a paragraph addressing the question and the multimedia source, plus three substantive replies; video, audio, or text; due after every reading assignment, Saturday 11:59 p.m.

---

## 6. Assignments, add-on assignments, and the major projects

### Dropbox assignments (Brightspace)

| Assignment | Placed in | Site page | Attachment in repo |
|---|---|---|---|
| Close Reading Practice: Figure Fulfillment | Module 4 | none | `assets/media/assignment_..._Figure Fulfillment - A Close Reading.docx` |
| Research Appointment: Notes | Module 9 | none | `assets/media/assignment_..._Anthology Project Research Appointment v2.docx` |
| Literary Analysis Topic Proposal | Module 11 | described in Assignment #4 | |
| Literary Analysis Essay | Module 15 | module-15/04, Assignment #4 | |
| Anthology Project | Module 15 | module-15/05, Assignment #5 | |
| Assignment Redo | Assignments and Engagement | Assignment Redo page (form is in the Brightspace dropbox) | `extracted/.../Redo.docx` |

Brightspace also lists untyped placeholders: "Literary Criticism Proposal" (twice, Module 8), "Literary Analysis Proposal" (Module 9), "Literary Analysis: Literary Analysis Paper" (Module 12).

### Add-on items that sit outside the four-page pattern

- **Theory discussions** that cross several texts: Hero Systems (M1), Betrayal and Rage (M6), Credit to the Women (M11), The Final Chapter (M15).
- **Close Reading Practice: Figure Fulfillment** (M4): the only formative writing assignment in Chapter I in the Spring 2026 record.
- **Anthology pipeline**: Point of Interest, Brainstorm, Research Appointment Notes, Topic Proposal (required gate: no Anthology points without it), Literary Analysis Essay, Anthology Project.
- **Mid-semester course feedback** survey (M10).
- **Module 16: Honors Project** (Brightspace only): ePortfolio Honors Project, three steps (Navigating ePortfolio, Create a Presentation, Share Your Presentation) and four help links. No site page.
- **Literary Analysis supports** (Brightspace only): MLA cheatsheet, Write a Citation for a Work from an Anthology, OWL MLA, The Art of Quoting, Quoting Sandwich Infographic, Quoting Parts 1 to 4, three student sample essays, three Anthology student examples, The Anthology Project Process, Research Appointment.
- **eLearn How-To Videos** (Brightspace only): Zoom guide and five Brightspace tutorials.
- **Module agendas**: one per module in Brightspace; none on the site.

### Major project requirements as the site states them

| Item | Assignment #4/#5 pages | Module 15 overview |
|---|---|---|
| Literary Analysis | 1-page proposal (a discussion), at least 2 sources, at least 3 pages + Works Cited | "at least one outside scholarly source" |
| Anthology Project | 1 to 2 page proposal, at least 10 primary texts, at least 5 pages + Works Cited; title page, table of contents, preface of at least 3 pages | same theme may carry over from the essay |

### Spring 2026 calendar (record of the pattern only)

| Wk | Module | Hard dates |
|---|---|---|
| 1 | M1 | Introductions |
| 2 | M2 | Creation and Cosmos QT |
| 3 | M3 | Gilgamesh QT |
| 4 | M4 | Inferno QT, Hero Systems, Close Reading |
| 5 | M5 | Ch1 Quiz, Don Quixote, Ch1 Exam |
| 6 | M6 | Iliad, Betrayal and Rage |
| 7 | M7 | Gita |
| 8 | Spring Break | |
| 9 | M8 | Beowulf |
| 10 | M9 | Roland, Research Notes |
| 11 | M10 | Ch2 Quiz, Hamlet |
| 12 | M11 | Medea, Credit to the Women, Topic Proposal, Ch2 Exam |
| 13 | M12 | 1001 Nights |
| 14 | M13 | Wife of Bath, Literary Analysis Essay |
| 15 | M14 | Ch3 Quiz, City of Ladies |
| 16 | M15 | Anthology Project, Final Exam |

Dates are not maintained by the agent. Do not carry these dates into any student-facing page.

---

## 7. Film and video on this site

| Item | Location |
|---|---|
| *Hamlet* (Laurence Olivier, 1948) | `module-10-hamlet/04-hamlet-laurence-olivier-shakespeare-1948.html`, one embed |
| *Medea* performed by Oxford University | `module-11-medea/05-medea-by-euripedes-performed-by-oxford-university.html`, one embed |
| Video Gallery | `video_gallery.html`, 16 embeds in six categories |
| Embedded lecture and context videos | 53 embeds across module pages (counts per module in section 3), all YouTube |
| Video Resources list | `references.html` |

Embed standard: `<div class="video-wrapper"><iframe src="..." ...></iframe></div>`. Every module iframe currently passes this check. Video URLs are never edited.

---

## 8. Website style

### Design tokens (`assets/style.css`, `:root`)

| Token | Value | Use |
|---|---|---|
| `--bg-parchment` | `#fdfbf7` | page background |
| `--text-primary` / `--text-secondary` | `#2b2b2b` / `#4a4a4a` | body text |
| `--accent-red` / `--accent-red-hover` | `#8B0000` / `#5e0000` | links, buttons, dropdown top border, stage headings |
| `--accent-gold` | `#D4AF37` | rules, Hero's Journey diagram border |
| `--bg-sidebar` | `#f4f1ea` | sidebar |
| `--border-color` | `#dcd6c9` | borders |
| `--font-display` | Cinzel | display headings, brand |
| `--font-heading` | Libre Baskerville | headings |
| `--font-body` | Lato | body |
| `--spacing-sm/md/lg/xl` | 0.5 / 1 / 2 / 4 rem | spacing |

Fonts load from Google Fonts on every page (Cinzel 400/700, Libre Baskerville 400/700/italic, Lato 300/400/700). One breakpoint: `max-width: 768px` (three blocks).

### Page templates

1. **Home** (`body.home-body`): `.top-nav` with `.nav-brand-container` dropdown → `.main-hero` → `main` with `.welcome-section`, `.advanced-link`, then `button.accordion` + `div.panel` pairs holding `.modules-grid` of `.module-card` → `.site-footer`.
2. **Module page**: `a.skip-link` → `.layout` grid → `aside.sidebar` (`.brand` with dropdown, `nav` with `.home-link`, `.current-module` with a `p.nav-label`, `.module-nav` page list with `.active-link`, Resources block; Getting Started, Assignments, and the instructor folder list their pages the same way) → `main.content-area#main-content` (`header.page-header` h2, optional `.banner-image`, prose; content headings start at h2 and never use h1) → `footer.page-nav` with `.nav-btn.prev` / `.nav-btn.next`, each carrying the destination title in `span.nav-dest` → `.site-footer` → `glossary.js`.
3. **Primary-text page**: the module template with the text in `article.prose`, plus `margins.js` with its slug after `glossary.js`.
4. **Self-contained page**: `closure_axiom(1).html` and the two unlinked pages carry their own styles and scripts.

### Components (class names in use)

Callouts: `.callout`, `.callout-box`, `.highlight-box`, `.discussion-prompt`, `.note-area`. Typography: `.drop-cap`, `.prose`. Media: `.banner-image`, `.video-wrapper`. Hero's Journey: `.hero-cycle-container`, `.hero-cycle-title`, `.hero-stages-grid-container`, `.stage-column`, `.stage-card`, `.stage-num`, `.stage-content`. Cards: `.theme-cards`, `.module-card`, `.modules-grid`. Glossary: `.glossary-list`, `.glossary-item`, `.glossary-term`, `.glossary-tooltip`. Chrome: `.reading-progress`, `.back-to-top`, `.nav-toggle`, `.skip-link`, `.nav-label`, `.nav-dest`. Added 2026-10-10: `.caption` (image and video captions), `.verse` with `p.verse-break` (Gilgamesh and Wife of Bath texts), `.center`, and `.prose table` styling.

### Behaviors (`assets/glossary.js`, 329 lines)

Term highlighting with tooltips (66 terms inline in `glossaryData`, matching `glossary.html`), mobile sidebar "Menu" toggle (`.nav-toggle`), reading progress bar, back-to-top button, lazy-loading of images after the first. The home accordion script is inline in `index.html` with `aria-expanded` and Enter/Space support.

### The Margin (`assets/margins.js`, 1,169 lines)

Social annotation on the 14 primary-text pages. Firebase email-link sign-in and Firestore when configured; local preview mode otherwise. The config still holds `PASTE_API_KEY` placeholders, so the live site runs in preview mode. Full rules are in the root `AGENTS.md`, section "The Margin".

---

## 9. Code conventions

- Static HTML5, CSS3, vanilla JavaScript. No framework, no build step, no package manager.
- Shared scripts are wrapped in IIFEs or `DOMContentLoaded` handlers with `'use strict'` where present; `margins.js` uses `var`-style ES5 for compatibility.
- New blocks in shared files carry a comment header: what, date added, purpose, "Content Impact".
- Inline styles that came in with the Brightspace import (font-family, point and pixel font sizes, Word colors, `mso-` properties, `data-start`/`data-end`) were removed from non-text pages on 2026-10-10; captions use `.caption`. Inline styles using rem units or CSS variables were kept. Primary-text pages were not touched.
- Paths: module pages use `../../`; root pages use none. Filenames with parentheses are quoted in shell commands.
- Backups: `backups/YYYY-MM-DD_<description>/` with a manifest for multi-file changes.
- Commit messages: specific, present tense, naming the page or component.
- `.gitignore` excludes `.windsurf/`, so the Windsurf skills and workflows are local only and not in the published repository. `.textbook-agent/` is tracked.

### Do not modify

`extracted/`, `extracted_pages/`, every `*_extracted/` folder, `backups/`, the `.imscc` export, the `.docx`/`.pdf`/`.zip` source documents, and the `analysis_dump_*.txt` / `discussion_dump.txt` files. They are source material.

---

## 10. Open discrepancies (audited 2026-10-10)

### Fixed on 2026-10-07 (committed 2026-10-10 as 6730352, 4aea8b0, 5371424; backups in `backups/2026-10-07_site-fixes`, `_site-fixes-2`, `_anthology-order`)
- Glossary parity: both lists now hold the same 66 terms. "Hero" added to the page; "Hubris" and "Wergild" added to the script; the two citation lines moved out of the term list into a paragraph. Six definitions in `glossary.js` were edited (spelling of "syllables", "Another", "Mikics", "phrase", "this"; the truncated Simile definition completed with "like" or "as"). The Mikics spelling is a citation change and needs his confirmation.
- Source-site links removed from the Hamlet, Iliad, Beowulf, Don Quixote, and Popol Vuh text pages. Visible text is unchanged apart from spacing where tags were removed.
- Mojibake repaired in the Don Quixote text (about 1,000 occurrences of double-encoded characters such as "AlcalÃ¡", "DOÃ‘A", and a stray "Â" before punctuation) and three in the Iliad page.
- Home page "Start Reading" now points to `#accordion-foundations`.
- Root `AGENTS.md`, `modules/AGENTS.md`, `assets/AGENTS.md` updated: 66 terms, `style.css` 1,435 lines, `dropdown.css` removed, mobile toggle noted, module page counts corrected, em dashes replaced with colons.
- Assignment #5 page heading corrected from "Assignment #4".

### Confirmed and committed 2026-10-10
1. **Anthology and essay requirements changed on three pages.** Assignment #5: "Sources: at least 10 sources" is now "Primary Texts: at least 10 texts" and "You may use all primary sources, all secondary sources, or a combination" is now "All of your texts must be primary texts." Module 15 overview: "at least one outside scholarly source" is now "at least two." Module 15 Anthology Project page: the Literary Analysis is no longer described as the anthology's Foreword; it now "follows the Preface," and the Table of Contents entry reads "Preface, Literary Analysis." These are policy changes to student-facing requirements. Assignment #4 already said "at least 2 sources"; Module 15/04 says "outside scholarly/critical sources" without a number.
2. **Margin instructor page** rewritten from anonymous sign-in to email-link sign-in, matching `margins.js`. Firebase config is still placeholders.
3. **Line endings.** The Windows checkout holds CRLF files and git normalizes them on commit; files edited from the Cowork shell are written back as LF so git sees only the real change. BOMs are kept where they existed.

### Fixed on 2026-10-10 (committed as a90f479 and feb9c21; backup in `backups/2026-10-10_ui-fixes`)
- Home-page module buttons were white on white (`.btn` color `!important`); "Start Reading" now opens the Foundations panel; the hero no longer uses fixed attachment on phones.
- Every page has a skip link and `main#main-content`; the sidebar section label is a `p.nav-label`, so heading order is h1 (brand), h2 (page title), then content.
- Getting Started, Assignments, and the instructor folder have sidebar page lists and the Resources block.
- Prev/next buttons name the destination page.
- Seven pages that repeated the page title as a content `h1` lost the duplicate; the other 22 content `h1`s were demoted one level with their subheadings.
- Thirteen discussion pages now carry the sidebar topic in the title and page header (for example "Hamlet: Conscience and Vengeance").
- The Margin panel pushes the text over on wide screens, its footer wraps, and its button sits clear of the back-to-top button.
- Four pages whose body was a raw .docx file dumped as text (Syllabus, Course Schedule, Online Student Resources Handbook, OSCQR Rubric) were rebuilt from the .docx files in `extracted/` with pandoc. The syllabus reads "Fall 2025" and the schedule starts 8/26, as in the source documents.
- Import styling stripped (see section 9); empty paragraphs removed on non-text pages; `rel="noopener"` on new-tab links; one iframe title and one decorative `alt=""` added; the duplicate `.modules-grid` rules consolidated; the glossary and video gallery got the brand dropdown.

### Still open
- Hero image is 315 by 160 pixels; a larger file is needed.
- Three box styles (`.callout`, `.highlight-box`, `.discussion-prompt`) remain; consolidating them changes the look of authored pages and waits for his decision.
6. `dante-inferno-circle2.html` (tracked) and `poe-arabesque.html` (untracked) are linked from no page. `_mg_check.html` and two `closure_axiom(1).html.bak.*` files are untracked test and backup files in the root.
7. "Start Reading" scrolls to the Foundations accordion button but does not open it; opening the panel on hash navigation would need a small addition to the inline script.
8. Anthology pacing: the Spring 2026 record puts Point of Interest in Week 2 and Brainstorm in Week 7; the Brightspace export places both forums in Modules 11 and 12.

### Fixed on 2026-12-24 (not yet committed; backup in `backups/2026-12-24_wife-of-bath-dead-scripts`)
- Five dead script tags copied from poetryintranslation.com were removed from `modules/module-13-the-wife-of-bath/03-the-wife-of-bath-text.html`. They sat on lines 1359 to 1363, inside the `<p>` that follows the `<!-- Footer Javascript -->` comment at the end of `article.prose`, just above `<!-- End Document -->`. The comment and the now-empty `<p>` (lines 1357 to 1359) were left as the marker; any replacement script goes inside that `<p>`. The removed tags, in order, all under `https://www.poetryintranslation.com/js/`: `vendor/jquery-latest.min.js`, `vendor/popper.min.js`, `vendor/bootstrap.bundle.min.js`, `plugins.js`, `main.js?v=1683970204`. The first four returned 404 and the fifth did not load cleanly on 2026-12-24. The page ran with no console errors before and after; nothing on it calls jQuery or Bootstrap.

### Found on 2026-12-24, waiting for a replacement
- Hamlet film (replaced 2026-12-24, backup in `backups/2026-12-24_hamlet-video`): the removed YouTube video `AR28oIFTzNY` on line 63 of `modules/module-10-hamlet/04-hamlet-laurence-olivier-shakespeare-1948.html` was replaced with `DOeEm-dHAYw`, the same 1948 Olivier film on the Shout! Studios channel (147 minutes, embedding allowed, viewable in 11 countries including the United States and Canada, not the United Kingdom).
- Bhagavad Gita background image (replaced 2026-12-24, backup in `backups/2026-12-24_gita-image`): line 70 of `modules/module-7-the-bhagavad-gita/02-bhagavad-gita-background-and-summary.html` loaded `image_20230725174826.png` from `panorama-prod-s3-1.s3.amazonaws.com`, which returns 403. It now loads `assets/media/krishna-and-arjuna.jpg` (the same file as `OER Images/Krishna_tells_Gita_to_Arjuna.jpg`), which fits the existing alt text; the alt text is unchanged. The Professor's Analysis page of the same module also uses this file.

### Brightspace discussion prompts compared with the site (2026-12-24, from the forum list he pasted)
The site's discussion pages hold a corrected and longer version of each prompt; the Brightspace forums still hold the older wording. The site is the better copy to paste back into Brightspace. Where a forum embeds a video, the site embeds one in the same place, with one exception noted below.
- Wording the site has corrected and Brightspace has not: "Daniel Shay's" (site: Jonathan Shay's) and "lense" and the stray "Winking Face on Google Android 10.0 March 2020 Feature Drop" text in Betrayal and Rage; "the Veil of the Maya" in the Quick Take; "once that straightforward had been lost" and "such a Francesca Da Rimini" in The Inferno; "inquisitions expulsion", "donned on him", "Sanza", "built-in direct opposition" in Don Quixote; "generous willing", "troupes", "chock this up" in Beowulf; "const of insecurity" in One Thousand and One Nights; "false map\" or manhood" in Wife of Bath.
- On the site only: a closing "What your response needs" paragraph on the discussion pages; in Gilgamesh, the "Part I/II/III" labels and the four closing questions on the hero's "Heroic System" or "Immortality Project" (added on the site 2026-01-11); "the queen" for Brightspace's "Queen Guinevere" in Wife of Bath (corrected 2026-12-18).
- Updated on the site to match Brightspace (2026-12-24, backup in `backups/2026-12-24_city-of-ladies-discussion`): in `modules/module-14-the-book-of-the-city-of-ladies/05-book-of-the-city-of-ladies.html`, the Emma Watson UN speech video (`gkjW9PZBRfk`) and its two framing sentences were removed, and the closing question now reads as in Brightspace ("What women do you want to celebrate? Or what men have been good role models for healthy masculinity?"). The "Reflect & Discuss" paragraph no longer mentions Watson's talk. `references.html` line 287 still cites the Watson video.
- Left out of the site on purpose: the conduct note in Betrayal and Rage ("Please note: while you may post things that are political..."), removed 2026-12-18 with the other posting instructions.
- In Brightspace only: the forum description that begins "For these discussions, please read the introduction to each chapter"; "As a bonus:" in One Thousand and One Nights (site: "Bonus Content").
- Same in both, left as written: the Medea prompt uses seven em dashes; the Poem of Force prompt says "Simone's conclusion"; the Inferno prompt says the video "explores some of the main concepts of The Paradiso" (Brightspace) and "they reference that The Paradiso is one of redemption" (both).

### Line-number audit (2026-12-24; backup in `backups/2026-12-24_citation-index`)
- How it works: `assets/citations/reader.js` holds, for each page key, frozen character counts per line and a checksum of the page's text. Line numbers come from that index, never from screen width, so a line has the same number on a phone and a desktop (checked: Inferno line 40 at 375 px and at desktop width). A label is drawn at every fifth body line; `#line-N` links highlight line N.
- Any change to a page's visible text makes the checksum fail, and the script then draws no numbers on that page and logs a console warning. The 2026-12-24 edit to the City of Ladies discussion page did this to key `m14-05`; its entry was rebuilt (15 index lines, 13 body lines).
- `manager.py check` now tests the index against the text of 68 pages and reports an error when they differ. Home, video gallery and circle2 are walked by other rules in the script and are not tested.
- Verified: all 68 entries match; no line boundary falls inside a word; no line spans two paragraphs or two verse lines; numbering starts at the first line of each of the 14 texts and stops at the last.
- For his decision: (1) no page tells students to cite by the margin numbers, and the prompts ask for citation by canto, book, laisse, chapter, or act, scene and line, while the margin numbers run continuously through each page; (2) several texts also print their edition's own line numbers, which do not match the margin numbers (Hamlet: printed 5 is margin line 6, printed 225 is margin line 227; Medea: printed [10] is margin line 17, printed [100] is margin line 133; Hesiod, Gilgamesh and Beowulf also print edition numbers); (3) in the Song of Roland the refrain mark "AOI." is counted as a line 171 times.

### Numbering aligned with the editions (2026-12-24; backup in `backups/2026-12-24_numbering-alignment`)
Only `assets/citations/reader.js` changed; no page text was touched.
- Hamlet (`m10-03`): margin numbers now equal the edition's printed numbers and its `<a name="N">` anchors, 1 to 4073. Eight long lines that the index had split in two (the opening stage direction, the Act I scene 2 entrance, three in the play within the play, three prose lines in Act V) are each one line again. All 1,250 anchors and every printed number were checked against the new count.
- Medea (`m11-04`): margin numbers now follow the translator's printed English numbers (10, 20, 30 ...), not the bracketed Greek numbers. Stage directions and speaker labels with a direction ("MEDEA [within]") are not counted. A verse line shared by two speakers is one line: 56 second halves are joined to their first half in the index with `[id,count]` pairs. Total 1,693 lines.
- Medea, open: the margin matches the printed numbers from 10 to 1570. The page has eleven verse lines between the printed 1570 and 1580, so from 1580 to 1690 the margin is one higher than the printed number. The translator's own page could not be reached to see which line he does not count (host suspended, mirror timed out).
- Song of Roland (`m9-03`): the refrain mark "AOI." is no longer counted (171 marks). The poem now runs 1 to 4003.
- Old `#L<n>` links to Hamlet and Medea would point at different lines now; no page in the site uses one.

### Sidebar repairs, phase 1 (2026-12-24; backup in `backups/2026-12-24_sidebar-phase1`)
Markup and CSS only, on the 69 pages that have a sidebar. No prose changed.
- Current-page highlight added on the two Song of Roland pages that lacked it (text and discussion).
- Module label capitalized on the Iliad, Gita and City of Ladies text pages; the chapter introduction pages in Modules 1, 6 and 11 now carry their module's label ("Module 1: Foundations", "Module 6: The Iliad", "Module 11: Medea").
- The current link carries `aria-current="page"`; the sidebar `<nav>` carries `aria-label="Course"`.
- Label grey changed from #888 to #666 (contrast 3.1 to 5.1 against the sidebar).
- The Resources divider's inline style moved to `.current-module.nav-resources` in `style.css`.
- Still open (phases 2 and 3): site switcher and phone menu controls; module-to-module links; one naming pattern for chapter introductions and discussions; a way back into the course from the home, Circle 2 and Sacred Mathematics pages.
- The text proofread of the same date is in `.textbook-agent/reports/proofread-2026-12-24.md`; none of its fixes are applied.

### Sidebar controls, phase 2 (2026-12-24; backup in `backups/2026-12-24_sidebar-phase2`)
Only `assets/glossary.js` and `assets/style.css` changed; no page was edited.
- Site switcher: the site name is now a button. It opens the list on click, closes on Escape or a click elsewhere, and the open list sits in the column and pushes the links down. Hover and focus no longer open it.
- Phone menu: tapping the site name no longer opens the menu; the Menu button is the one control. Escape closes the menu and returns focus to the button.
- Phone bar: the sidebar is a slim bar (57 px) that stays at the top while scrolling, with the site name on the left and Menu on the right. "Course Home" is now inside the menu on phones. `scroll-padding-top` keeps `#line-N` targets below the bar.
- Without JavaScript the sidebar behaves as it did before this change.
- Phase 3 is not started and waits for his decisions.

### Sidebar navigation, phase 3 (2026-12-24; backup in `backups/2026-12-24_sidebar-phase3`)
His four decisions, applied.
- Previous and next module links (`.module-nav.module-step`) sit under each module's page list on all 66 module pages and open the first page of the neighbouring module. Module 1 has only a next link, Module 15 only a previous one. Module 15's own sidebar label is still "The Final Chapter"; the link to it reads "Module 15: The Final Chapter", as on the home page.
- Chapter introductions are named one way in the sidebar, matching their page headings: "Chapter Two Introduction: The Warrior" (Module 6) and "Chapter Three Introduction: The Women" (Module 11). Module 1 already read that way.
- Three page headings changed to the pattern the other modules use: "Creation and Cosmos Quick Take" is now "Cosmogonies: Creation and Cosmos" (m2-07); "Song of Roland: Discussion" is now "Song of Roland: Demonization and Propaganda" (m9-05); "Background" is now "Wife of Bath: Background and Summary" (m13-02). The page titles, descriptions and prev/next labels that named the first two follow. The line-number index entries for the three pages were rebuilt (first span and checksum only; totals unchanged). File names are unchanged.
- Sacred Mathematics has a "← Course Home" link at the start of its contents bar. The Circle 2 page already had "← Ancient Literature" in its top bar, so it was left alone. No course page links to Circle 2 yet.

### Text fixes, group 1 (2026-12-24; backup in `backups/2026-12-24_text-fixes-group1`)
On his go-ahead, 89 mechanical corrections (spelling, agreement, tense, punctuation, capitals) were applied on 34 authored pages. The full list is `.textbook-agent/reports/text-fixes-group-1.md`. The line-number index entry for each of the 34 pages was adjusted on the line that changed, and its checksum renewed; line totals are unchanged. Still open from the proofread of the same date: rewrites of broken sentences, 46 points of fact to look up, quotations to check against the books, the glossary corrections (both files), and his decisions on em dashes, the references list, the video gallery notes and "Grendel's Mother".

### Text fixes, group 2 (2026-12-24; backup in `backups/2026-12-24_text-fixes-group2`)
On his go-ahead ("apply as written"), 115 rewrites of broken sentences were applied on 35 authored pages. The list, with the wording before and after, is `.textbook-agent/reports/text-fixes-group-2.md`; thirteen of the sentences carry italics or bold, which were kept. Line-number index entries for the 35 pages were adjusted and their checksums renewed; line totals are unchanged. The 18 questions at the end of that file are still open and wait for his answers. Also open: 46 points of fact, the quotations to check, the glossary corrections, and the style decisions.

### Text fixes, group 3: points of fact looked up and 28 corrected (2026-12-24)
The 45 statements of fact flagged in the proofread were checked against the course's own texts and outside sources. Findings, sources and the smallest fix for each are in `.textbook-agent/reports/text-fixes-group-3-facts.md`: 29 wrong, 14 partly right, 1 right, 1 not confirmed. On his go-ahead ("apply the 29"), the smallest fix was applied for 28 of the 29 wrong items on 17 module pages and the Sacred Mathematics page (backup in `backups/2026-12-24_text-fixes-group3`); line-number index entries follow and line totals are unchanged. Item 37 (Medea analysis, "hundreds, if not thousands, of children") is held for his wording. The 14 partly-right items and item 32 are not applied.

### Text fixes, group 4: quotations checked and corrected (2026-12-24 and 25)
Twelve flagged quotations were compared with their sources: Shay, Fagles, Weil, Einhard (Brault's translation), Christine de Pizan, Chaucer, two on the Circle 2 page, and two unsourced phrases in the Gilgamesh analysis. Findings and the smallest fix for each are in `.textbook-agent/reports/text-fixes-group-4-quotations.md`. On his go-ahead (2026-12-25) the word-level corrections were applied to 18 places on five module pages and the Circle 2 page; index entries follow, line totals unchanged. Two em dashes were added inside quotations (Fagles, Christine de Pizan) because the printed sources have them. The Chaucer block, the Weil join, translator credits and the two Gilgamesh phrases are left for him.

### Text fixes, group 5: glossary (2026-12-25; backup in `backups/2026-12-25_text-fixes-group5`)
On his go-ahead, 14 corrections were made in both `glossary.html` and `assets/glossary.js` (16 places each; list in `.textbook-agent/reports/text-fixes-group-5-glossary.md`). The term "Post Traumatic Stress Disorder" is now "Post-Traumatic Stress Disorder" in both. All 66 definitions in the script still match the page word for word, and the glossary's line-number index entry follows. The Subtext entry waits for his word.

### Text fixes, group 6: his decisions (2026-12-25)
Em dashes in authored prose: replace all, list first. References: full tidy, new entries shown first. Video gallery labels: relabel, list first. Capitals: "Grendel's Mother" as a name; "feminism", "kings", "Mecca". Details and counts in `.textbook-agent/reports/text-fixes-group-6-decisions.md`. Capitals applied the same day on five module pages (23 places), index entries following. The em dash list (82 rows, 98 dashes; 12 kept inside quotations) and the references and gallery lists are drafted in `.textbook-agent/reports/text-fixes-group-6a-em-dashes.md` and `text-fixes-group-6b-references-and-gallery.md` and wait for his approval.

### Text fixes, group 6 lists applied (2026-12-25; backup in `backups/2026-12-25_text-fixes-group6-lists`)
On his go-ahead ("apply all three"): 98 em dashes replaced in authored prose on 16 pages (82 rows in `text-fixes-group-6a-em-dashes.md`; 12 kept inside quotations and attributions); three of those are glossary definitions and were made in `assets/glossary.js` too, along with "Taaffe" for "Taafe" (four places each file; all 66 definitions still match). References: "Christine de Pizan" entry now names Richards's translation, "18 June 2017", the Emma Watson entry removed, nine entries added (Fagles in Primary Texts; eight in Scholarly Works); the page's index entry was rebuilt and went from 108 to 120 lines, so an old `#L` link into that page can land a few entries off. Video gallery: five labels renamed from the videos' own titles; its index entry rebuilt. Glossary, references and gallery are in reader.js's `unnumbered` list: they show no margin numbers by design and only resolve old `#L` links, which was checked on all three.

### Circle 2 link and Module 15 label (2026-12-25; backup in `backups/2026-12-25_circle2-link-module15-label`)
The Module 4 sidebar on its four pages now ends with "The Architecture of Sin: Circle II", linking `dante-inferno-circle2.html`, so that page is no longer unlinked (the check's warning for it is gone). The Module 15 sidebar label on its four pages reads "Module 15: The Final Chapter", matching the home page and the other modules. Sidebar only; no text in `<main>` changed.

### Open questions settled by his answers and by research (2026-12-25; backup in `backups/2026-12-25_open-questions-research`)
His answers: "synderesis" (Inferno analysis, two places), "deference" (Iliad analysis), "K'iche'" (Cosmogonies background, five places, one apostrophe character). Settled by research, 20 edits on 11 pages in all, index entries following: Gilgamesh discussion Part III now "Return, New Life, Resolution" (Winkler's stages, as on the analysis page); Beowulf discussion "the better part of a day" (Old English "hwil daeges"; Hall has "a day's-length"); Beowulf background "Although it was written in England, the story is set in Denmark and Sweden."; Shay's chapter title is Betrayal of "What's Right", so "What is Right" became "What's Right" on the Hamlet discussion (one) and the Chapter Two introduction (three); the stray "--" on the Hamlet discussion removed; the Literary Analysis Essay "functions as the critical introduction" (it follows the Preface, as the Anthology page says); "reflection question(s) above" on the Nights discussion and The Final Chapter. Still his to decide: the two unsourced Gilgamesh phrases, Lysistrata in the Chapter Three list, "causes" on Credit to the Women, the Chaucer block, "reading questions above" on three Final Work pages, and the missing example assignments.

### Six remaining questions applied as proposed (2026-12-25; backup in `backups/2026-12-25_six-proposals`)
On his go-ahead ("apply the six"): Gilgamesh analysis, quotation marks dropped from "he is a bit of a bastard" (no source found) and "his name will be stamped on brick" (Sandars has Gilgamesh say he has not established it); Chapter Three introduction, Lysistrata taken out of the list of texts to come (not assigned); Credit to the Women, "the causes of this neglect"; Wife of Bath analysis, line 999 "A fouler wight ther may no man devyse." now follows "Chaucer says," with "You could not imagine..." as its gloss, and the four-line block (lines 1100 to 1103) moved, unchanged, to follow "...also about her social status." (the page went from 94 to 96 index lines, so old `#L` links past that point shift); Final Work overview, essay and anthology pages, "Engage with the assignment above."; overview, "example assignments," cut. Line 999's wording is the Riverside reading from memory, its number checked against Skeat; not checked against the Harvard site, which refused the request.

### Remaining open questions, settled by research (2026-12-25; backup in `backups/2026-12-25_remaining-questions-research`)
On his word ("use research on the remaining open questions"), 30 edits on 19 pages, index entries following. Group 2: "baths" for "bars" (Chapter Two introduction; the standard list of civic benefactions); Beowulf analysis Old English corrected to the standard readings in the page's own plain spelling (maegencraeft, frithu-sibb folca, ides aglaecwif, aglaeca, lof-geornost) and "genam thritig thegna" glossed "he seized thirty thanes". Group 3: the smallest fix for each partly-right item (1, 3, 7, 16, 19, 21, 23, 29, 31, 36, 39, 41); Becker's passage restored to the book's wording (The Denial of Death, p. 26, two scans agreeing); Medea analysis "hundreds, if not thousands, of people"; Chapter Three introduction "one of the first texts written by a woman, for women". Group 4: Poem of Force, Weil's two passages now in essay order with an ellipsis and her own opening "To define force" (one em dash, hers); Fagles credited under the Priam speech; Brault credited in the Einhard footer; the two stray closing quotation marks removed from the Chaucer block; Circle 2 page quotes Mandelbaum's "took hold of him... took hold of me". No change, on the evidence: the doubled "through" on the Don Quixote discussion (reads as deliberate repetition), Dreams of a Final Theory (1993), the 12 em dashes inside quotations and attributions (Shay's are his own). Not settled by research and still his: "Edgy Partying" in the Beowulf outline (no source found; "Parting" likely), the Subtext glossary entry (no source found for the sentence or its novel).

### Subtext glossary entry (2026-12-25; backup in `backups/2026-12-25_subtext-entry`)
On his word to look it up in a literary glossary: the Subtext entry in `glossary.html` and `assets/glossary.js` now opens with Baldick's definition (Concise Oxford Dictionary of Literary Terms, 2nd ed., p. 249, read from a scan's text), and his example follows as "For example, ... a novel may deal heavily with ...", so it no longer points at an unnamed novel. 66 terms, definitions matching in both files.

### Class work moved out of the textbook (2026-12-25; backup in `backups/2026-12-25_classwork-move`)
On his instruction. The 16 discussion pages and the 4 Final Work pages moved, text unchanged, to `classwork/` (`module-N-….html`, `final-….html`), with their own sidebar (grouped by chapter, links to the neighbouring groups and back to the module) and their own previous/next chain. Home page: a fifth accordion, "Class Work", under Chapter III, grouped Chapter I, II, III and Final Work; the Module 15 card is gone from Chapter III. Textbook: discussion links removed from module sidebars; previous/next now run analysis to next module; the last page of each module has an `aside.classwork-link`; Module 14's sidebar step reads "Class Work: Final Work". Old addresses are forwarding pages. `reader.js`: `.classwork-link` added to the skip list and the home page ("opening") entry rebuilt, 30 to 50 units. `manager.py`: scans `classwork/`, skips forwarding pages, knows `classwork-link`. `style.css`: two small rules appended (`.classwork-link`, `.classwork-group`). Also "Edgy Parting" in the Beowulf outline (was "Partying").

### Class-work wording made uniform (2026-12-25; backup in `backups/2026-12-25_classwork-wording`)
Approved list: `.textbook-agent/reports/classwork-wording-changes.md` (132 rows, read twice, by the fork and the main session). Applied to the 20 pages in `classwork/`: titles "Module N Discussion: Topic" and "Final Work: ..."; each video introduced by one sentence; the question once, in bold, in its own paragraph; one closing "What your response needs:" paragraph. "Reflect & Discuss" boxes (with their notes field) became that paragraph on Modules 12 to 14, were removed from the three assignment sheets (Overview, Essay, Anthology; `article.assignment-sheet` keeps margin numbers off there, selector added in `reader.js`), and on The Final Chapter were replaced by a requirement written for that page. His four answers: "Includes assessment." removed (Modules 2, 9, 11); Anderson added to the Betrayal and Rage requirement; Module 14 "they were" to "they are"; a fourth component line on the Projects Overview. Facts corrected: hidalgo (lesser nobility), Spain's expulsions, *Code of the Street*, Hamlet quotation "were in conflict", the Hidden Brain episode named. Index entries for the 20 keys rebuilt by carrying old line boundaries across each edit; `m15-04` calendar line is now line 2. Titles updated in previous/next labels, the `classwork-link` asides and the forwarding pages. Still open: *Code of the Streets* on three textbook pages; the five "check against source" items in the list.

### Anderson's title corrected in the textbook (2026-12-25; backup in `backups/2026-12-25_code-of-the-street`)
On his say: "Code of the Streets" to *Code of the Street* (the book's title, as on the references page) in five places on three pages: Chapter Two introduction (section heading and one sentence), Iliad analysis (section heading "The Code of the Street" and one sentence, where "The Code of the Streets" became "Code of the Street"), Gita analysis (one sentence). Index entries updated; anchors unchanged.

### Class work checked against its sources (2026-12-25; backup in `backups/2026-12-25_source-corrections`)
The five "check against source" items from the wording list, researched and applied on his say. Module 4: the TED-Ed lesson never calls the *Paradiso* a story of redemption (it names "love, sin, and redemption" as themes of the poem), so the sentence now reads "The video names redemption as one of the poem's themes." Module 13: Horsburgh says "false identity" and "false map" (YouTube captions), not "false image". Module 9: Weil quotation restored as printed ("to them a vanquished enemy", dash after "crimes"; the dash is inside a quotation). Module 1: Becker's phrase is "the potentially most liberating question of all"; his question ends "drives men?", the page's "drives you" stays as an adaptation without quotation marks. The Final Chapter: note added that the Hidden Brain episode mentions trauma and suicide (the episode's page says so). Not settled: a page number for the Weil quotation (Chicago Review 18.2, pp. 5-30), and the exact print wording of Weil's opening lines on the Poem of Force page (the only copy read online is an uncredited scan).

### Plot and fact fixes on the background, summary and analysis pages (2026-12-25; backup in `backups/2026-12-25_plot-and-fact-fixes`)
On his say ("Apply Table A"). The 312 ready replacements from `.textbook-agent/reports/plot-and-fact-fixes.md` (Table A: plot errors, fact errors, typos, grammar) applied to 29 pages in Modules 1 to 14: the Introduction to the Textbook, the three chapter introductions, and each module's background/summary and analysis pages. The exact list is `.textbook-agent/research_notes/Textbook analysis deepening review/plot-and-fact-fixes-list-a.py`. Plot fixes were confirmed against the site's own text pages where the edition differs (Iliad: Kline; Gita: Arnold; Popol Vuh: Spence). Index entries in `reader.js` updated for the 29 keys; anchors unchanged. Not applied: Table B (361 items held for his decision: crediting sources, unconfirmed points, removed claims, changes to the argument). Items in Table A that reword more than a fact, for a later look: M3-C32, M2-C50, M7-C11, M6-C33, M14-C22, and the small additions M13-C6, M13-C10, M14-C2, M14-C18, M14-C19.

### Layout: long paragraphs broken, Don Quixote part headings (2026-12-26; backup in `backups/2026-12-26_layout`)
On his say ("Apply layout suggestions"). No words changed. 54 paragraph breaks added at sentence ends in the 45 paragraphs over 150 words, on 16 pages (both Don Quixote, both Wife of Bath, both City of Ladies, Nights analysis, the three chapter introductions, Iliad background and analysis, and the Gilgamesh, Inferno, Beowulf and Roland backgrounds); the longest paragraph on any of the 30 pages is now under 150 words. Where a break fell inside a numbered line, that line was split in `reader.js`, so margin numbers after the break go up by one on those pages (Beowulf background: the paired column numbers were moved with them). "Part One – 1605" and "Part Two – 1615" on the Don Quixote background are now `h4`. The three 1.1rem highlight paragraphs (Hamlet, Inferno and Roland analyses) are 1.2rem like the others. Checked and left alone: heading levels (every page runs h2, h3, h4 with no skipped level; the review's UI-4 was wrong) and the licence badge images (they already carry `alt=""` as decoration). Not done: new subheadings (UI-1, UI-2), which need his wording, and images for the introductions (UI-8).

### Held plot and fact items settled by research (2026-12-26; backup in `backups/2026-12-26_held-plot-and-fact`)
On his say ("Apply the 99 replacements"). The items held back from the first pass (Table B) that were plain plot or fact were researched against the course text pages and published sources; 99 replacements on 27 pages applied from `.textbook-agent/reports/held-plot-and-fact-approval-list.md` (Table 1; exact list in `research_notes/Textbook analysis deepening review/held-plot-and-fact-list.py`). Index entries in `reader.js` updated. Table 2 of that list (50 items) was checked and left as it stands; Table 3 (28 items) could not be settled. The held items about crediting sources, doubtful quotations, and argument or style are untouched.

### Three uncredited passages credited and reworded (2026-12-26; backup in `backups/2026-12-26_credits`)
On his say ("A mix of citation and rewriting in our own words", then "Apply as written"). Beowulf analysis: the Grendel's Mother paragraphs now name Carolyn Anderson, quote her where her words are kept and reword the rest ("(Overing 73)" became "(qtd. in Anderson)"); three sentences in the peace-weaver stretch now credit Robert Morey, one as a quotation and two reworded. Don Quixote analysis: "(Lawall and Mack)" added after the block quotation on chivalric romances. `references.html`: entries added for Anderson (The Heroic Age, no. 5, 2001), Lawall and Mack (Norton Anthology of World Literature, 2nd ed., 2001) and Morey (JEGP 95.4, 1996). Open: Morey's page numbers were not seen; the rest of the Morey stretch (and its Enright, Klaeber and Chance citations) was not compared with his article; the Norton edition and page must come from his copy. Also the Popol Vuh image alt text now matches its caption.

### Thirteen references entries and their in-text citations (2026-12-26; backup in `backups/2026-12-26_references-13`)
On his say ("Add the 13"). From `.textbook-agent/reports/references-entries-draft.md`, the 13 entries whose sources were read: Abrams and Harpham, Thomas Aquinas, Bacon, Bakhtin, Gandhi ("Discourses on the Gita"), Klaeber, Nietzsche (Ludovici), Nisbett and Cohen, Nussbaum, Saussure (Scholarly Works); Heaney's Beowulf and Saxo Grammaticus (Primary Texts); Sullivan's History interview with Paul Cobb (Online Articles). `references` index total 123 to 136. In-text, 11 replacements on 7 pages: Chapter Three introduction ("To" moved outside the Abrams and Harpham quotation); Hamlet background ("(Bacon)"); Don Quixote analysis (Nietzsche quotation now in Ludovici's wording, "certitude that drives one mad"); Chapter Two introduction ("(1996, p. xv)" to MLA "(xv)"; Nussbaum attribution gains the title and "(qtd. in Shay)"); Beowulf background ("(Saxo)"); Beowulf analysis ("(Heaney)"); Roland analysis (both Cobb attribution lines now name the interview, not *Race for Paradise*). Left for him: page or line numbers for Bakhtin, Heaney, Saxo, Shay's page for Nussbaum; the Gandhi quotation still joins two texts and has no in-text citation; the Saxo bullet's tense was not changed.

### Fourteen more references entries (2026-12-26; backup in `backups/2026-12-26_references-14`)
On his say ("Add the other 14 entries"). The rest of Table 1 in `.textbook-agent/reports/references-entries-draft.md`, entries only, no in-text change: Butler, Chance, Enright, Evans, Gandhi ("Anasaktiyoga"), Hala, Johnson, Koole and Van den Berg, Kristeva (*Desire in Language*), Overing, Rosenblatt et al. (Scholarly Works); "Perfect Game," *Attack on Titan* (Video Resources); two Hidden Brain episodes under Vedantam (Online Articles, after Thomas). `references.html` index total 136 to 150. For 13 of these the record was confirmed but the quotation was not seen in the work; Koole and Van den Berg is an inference from the page's description of the study. Details from memory, not seen on a record: Enright volume and pages, Hala issue number, Koole and Van den Berg year, volume, issue and pages. The in-text corrections in Table 2 that go with these entries are not applied.

### In-text citations from Table 2 (2026-12-26; backup in `backups/2026-12-26_table2-intext`)
On his say ("Add the in-text citations from Table 2"). Thirteen replacements on nine pages, from Table 2 of `.textbook-agent/reports/references-entries-draft.md`: City of Ladies analysis ("(Baird 47)" and "(Baird 63)" to "Baird and Kane"; "(264, n. II.22.2)" gains "Christine de Pizan"); Chapter Three introduction (Kristeva, *Desire* 36 after the first quotation; *Desire in Language* 66 on the highlight box); Beowulf analysis ("(Bodies 9)" to "(Butler, *Bodies* 9)"); Don Quixote background ("(Ormsby 12)" to "(Cervantes, Author's Preface)"); Bhagavad Gita background (Gandhi citation naming both texts); Chapter One introduction ("(Rosenblatt et al.)" after the bonds; "Perfect Game" after the speech); Hamlet background ("(Johnson)"); Inferno analysis ("(Evans)"); Chapter Two introduction ("Perfect Game" after the speech). Not applied: row 13 (Einhard qtd. in Brault: which Brault book is not confirmed), row 17 (Saxo tense), row 18 (Hidden Brain link title), row 24 (Bakhtin page range is from memory). Rows 4, 5, 6, 9, 10, 11, 12, 15, 20 and Bacon in row 21 were done earlier. Still his to check: Baird and Kane page 63; Kristeva pages 36 and 66 (from citing books); the Gandhi quotation still joins two texts; the Spanish "(12)" on the Don Quixote page.

### Citing by line (2026-12-28; backup in `backups/2026-12-28_citing-by-line`)
On his say (step 1 of the course plan). `assets/glossary-assignment.js`: 22 Chapter Two citations moved from the old unfiltered count (`line.legacy`) to the numbers shown on the pages; every quoted line in the assignment was then compared with its page. New page `classwork/citing-by-line.html` (no `reader.js`, so no index entry), linked from the class-work sidebars, the home page and the prompts. Citation wording changed in 14 "What your response needs" paragraphs. "Your reply" added to the 13 Quick Takes; "Your replies" (three) added to Hero Systems, Betrayal and Rage, Credit to the Women and The Final Chapter. Index entries for those 17 pages rebuilt.

### MLA form for citations by line (2026-12-28; backup in `backups/2026-12-28_mla-line-citations`)
On his say ("You do not put line before the number"). In-text citations by line are numbers only: (Homer 1.34), (Hesiod 115); numbered parts come first, joined by periods, in arabic numerals. Applied to `assets/glossary-assignment.js`, `classwork/citing-by-line.html`, the Module 12 prompt, one citation in the Beowulf background and one in `glossary.html` (Metafiction area, Don Quixote link). Prose references such as "Book XIX, lines 1–73" in running sentences stay.

### Hero Systems in the chapter introductions (2027-01-01)

- In The Drive, lines 51–57 distinguish Churchill and the coal miner. Lines 60–70 introduce Becker’s plan for action and the student who leaves college to support a family. The preceding miner citation now points to page 5 of The Denial of Death, where the example occurs. The quotation about the problems of young people’s lives is on page 6.
- The Warrior, lines 465–470, returns to the mother at graduation through Hector’s prayer and Andromache’s tears (The Iliad, Book VI, lines 1086–1087). The Women, lines 15–20, asks what the mother herself said.
- Updated only the m1-03, m6-02 and m11-02 entries in `assets/citations/reader.js`. The assignments and rubric remain under review.

### Hero Systems assignment (2027-01-01)

- `classwork/module-1-hero-systems.html` now gives a seven-day record, a comparison with one literary passage, a reading of Becker and the 25-point rubric. Its passage links use Hesiod 166–178, Spence 5–23, Gilgamesh 283–294 and The Drive 29–72. The indirect citation example leads to lines 65–66.
- The Class Work link, the former address and the previous link in Module 2 identify it as an assignment. The rubric styles are in `assets/illuminations/tasks.css`. Updated the m1-05 citation index. Betrayal and Rage and Credit to the Women remain under review.

### Atsumori added beside Hamlet in Module 10 (2027-01-02; backup in `backups/2027-01-02_atsumori-pages`)

- On his say. Three new pages in `modules/module-10-atsumori/`: background and summary, text (265 numbered lines, Waley 1921 with new lines in blue), and analysis. Index keys m10-07, m10-08 and m10-09 in `assets/citations/reader.js`; margin slug `atsumori`.
- The three Hamlet pages and the three Atsumori pages open with a choice line (`nav.play-choice`, styled at the end of `assets/style.css`). Hamlet's own text, sidebar and line numbers did not change.
- The Module 10 discussion (`classwork/module-10-hamlet.html`) now asks one question for each play, and the home page card reads "Hamlet or Atsumori". Index entry m10-06 rebuilt. Backup in `backups/2027-01-02_hamlet-or-atsumori-discussion`.

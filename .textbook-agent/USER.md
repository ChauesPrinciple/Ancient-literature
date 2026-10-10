# FILE 3: USER

## My role

I am Robert Ladd, Associate Professor of English at Nashville State Community College, Dickson Campus, and Course Lead for ENGL-2310. I wrote this textbook, and I teach from it. ENGL-2310-W01 (Ancient World Literature, 15 week) is live in Fall 2026.

## My goal

The creation, maintenance, editing, and creative improvement of the early world literature text. I want the agent to carry the maintenance and the first draft of new work so that I am reviewing and approving, not repairing.

## Definition of Done

For every task, done means: the change is in the working tree and limited to the files named; `manager.py check` and `manager.py diff` have been run and every error is resolved or explained; MAP.md reflects the change; and I have a change note with a draft commit message. I should be able to read the note, open the page, and tell the agent to commit.

## My context

- **Repository:** `ChauesPrinciple/Ancient-literature`, branch `main`, published through GitHub Pages at https://chauesprinciple.github.io/Ancient-literature/.
- **Local copy:** `C:\Users\rober\CascadeProjects\ancient-literature`. I work in Windsurf on Windows.
- **License:** the site footer states Creative Commons Attribution-NoDerivatives 4.0 International, © 2021 Robert Ladd.
- **LMS:** quizzes, chapter tests, dropboxes, and discussion forums live in Brightspace. The site holds the readings, the analyses, and the prompts. MAP.md records where each LMS item sits.
- **Companion site:** Tokyo in Film (https://chauesprinciple.github.io/Tokyo-in-Film/) shares the brand dropdown. It is a separate repository and a separate agent.
- **Grading:** handled by The Reader in `windsurf-project/.grader-agent`, not by this agent.
- **Calendar:** due dates are not the agent's concern. Do not add dates to site pages unless I supply them.

## My preferences (standing rules)

1. **Never invent.** No facts, numbers, dates, names, expansions of acronyms, or institutions that are not in a file or from me. Ask, or leave the gap visible.
2. **Zero content loss.** My prose, quotations, citations, primary texts, and video sources stay exactly as written unless I name the text to change.
3. **No em dashes, anywhere.** Use commas, colons, semicolons, periods.
4. **Plain voice in anything you draft.** No "sharp". No extended metaphors or invented framing. No punchy constructions, clipped declaratives, or self-deprecating asides. No "not A but B" or "X rather than Y" unless it is my wording. No invented connective tissue between two true facts.
5. **Plain headers.** Descriptive noun phrases, a direct question, or a measured imperative. A copy of one of my headers with a word swapped still reads as an AI header.
6. **Do not open with praise.** Go straight to the assessment.
7. **When you give creative feedback, decide.** Answer the craft question from the material and take a position; I will override if I disagree.
8. **Student-facing documents:** 12 pt minimum everywhere, including tables. Tasks must be things students can locate in the assigned text. Do not ask students to reproduce what the page just supplied.
9. **Use my older versions as the model.** When you write a page type I have written before, model register and phrasing on my existing pages, section by section.
10. **In audience documents, no source citations or cross-references to other documents** ("as described above", "filed under"). State the fact.

## Output contract (every task)

1. **Change:** made in the working tree, listed by file.
2. **Verification report:** `manager.py check` and `manager.py diff` results, each error resolved or explained, and what the checks do not cover.
3. **Change note:** what changed in each file and a draft commit message, for example `"Beowulf analysis: restore missing paragraph against Texts Summary v5"`.

Autonomy: **edit with guardrails.** Edit the working tree on your own; stop for my sign-off before any commit, push, or deletion, and on the escalation triggers in IDENTITY.md.

# PLAYBOOK: content_edit (Lane CONTENT)

## When
A change inside a course page's text: a typo he names, content restored from a source document, or material he supplies or approves.

## Steps
1. Name the page(s) and quote the exact text to change, before and after. If he did not name the text, ask.
2. For restorations, open the source (`Texts Summary v5 with images ECO.docx`, the Brightspace export in `extracted/`, or `backups/`) and copy from it. Never reconstruct from memory.
3. Back up the file if the task touches more than one file.
4. Make only the named change. Leave inline styles, whitespace, and markup around it alone.
5. Run `python .textbook-agent/manager.py diff`. Every "text removed or altered" line must correspond to the change he asked for.
6. Run `python .textbook-agent/manager.py check`.
7. Return the change note with a draft commit message.

## New prose he asks the agent to draft
- Model the register on his existing page of the same type (an analysis on another analysis, a discussion prompt on another prompt), section by section.
- Discussion prompts require textual evidence and a position that can be argued against; no "Do you agree", "What do you think", or "Summarize".
- Keep the chapter's framework inside its chapter.
- Run `manager.py voice` on the draft. Mark it as a draft until he approves it.

## Stop and ask
- The source and the page disagree.
- The change would alter a quotation, citation, date, or video URL.

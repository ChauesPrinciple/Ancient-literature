# PLAYBOOK: new_page (Lane PAGE)

## When
Adding a page, or changing a module's page list, sidebar, prev/next chain, or home-page cards.

## Steps
1. Confirm with him: folder, file number and name, page title, where it sits in the prev/next chain, and whether it is student-facing.
2. Copy the structure of an existing page in the same folder (not a page from another module). Keep the `<head>` block: charset, viewport, title `[Page Title] | Ancient Literature`, description meta, favicon `../../favicon.svg`, Google Fonts link, `../../assets/style.css`.
3. Sidebar: add the page to `.module-nav` on every page in that module, with `.active-link` on the new page only.
4. Prev/next: update the neighbors' `footer.page-nav` so the chain stays continuous.
5. Footer: copy `.site-footer` exactly.
6. Scripts: `../../assets/glossary.js`; add `margins.js` only if the page is a primary text, with a new slug confirmed by him.
7. Update MAP.md section 3 (and sections 5 or 6 if the page is a discussion or assignment).
8. Run `manager.py check`. A new page with no inbound link is a warning to resolve.

## Stop and ask
- Any content for the page that he has not supplied.
- A page that would link into the instructor folder from a student page.

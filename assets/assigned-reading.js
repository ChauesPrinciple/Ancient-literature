/* A selection on the original page. Every paragraph keeps its place in
   the citation map and in The Margin, including the optional passages. */
(() => {
  'use strict';
  const guide = document.querySelector('[data-reading-guide]');
  const text = document.querySelector('article.prose');
  if (!guide || !text) return;
  const toggle = guide.querySelector('button');
  const index = guide.querySelector('details');
  const novel = document.body.dataset.work === 'don-quixote';
  const intervals = [...guide.querySelectorAll('a[data-through]')].map(link => ({
    from: Number(link.hash.slice(6)), to: Number(link.dataset.through), link
  }));

  // Only run after the existing reader has validated the complete edition.
  guide.addEventListener('citationmap', ({detail: lines}) => {
    const paragraphs = new Map();
    const chosen = new Set();
    const starts = new Map();
    let previous = 0;
    for (const {from, to, link} of intervals) {
      if (!(from > previous && to >= from && to <= lines.length)) return;
      const first = lines[from - 1].parts[0].node.parentElement.closest('p');
      if (!first) return;
      starts.set(first, link);
      for (let n = from; n <= to; n++) chosen.add(n);
      previous = to;
    }
    for (const line of lines) {
      const p = line.parts[0].node.parentElement.closest('p');
      const keep = chosen.has(line.n);
      // Fail open if an edition change would split a paragraph.
      if (!p || (paragraphs.has(p) && paragraphs.get(p) !== keep)) return;
      paragraphs.set(p, keep);
    }
    const sections = [...text.children].filter(el => el.matches('.chapter, .container'));
    const used = new Set();
    for (const [p, keep] of paragraphs) if (keep) used.add(p.parentElement);

    for (const group of sections) {
      if (!used.has(group)) {
        group.classList.add('reading-extra');
        continue;
      }
      // An original heading survives if any prose under it is assigned.
      // Keep plates, captions and spacing with the surrounding passage.
      let section = false, following = false;
      const children = [...group.children];
      for (const el of children.reverse()) {
        let keep;
        if (paragraphs.has(el)) {
          keep = paragraphs.get(el);
          following = keep;
          if (keep) section = true;
        } else if (el.matches(novel ? 'h4' : 'h3')) {
          keep = section;
          section = false;
        } else if (el.matches('h2,h3') || (!novel && el.matches('p.text-center:not(.font-12px)') &&
                   !el.querySelector('img') && el.textContent.trim())) {
          keep = true; // book headings, credits and colophon
        } else {
          keep = following;
        }
        if (!keep) el.classList.add('reading-extra');
      }
    }

    // The imprint and licence stay available on the same page. Unwrap them
    // in the full edition so the original Gutenberg layout is unchanged.
    const apparatus = [];
    if (novel) {
      const children = [...text.children];
      const wrap = (items, title) => {
        if (!items.length) return;
        const box = document.createElement('details');
        box.className = 'reading-source';
        const summary = document.createElement('summary');
        summary.className = 'note-area';
        summary.textContent = title;
        box.append(summary);
        apparatus.push({items, box});
      };
      wrap(children.slice(0, children.indexOf(sections[0])), 'Project Gutenberg · Edition, credits and cover');
      wrap(children.slice(children.indexOf(sections.at(-1)) + 1), 'Project Gutenberg · Full license');
    }
    for (const [p, link] of starts) {
      const join = document.createElement('aside');
      join.className = 'reading-join note-area';
      join.setAttribute('aria-label', 'Reading guide');
      const label = document.createElement('a');
      label.href = '#assigned-reading';
      label.title = 'Return to the assigned reading list';
      const part = link.textContent.match(/^(I{1,2})\./);
      const book = link.textContent.split(' · ')[0];
      const location = novel ? (part ? 'Part ' + part[1] + ' · ' : '') : 'Book ' + book + ' · ';
      label.textContent = location + 'Lines ' + link.querySelector('span').textContent + ' ↑';
      label.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        index.open = true;
        link.focus({preventScroll: true});
        link.scrollIntoView({block: 'center'});
      });
      join.append(label);
      if (link.dataset.context) join.append(document.createTextNode(link.dataset.context));
      else join.classList.add('reading-range');
      p.before(join);
    }

    const assigned = () => text.classList.contains('reading-selection');
    function displaySelection(on) {
      if (assigned() === on) return;
      for (const {items, box} of apparatus) {
        if (on) {
          items[0].before(box);
          box.open = false;
          box.append(...items);
        } else {
          box.replaceWith(...items);
        }
      }
      text.classList.toggle('reading-selection', on);
      toggle.textContent = on ? (novel ? 'Show full novel' : 'Show all nine books') : 'Show assigned passages';
      guide.querySelector('[data-reading-mode]').textContent = on ? 'Assigned reading' : (novel ? 'Full novel' : 'All nine books');
    }

    // Old links into omitted material still open at their exact locations.
    function reveal(el) {
      if (!el || !assigned()) return;
      if (el.closest('.reading-extra')) displaySelection(false);
      const box = el.closest('details.reading-source');
      if (box) box.open = true;
    }
    function followLink() {
      const hash = location.hash;
      if (!hash) return;
      if (/^#L\d+/.test(hash)) {
        displaySelection(false); // legacy references include front matter
      } else if (/^#line-\d+$/.test(hash)) {
        const n = Number(hash.slice(6));
        if (n > 0 && n <= lines.length && !chosen.has(n)) displaySelection(false);
      } else {
        const id = hash.slice(1);
        const target = document.getElementById(id) || document.getElementsByName(id)[0];
        if (target && text.contains(target)) {
          reveal(target);
          requestAnimationFrame(() => target.scrollIntoView());
        }
      }
    }
    displaySelection(true);
    toggle.hidden = false;
    followLink();
    window.addEventListener('hashchange', followLink, true);
    // The Margin uses the original block number for both note lists.
    document.addEventListener('click', event => {
      const button = event.target.closest('.mg-panel button[data-anchor]');
      const id = button?.dataset.anchor;
      if (id && /^\d+$/.test(id)) reveal(text.querySelector('[data-mga="' + id + '"]'));
    }, true);
    toggle.addEventListener('click', () => {
      if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
      displaySelection(!assigned());
    });
    index.addEventListener('click', event => {
      const link = event.target.closest('a[data-through]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      // Repeated use of the same link must still move the reader.
      if (link.hash === location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    });
  }, {once:true});
})();


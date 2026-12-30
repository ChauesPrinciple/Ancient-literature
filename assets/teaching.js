/* Keep ordinary copy and drag gestures off the instructor's text.
   This is a reading-interface preference. The HTML is still accessible. */
(() => {
    'use strict';
    if (document.body.classList.contains('reading-leaf') ||
        document.querySelector('script[data-text][src*="margins.js"]')) return;

    const roots = [...document.querySelectorAll([
        'main', '.home-body .main-hero', 'header.hero', '.funnel-section',
        '.circle2-section', '.four-levels-section', '.type-section'
    ].join(','))];
    if (!roots.length) return;

    // Keep these selectors in step with the selectable passages in the stylesheets.
    const permitted = [
        'textarea','input','select','[contenteditable]:not([contenteditable="false"])',
        'button','nav','footer','.source-credit','[data-excerpt]','.citation','.bib-entries',
        '.stanza > p','.hero-quote','#gl-code','#gl-work blockquote','#gl-work .gl-chart',
        '#gl-work .gl-result h3','#gl-work .gl-send b','script','style','svg'
    ].join(',');
    const editable = el => el && (el.isContentEditable || el.matches?.('input,textarea,select'));
    const guarded = el => el && !el.closest(permitted) && roots.some(root => root.contains(el));
    const selectedTeachingText = () => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) return false;
        for (let n = 0; n < selection.rangeCount; n++) {
            const range = selection.getRangeAt(n);
            if (!roots.some(root => range.intersectsNode(root))) continue;
            const start = range.commonAncestorContainer;
            const parent = start.nodeType === Node.TEXT_NODE ? start.parentElement : start;
            if (parent.closest?.(permitted)) continue;
            // Select All can begin in the menu and extend past the lesson.
            const walker = document.createTreeWalker(parent, NodeFilter.SHOW_TEXT);
            let node;
            while ((node = walker.nextNode())) {
                if (!range.intersectsNode(node) || !guarded(node.parentElement)) continue;
                const a = node === range.startContainer ? range.startOffset : 0;
                const b = node === range.endContainer ? range.endOffset : node.length;
                if (node.data.slice(a, b).trim()) return true;
            }
        }
        return false;
    };

    // Some browsers initiate drag selection on nested links or styled spans.
    document.addEventListener('selectstart', event => {
        const el = event.target.nodeType === Node.TEXT_NODE ? event.target.parentElement : event.target;
        if (el instanceof Element && guarded(el)) event.preventDefault();
    }, true);
    document.addEventListener('copy', event => {
        if (editable(event.target) || editable(document.activeElement)) return;
        if (selectedTeachingText()) event.preventDefault();
    }, true);
    document.addEventListener('dragstart', event => {
        if (editable(event.target) || event.target.closest?.('a,img')) return;
        if (selectedTeachingText()) event.preventDefault();
    }, true);
})();

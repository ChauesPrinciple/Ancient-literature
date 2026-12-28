/* Keep ordinary copy and drag gestures off the instructor's text.
   This is a reading-interface preference. The HTML is still accessible. */
(() => {
    'use strict';
    if (document.querySelector('script[data-text][src*="margins.js"]')) return;

    const roots = [...document.querySelectorAll([
        'main.lesson', 'main:has(.assignment-sheet, .prompt-requirement)',
        '.welcome-section', 'main:has(.glossary-list)', '#gl-work',
        '.funnel-section', '.circle2-section', '.four-levels-section', '.type-section'
    ].join(','))];
    if (!roots.length) return;

    // Keep these selectors in step with the selectable passages in the stylesheets.
    const permitted = [
        'textarea','input','select','[contenteditable]:not([contenteditable="false"])',
        'button','nav','footer','.classwork-link','.source-credit','[data-excerpt]',
        '.stanza > p','.hero-quote','#gl-report','#gl-code','#gl-tools',
        '#gl-work blockquote','#gl-work .gl-chart','#gl-work .gl-result',
        'script','style','svg','.glossary-tooltip'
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

    document.addEventListener('copy', event => {
        if (editable(event.target) || editable(document.activeElement)) return;
        if (selectedTeachingText()) event.preventDefault();
    }, true);
    document.addEventListener('dragstart', event => {
        if (editable(event.target) || event.target.closest?.('a,img')) return;
        if (selectedTeachingText()) event.preventDefault();
    }, true);
})();

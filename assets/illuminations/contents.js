(() => {
    const brand = document.querySelector('.nav-brand-container');
    const toggle = brand.querySelector('button');
    const choices = brand.querySelector('.dropdown-menu');
    let hoverOpen = false;
    function switchMenu(open) {
        toggle.setAttribute('aria-expanded', String(open));
        choices.hidden = !open;
        if (!open) hoverOpen = false;
    }
    toggle.addEventListener('click', event => {
        switchMenu(choices.hidden || (event.detail > 0 && hoverOpen));
        hoverOpen = false;
    });
    brand.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && choices.hidden) {
            hoverOpen = true;
            switchMenu(true);
        }
    });
    brand.addEventListener('pointerleave', () => {
        if (hoverOpen && !choices.contains(document.activeElement)) switchMenu(false);
    });
    brand.addEventListener('focusout', event => {
        if (!brand.contains(event.relatedTarget)) switchMenu(false);
    });
    document.addEventListener('click', event => {
        if (!brand.contains(event.target)) switchMenu(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || choices.hidden) return;
        switchMenu(false);
        toggle.focus();
    });

    const sections = document.querySelectorAll('.accordion');
    function show(button, expanded) {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        button.setAttribute('aria-expanded', String(expanded));
        button.classList.toggle('active', expanded);
        panel.classList.toggle('show', expanded);
        panel.hidden = !expanded;
    }
    for (const button of sections) {
        show(button, false);
        button.addEventListener('click', () => show(button, button.getAttribute('aria-expanded') !== 'true'));
    }

    function openFromHash() {
        const target = document.getElementById(location.hash.slice(1));
        if (!target) return;
        const panel = target.closest('.panel');
        const button = panel ? document.getElementById(panel.getAttribute('aria-labelledby')) : target;
        if (!button.matches('.accordion')) return;
        show(button, true);
        target.scrollIntoView({block: 'start'});
    }
    window.addEventListener('hashchange', openFromHash);
    window.addEventListener('load', openFromHash);
    // A second click on Start Reading can target the same, now folded, section.
    document.querySelector('a[href="#accordion-foundations"]').addEventListener('click', () => {
        if (location.hash === '#accordion-foundations') openFromHash();
    });
})();

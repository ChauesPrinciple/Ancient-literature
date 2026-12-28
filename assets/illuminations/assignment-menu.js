// A chapter choice stays on this page. Collapse the mobile menu to reveal the activity.
document.querySelector('.sidebar nav')?.addEventListener('click', event => {
    if (!event.target.closest('a[href^="#"]') || !matchMedia('(max-width: 768px)').matches) return;
    const sidebar = event.currentTarget.closest('.sidebar');
    sidebar.classList.remove('expanded');
    sidebar.querySelector('.nav-toggle')?.setAttribute('aria-expanded', 'false');
});

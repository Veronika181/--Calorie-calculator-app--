// Navigace: na mobilu tlačítko „Více“ ukáže další stránky nad spodní lištou.
(function () {
    const nav = document.querySelector('.app-nav');
    if (!nav) return;
    const more = nav.querySelector('.nav-more');
    const setOpen = (open) => {
        nav.classList.toggle('open', open);
        more.setAttribute('aria-expanded', String(open));
    };
    more.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); more.focus(); }
    });
    document.addEventListener('click', (e) => {
        if (nav.classList.contains('open') && !nav.contains(e.target)) setOpen(false);
    });
    // Na mobilu je „Více“ zvýrazněné, když je otevřená stránka schovaná pod ním.
    if (nav.querySelector('.nav-extra[aria-current="page"]')) more.classList.add('has-current');
})();

// Tmavý režim: přepínač v menu, volba zůstane uložená v prohlížeči.
(function () {
    const btn = document.querySelector('.app-nav .nav-theme');
    if (!btn) return;
    const sync = () => {
        const dark = document.documentElement.dataset.theme === 'dark';
        btn.setAttribute('aria-pressed', String(dark));
    };
    btn.addEventListener('click', () => {
        const dark = document.documentElement.dataset.theme !== 'dark';
        if (dark) document.documentElement.dataset.theme = 'dark';
        else delete document.documentElement.dataset.theme;
        try { localStorage.setItem('appTheme', dark ? 'dark' : 'light'); } catch (e) { /* bez úložiště */ }
        sync();
    });
    sync();
})();

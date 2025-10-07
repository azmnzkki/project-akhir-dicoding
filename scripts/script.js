// Simple interactivity: theme toggle, mobile sidebar toggle, smooth scroll, dynamic year
(function () {
    // theme toggle
    const root = document.documentElement;
    const storedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('theme-toggle');

    // apply saved theme
    if (storedTheme === 'dark') root.classList.add('dark');

    function updateToggleAria() {
        const isDark = root.classList.contains('dark');
        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', String(isDark));
            themeToggle.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
        }
    }
    updateToggleAria();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            root.classList.toggle('dark');
            localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
            updateToggleAria();
        });
    }

    // smooth scroll for nav links (extra safety: add smooth behavior)
    document.querySelectorAll('.nav-link, .btn.primary, .btn.outline, .btn.link').forEach(el => {
        el.addEventListener('click', (e) => {
            const href = el.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    // On mobile, if sidebar open, close it
                    if (window.innerWidth <= 720 && document.querySelector('.sidebar')) {
                        closeSidebar();
                    }
                }
            }
        });
    });

    // Sidebar open/close (mobile)
    const sidebar = document.querySelector('.sidebar');
    const openBtn = document.getElementById('sidebar-open');
    const closeBtn = document.getElementById('sidebar-close');

    function openSidebar() {
        if (!sidebar) return;
        sidebar.style.transform = 'translateX(0)';
        document.body.style.overflow = 'hidden';
    }
    function closeSidebar() {
        if (!sidebar) return;
        sidebar.style.transform = '';
        document.body.style.overflow = '';
    }
    if (openBtn) openBtn.addEventListener('click', openSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);

    // close sidebar when clicking outside on mobile
    window.addEventListener('click', (e) => {
        if (window.innerWidth <= 720 && sidebar && sidebar.style.transform === 'translateX(0)') {
            if (!sidebar.contains(e.target) && !openBtn.contains(e.target)) {
                closeSidebar();
            }
        }
    });

    // set current year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // small accessibility: focus main when hash changes (for screen reader)
    window.addEventListener('hashchange', () => {
        const main = document.querySelector('main');
        if (main) main.focus();
    });
})();

// script.js
// Handles navbar behavior, smooth scrolling (with offset), reveal animations, theme toggle, lazy-loading, and accessibility helpers

document.addEventListener('DOMContentLoaded', () => {
    const NAVBAR = document.querySelector('.navbar');
    const SCROLL_TOP_BTN = document.getElementById('scrollTop');
    const NAV_LINKS = document.querySelectorAll('.nav-link[href^="#"]');
    const BS_COLLAPSE_EL = document.getElementById('navbarNav');
    const TOGGLER = document.querySelector('.navbar-toggler');
    const YEAR_EL = document.getElementById('year');
    const COLOR_TOGGLE = document.getElementById('colorToggle');
    const COLOR_TOGGLE_ICON = document.getElementById('colorToggleIcon');
    const BODY = document.body;
    const THEME_KEY = 'pf_theme';

    // Set current year
    if (YEAR_EL) YEAR_EL.textContent = new Date().getFullYear();

    // Ensure toggler aria state
    if (TOGGLER && !TOGGLER.hasAttribute('aria-expanded')) TOGGLER.setAttribute('aria-expanded', 'false');

    // Navbar shrink & scroll-top visibility
    function handleScroll() {
        if (window.scrollY > 60) {
            NAVBAR && NAVBAR.classList.add('scrolled');
            SCROLL_TOP_BTN && SCROLL_TOP_BTN.classList.add('visible');
        } else {
            NAVBAR && NAVBAR.classList.remove('scrolled');
            SCROLL_TOP_BTN && SCROLL_TOP_BTN.classList.remove('visible');
        }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Compute navbar offset for smooth scrolling
    function getNavbarOffset() {
        if (!NAVBAR) return 0;
        const style = getComputedStyle(NAVBAR);
        if (style.position === 'fixed' || style.position === 'sticky') {
            return Math.ceil(NAVBAR.getBoundingClientRect().height);
        }
        return 0;
    }

    // Smooth scroll anchors with offset and close mobile menu
    NAV_LINKS.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || !href.startsWith('#')) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const offset = getNavbarOffset() + 8;
            const top = window.scrollY + target.getBoundingClientRect().top - offset;
            window.scrollTo({ top, behavior: 'smooth' });

            // Close bootstrap collapse if open
            if (BS_COLLAPSE_EL && BS_COLLAPSE_EL.classList.contains('show')) {
                const instance = bootstrap.Collapse.getInstance(BS_COLLAPSE_EL) || new bootstrap.Collapse(BS_COLLAPSE_EL);
                instance.hide();
            }
        });
    });

    // Keep toggler aria-expanded in sync
    if (BS_COLLAPSE_EL && TOGGLER) {
        BS_COLLAPSE_EL.addEventListener('shown.bs.collapse', () => TOGGLER.setAttribute('aria-expanded', 'true'));
        BS_COLLAPSE_EL.addEventListener('hidden.bs.collapse', () => TOGGLER.setAttribute('aria-expanded', 'false'));
    }

    // Click outside to close mobile menu
    document.addEventListener('click', (e) => {
        if (!BS_COLLAPSE_EL) return;
        const toggleBtn = TOGGLER;
        if (!BS_COLLAPSE_EL.contains(e.target) && toggleBtn && !toggleBtn.contains(e.target)) {
            const bsInstance = bootstrap.Collapse.getInstance(BS_COLLAPSE_EL);
            if (bsInstance && BS_COLLAPSE_EL.classList.contains('show')) bsInstance.hide();
        }
    });

    // Scroll-to-top (click & keyboard)
    if (SCROLL_TOP_BTN) {
        SCROLL_TOP_BTN.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        SCROLL_TOP_BTN.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // IntersectionObserver for reveal animations (fade-in-up)
    const REVEAL_SEL = '.fade-in-up';
    const revealEls = document.querySelectorAll(REVEAL_SEL);
    if ('IntersectionObserver' in window && revealEls.length) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        revealEls.forEach(el => observer.observe(el));
    } else {
        // Fallback: show immediately
        revealEls.forEach(el => el.classList.add('animated'));
    }

    // Lazy-load images where attribute missing
    document.querySelectorAll('img').forEach(img => {
        if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
    });

    // Focus outline for keyboard users (added once when Tab pressed)
    (function manageFocusOutline() {
        function handleFirstTab(e) {
            if (e.key === 'Tab') {
                document.documentElement.classList.add('show-focus-outline');
                window.removeEventListener('keydown', handleFirstTab);
            }
        }
        window.addEventListener('keydown', handleFirstTab);
    })();

    // Theme toggle (gradient <-> split) persisted in localStorage
    function applyTheme(theme) {
        if (theme === 'split') {
            BODY.classList.remove('theme-gradient');
            BODY.classList.add('theme-split');
            COLOR_TOGGLE && COLOR_TOGGLE.setAttribute('aria-pressed', 'true');
            if (COLOR_TOGGLE_ICON) COLOR_TOGGLE_ICON.className = 'fas fa-columns';
        } else {
            BODY.classList.remove('theme-split');
            BODY.classList.add('theme-gradient');
            COLOR_TOGGLE && COLOR_TOGGLE.setAttribute('aria-pressed', 'false');
            if (COLOR_TOGGLE_ICON) COLOR_TOGGLE_ICON.className = 'fas fa-fill-drip';
        }
    }

    let currentTheme = localStorage.getItem(THEME_KEY) || 'gradient';
    applyTheme(currentTheme);

    if (COLOR_TOGGLE) {
        COLOR_TOGGLE.addEventListener('click', () => {
            currentTheme = (currentTheme === 'gradient') ? 'split' : 'gradient';
            localStorage.setItem(THEME_KEY, currentTheme);
            applyTheme(currentTheme);
        });
        COLOR_TOGGLE.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); COLOR_TOGGLE.click(); }
        });
    }

    // Ensure external links have rel for safety
    document.querySelectorAll('a[target="_blank"]').forEach(a => {
        if (!a.hasAttribute('rel')) a.setAttribute('rel', 'noopener noreferrer');
    });
});
```

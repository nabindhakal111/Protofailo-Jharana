// script.js
// Navbar shrink on scroll, smooth scrolling with offset, scroll-to-top, collapse handling, reveal-on-scroll
// Improved: account for fixed navbar height when scrolling, lazy-load profile image, keyboard support for scroll-top

document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');
    const scrollTopBtn = document.getElementById('scrollTop');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const bsCollapse = document.getElementById('navbarNav');
    const yearEl = document.getElementById('year');

    // Set current year in footer
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Ensure toggler aria state is initialized (for accessibility)
    const toggler = document.querySelector('.navbar-toggler');
    if (toggler && !toggler.hasAttribute('aria-expanded')) toggler.setAttribute('aria-expanded', 'false');

    // Helper: current navbar height to offset scrolling (returns 0 if not visible)
    function getNavbarOffset() {
        if (!navbar) return 0;
        const style = window.getComputedStyle(navbar);
        // if navbar is fixed at top, use its full height
        if (style.position === 'fixed' || style.position === 'sticky') {
            return Math.ceil(navbar.getBoundingClientRect().height);
        }
        return 0;
    }

    // Toggle navbar scrolled class and scroll-to-top visibility
    function onScroll() {
        const offsetThreshold = 60;
        if (window.scrollY > offsetThreshold) {
            if (navbar) navbar.classList.add('scrolled');
            if (scrollTopBtn) scrollTopBtn.classList.add('visible');
        } else {
            if (navbar) navbar.classList.remove('scrolled');
            if (scrollTopBtn) scrollTopBtn.classList.remove('visible');
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Smooth scrolling for internal links (accounts for fixed navbar)
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const navbarOffset = getNavbarOffset();
                    const targetTop = window.scrollY + target.getBoundingClientRect().top - navbarOffset - 12;
                    window.scrollTo({ top: targetTop, behavior: 'smooth' });

                    // If the navbar is collapsed (mobile), close it after click
                    if (bsCollapse && bsCollapse.classList.contains('show')) {
                        const collapseInstance = bootstrap.Collapse.getInstance(bsCollapse);
                        if (collapseInstance) collapseInstance.hide();
                    }
                }
            }
        });
    });

    // Scroll-to-top button (click and keyboard)
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        // Make keyboard-friendly (Enter/Space)
        scrollTopBtn.setAttribute('tabindex', '0');
        scrollTopBtn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Reveal on scroll using IntersectionObserver
    const revealElements = document.querySelectorAll('.fade-in-up');
    if ('IntersectionObserver' in window && revealElements.length) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(el => observer.observe(el));
    } else {
        // Fallback: animate them immediately
        revealElements.forEach(el => el.classList.add('animated'));
    }

    // Close bootstrap collapse when clicking outside (optional friendly UX)
    document.addEventListener('click', function (e) {
        if (!bsCollapse) return;
        const toggleBtn = document.querySelector('.navbar-toggler');
        // if click is outside the collapse and not on the toggler, hide
        if (!bsCollapse.contains(e.target) && (!toggleBtn || !toggleBtn.contains(e.target))) {
            const collapseInstance = bootstrap.Collapse.getInstance(bsCollapse);
            if (collapseInstance && bsCollapse.classList.contains('show')) {
                collapseInstance.hide();
            }
        }
    });

    // Accessibility: keep toggler aria-expanded in sync with collapse events
    if (toggler && bsCollapse) {
        bsCollapse.addEventListener('shown.bs.collapse', () => toggler.setAttribute('aria-expanded', 'true'));
        bsCollapse.addEventListener('hidden.bs.collapse', () => toggler.setAttribute('aria-expanded', 'false'));
    }

    // Lazy-load profile image if present (non-blocking enhancement)
    const profileImg = document.querySelector('.profile-img');
    if (profileImg && !profileImg.hasAttribute('loading')) {
        profileImg.setAttribute('loading', 'lazy');
    }

    // Small enhancement: focus outline for keyboard users (toggle class if using keyboard)
    (function manageFocusOutline() {
        function handleFirstTab(e) {
            if (e.key === 'Tab') {
                document.documentElement.classList.add('show-focus-outline');
                window.removeEventListener('keydown', handleFirstTab);
            }
        }
        window.addEventListener('keydown', handleFirstTab);
    })();
});

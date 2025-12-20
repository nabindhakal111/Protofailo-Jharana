// script.js
// Navbar shrink on scroll, smooth scrolling, scroll-to-top, collapse handling, reveal-on-scroll

document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');
    const scrollTopBtn = document.getElementById('scrollTop');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const bsCollapse = document.getElementById('navbarNav');
    const yearEl = document.getElementById('year');

    // Set current year in footer
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Toggle navbar scrolled class and scroll-to-top visibility
    function onScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            scrollTopBtn.classList.add('visible');
        } else {
            navbar.classList.remove('scrolled');
            scrollTopBtn.classList.remove('visible');
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Smooth scrolling for internal links
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    // If the navbar is collapsed (mobile), close it after click
                    if (bsCollapse && bsCollapse.classList.contains('show')) {
                        const collapseInstance = bootstrap.Collapse.getInstance(bsCollapse);
                        if (collapseInstance) collapseInstance.hide();
                    }
                }
            }
        });
    });

    // Scroll-to-top button
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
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
        if (!bsCollapse.contains(e.target) && !toggleBtn.contains(e.target)) {
            const collapseInstance = bootstrap.Collapse.getInstance(bsCollapse);
            if (collapseInstance && bsCollapse.classList.contains('show')) {
                collapseInstance.hide();
            }
        }
    });

    // Accessibility: ensure toggler has aria-expanded correct (Bootstrap handles most, but keep in sync)
    const toggler = document.querySelector('.navbar-toggler');
    if (toggler && bsCollapse) {
        bsCollapse.addEventListener('shown.bs.collapse', () => toggler.setAttribute('aria-expanded', 'true'));
        bsCollapse.addEventListener('hidden.bs.collapse', () => toggler.setAttribute('aria-expanded', 'false'));
    }
});

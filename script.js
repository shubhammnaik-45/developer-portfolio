// Portfolio interactions

document.addEventListener('DOMContentLoaded', () => {
    // Smooth-scroll all in-page links and close the mobile menu after selection.
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    function closeMenu() {
        if (!menuToggle || !navLinks) return;
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        menuToggle.textContent = '☰';
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
            menuToggle.textContent = isOpen ? '✕' : '☰';
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.getElementById(href.slice(1));
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            closeMenu();
        });
    });

    // Navbar appearance while scrolling.
    const navbar = document.querySelector('nav.navbar');
    const updateNavbar = () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    // Reveal sections when they enter the viewport.
    const sections = document.querySelectorAll('.section');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        sections.forEach(section => {
            section.classList.add('reveal');
            observer.observe(section);
        });
    } else {
        sections.forEach(section => section.classList.add('visible'));
    }

    // Back-to-top control.
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('show', window.scrollY > 400);
        }, { passive: true });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Hero typing animation.
    const typingText = document.getElementById('typing-text');
    if (typingText) {
        const roles = ['Software Developer', 'Problem Solver', 'Full Stack Developer', 'Technology Enthusiast'];
        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            charIndex += deleting ? -1 : 1;
            typingText.textContent = currentRole.substring(0, charIndex);
            let delay = deleting ? 45 : 90;

            if (!deleting && charIndex === currentRole.length) {
                deleting = true;
                delay = 1200;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 350;
            }
            window.setTimeout(typeEffect, delay);
        }
        typeEffect();
    }
});

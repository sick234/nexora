// ==========================================================================
// Nexora — Interacciones
// ==========================================================================

(function() {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ==================== GSAP ====================
    if (window.gsap && !prefersReducedMotion) {
        gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

        // Hero entrada
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        const heroEls = ['.hero-badge', '.hero-title', '.hero-subtitle', '.hero-actions', '.hero-meta'];
        heroEls.forEach((sel, i) => {
            if (document.querySelector(sel)) {
                heroTl.from(sel, { opacity: 0, y: 24, duration: 0.7 }, i * 0.08);
            }
        });
        if (document.querySelector('.hero-showcase')) {
            heroTl.from('.hero-showcase', { opacity: 0, scale: 0.94, duration: 1, ease: 'power4.out' }, 0.2);
        }

        // Scroll animations (fade-up genéricos)
        const fadeSelectors = [
            '.service-card', '.step', '.stat', '.portfolio-item',
            '.price-card', '.testimonial-card', '.faq-item',
            '.team-card', '.value-item', '.blog-card'
        ];
        fadeSelectors.forEach(sel => {
            gsap.utils.toArray(sel).forEach((el, i) => {
                gsap.from(el, {
                    scrollTrigger: { trigger: el, start: 'top 85%', once: true },
                    opacity: 0, y: 32, duration: 0.7, delay: (i % 4) * 0.06, ease: 'power3.out'
                });
            });
        });

        // Section headers fade
        gsap.utils.toArray('.section-header').forEach(el => {
            gsap.from(el, {
                scrollTrigger: { trigger: el, start: 'top 85%', once: true },
                opacity: 0, y: 24, duration: 0.8, ease: 'power3.out'
            });
        });

        // Counters
        gsap.utils.toArray('.stat-num[data-count]').forEach(el => {
            const text = el.textContent.trim();
            const match = text.match(/^([^\d]*)(\d+)(.*)$/);
            if (!match) return;
            const prefix = match[1], target = parseInt(match[2], 10), suffix = match[3];
            const obj = { v: 0 };
            gsap.to(obj, {
                scrollTrigger: { trigger: el, start: 'top 85%', once: true },
                v: target, duration: 1.8, ease: 'power3.out', snap: { v: 1 },
                onUpdate: () => { el.textContent = prefix + Math.round(obj.v) + suffix; }
            });
        });

        // Smooth scroll para anclas
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (!href || href === '#') return;
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    gsap.to(window, { duration: 0.9, scrollTo: { y: target, offsetY: 90 }, ease: 'power3.inOut' });
                }
            });
        });
    }

    // ==================== NAV ACTIVA POR SCROLL (solo home) ====================
    const sections = document.querySelectorAll('section[id]');
    if (sections.length && window.IntersectionObserver) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    document.querySelectorAll('.nav-link').forEach(link => {
                        const href = link.getAttribute('href') || '';
                        link.classList.toggle('active', href === '#' + id);
                    });
                }
            });
        }, { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' });
        sections.forEach(s => io.observe(s));
    }

    // ==================== MENÚ MÓVIL ====================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
            document.body.classList.toggle('menu-open', isOpen);
        });
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // ==================== FAQ — cierra otros al abrir uno ====================
    document.querySelectorAll('.faq-item').forEach(item => {
        item.addEventListener('toggle', () => {
            if (item.open) {
                document.querySelectorAll('.faq-item').forEach(o => {
                    if (o !== item) o.open = false;
                });
            }
        });
    });

    // ==================== FORM (contacto) — redirige a WhatsApp ====================
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const data = new FormData(contactForm);
            const nombre = (data.get('nombre') || '').toString().trim();
            const empresa = (data.get('empresa') || '').toString().trim();
            const tipo = (data.get('tipo') || '').toString().trim();
            const mensaje = (data.get('mensaje') || '').toString().trim();
            let text = `Hola Nexora! Soy ${nombre}`;
            if (empresa) text += ` de ${empresa}`;
            text += `.%0A%0ATipo de proyecto: ${tipo}`;
            if (mensaje) text += `%0A%0A${mensaje}`;
            const url = `https://wa.me/527352434405?text=${encodeURIComponent(text).replace(/%2520/g, '%20')}`;
            window.open(url, '_blank', 'noopener');
        });
    }

    // ==================== PAUSE ANIMATIONS WHEN HIDDEN ====================
    document.addEventListener('visibilitychange', () => {
        if (!window.gsap) return;
        if (document.hidden) gsap.globalTimeline.pause();
        else gsap.globalTimeline.resume();
    });

    // ==================== REFRESH SCROLLTRIGGER ====================
    window.addEventListener('resize', () => {
        if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, { passive: true });

})();

'use client';

import { useEffect } from 'react';

// One small script for all the page motion:
//  - elements with data-reveal get the class "is-in" when they scroll into view (once)
//  - the scroll position goes into the CSS variable --sy (for parallax) and html[data-scrolled]
// Everything is skipped for people who ask their system for reduced motion.
export default function Motion() {
    useEffect(() => {
        const root = document.documentElement;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const els = document.querySelectorAll('[data-reveal]');

        if (reduce || !('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('is-in'));
            return;
        }

        root.classList.add('motion');

        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-in');
                        io.unobserve(e.target);
                    }
                }
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
        );
        els.forEach((el) => io.observe(el));

        let raf = 0;
        const onScroll = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const y = window.scrollY;
                root.style.setProperty('--sy', String(Math.min(y, 1400)));
                root.toggleAttribute('data-scrolled', y > 24);
            });
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            io.disconnect();
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(raf);
            root.classList.remove('motion');
        };
    }, []);

    return null;
}

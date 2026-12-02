'use client';

import { useEffect, useRef, useState } from 'react';

// "back to top" button: shows after scrolling a bit, the ring fills as you go down the page
export default function ScrollTop({ after = 600 }) {
    const [show, setShow] = useState(false);
    const ring = useRef(null);

    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setShow(y > after);
            ring.current?.style.setProperty('--p', max > 0 ? Math.min(1, y / max) : 0);
        };
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [after]);

    const toTop = () => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    };

    return (
        <button
            type="button"
            ref={ring}
            className={`scroll-top${show ? ' is-on' : ''}`}
            onClick={toTop}
            aria-label="Înapoi sus"
            tabIndex={show ? 0 : -1}
        >
            <svg viewBox="0 0 44 44" aria-hidden="true">
                <circle className="scroll-top-track" cx="22" cy="22" r="20" />
                <circle className="scroll-top-fill" cx="22" cy="22" r="20" pathLength="1" />
                <path d="M22 29V15M15.5 21.5L22 15l6.5 6.5" className="scroll-top-arrow" />
            </svg>
        </button>
    );
}
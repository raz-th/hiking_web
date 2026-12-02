'use client';

import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const anchor = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fmtKm = (km) => (km ? `${km.toLocaleString('ro-RO', { maximumFractionDigits: 1 })} km` : '');
const MAX_RESULTS = 60;

function Row({ t, showRegion }) {
    return (
        <li>
            <Link href={`/trasee/${t.slug}`}>{t.name}</Link>
            <span>{[showRegion && (t.region || t.near), fmtKm(t.km)].filter(Boolean).join(' · ')}</span>
        </li>
    );
}

// rendered once; while searching it is only hidden, so typing never re-renders thousands of rows
const FullList = memo(function FullList({ groups }) {
    return (
        <>
            <nav className="trail-jump" aria-label="Zone">
                {groups.map(([r, list]) => (
                    <a key={r} href={`#${anchor(r)}`}>{r} <span>{list.length}</span></a>
                ))}
            </nav>
            {groups.map(([r, list]) => (
                <section key={r} id={anchor(r)} className="trail-group">
                    <h2>{r}</h2>
                    <ul>{list.map((t) => <Row key={t.id} t={t} />)}</ul>
                </section>
            ))}
        </>
    );
});

const Results = memo(function Results({ results }) {
    if (!results.length) {
        return (
            <section className="trail-group">
                <h2>Niciun traseu</h2>
                <p className="trail-empty">Încearcă doar o parte din nume, de exemplu „omu” în loc de „Vârful Omu din Bușteni”.</p>
            </section>
        );
    }
    const n = results.length;
    return (
        <section className="trail-group">
            <h2>{n === 1 ? '1 traseu' : `${n} ${n % 100 >= 20 ? 'de ' : ''}trasee`}</h2>
            <ul>{results.slice(0, MAX_RESULTS).map((t) => <Row key={t.id} t={t} showRegion />)}</ul>
            {n > MAX_RESULTS && <p className="trail-empty">Sunt primele {MAX_RESULTS}. Mai adaugă un cuvânt ca să restrângi.</p>}
        </section>
    );
});

// trails: [{ id, slug, name, region, near, km }], filtered in the browser, no extra requests
export default function TrailSearch({ trails }) {
    const [q, setQ] = useState('');
    const query = useDeferredValue(q); // the input stays instant, the list catches up
    const input = useRef(null);

    useEffect(() => {
        const start = new URLSearchParams(window.location.search).get('q');
        if (start) setQ(start);
        const onKey = (e) => {
            if (e.key === '/' && document.activeElement !== input.current) { e.preventDefault(); input.current?.focus(); }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    // ?q= in the address so a search can be shared (written after a short pause, not on every key)
    useEffect(() => {
        const id = setTimeout(() => {
            const url = new URL(window.location.href);
            if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q');
            window.history.replaceState(null, '', url);
        }, 400);
        return () => clearTimeout(id);
    }, [query]);

    const index = useMemo(
        () => trails.map((t) => ({ t, name: norm(t.name), hay: norm(`${t.name} ${t.region || ''} ${t.near || ''}`) })),
        [trails]
    );

    const key = norm(query).split(/\s+/).filter((w) => w.length > 1).join(' ');
    const results = useMemo(() => {
        if (!key) return null;
        const words = key.split(' ');
        const inName = [];
        const other = [];
        for (const it of index) {
            if (!words.every((w) => it.hay.includes(w))) continue;
            (words.every((w) => it.name.includes(w)) ? inName : other).push(it.t);
        }
        return inName.concat(other);
    }, [index, key]);

    const groups = useMemo(() => {
        const m = new Map();
        for (const t of trails) {
            const k = t.region || 'Alte zone';
            if (!m.has(k)) m.set(k, []);
            m.get(k).push(t);
        }
        return [...m.entries()].sort(([a], [b]) =>
            a === 'Alte zone' ? 1 : b === 'Alte zone' ? -1 : a.localeCompare(b, 'ro'));
    }, [trails]);

    return (
        <>
            <div className="trail-search">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                    <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                    ref={input}
                    type="search"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Caută un vârf, o cabană, o zonă sau un oraș"
                    aria-label="Caută trasee"
                    autoComplete="off"
                />
                {q ? (
                    <button type="button" onClick={() => { setQ(''); input.current?.focus(); }} aria-label="Șterge">×</button>
                ) : (
                    <kbd>/</kbd>
                )}
            </div>

            {results && <Results results={results} />}

            <div hidden={!!results}>
                <FullList groups={groups} />
            </div>
        </>
    );
}

import '../../trasee/trasee.css';
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    getZones, getZone, getZoneTrails, zoneMapUrl, trailSlug, effort, fmtDuration, SITE_URL,
} from '../../trasee/data';
import Marking from '../../trasee/Marking';

export async function generateStaticParams() {
    const zones = await getZones();
    return zones.map((z) => ({ slug: z.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const z = await getZone(slug);
    if (!z) return { title: 'Zonă negăsită' };
    const title = `Trasee în ${z.region}: ${z.n} trasee marcate`;
    const description = `Toate traseele marcate din ${z.region}, pe hartă: cele mai ușoare pentru început, cele mai lungi, de unde pleci și ce cabane și vârfuri găsești.`;
    const map = zoneMapUrl(z, 1200, 630);
    return {
        title,
        description,
        alternates: { canonical: `${SITE_URL}/zone/${z.slug}` },
        openGraph: { title, description, images: map ? [{ url: map, width: 1200, height: 630 }] : [] },
    };
}

export default function Page({ params }) {
    return (
        <Suspense fallback={<main className="trail-page trail-wait" />}>
            <ZoneView params={params} />
        </Suspense>
    );
}

const km = (v) => `${v.toLocaleString('ro-RO', { maximumFractionDigits: 1 })} km`;

function TrailRow({ t, note }) {
    return (
        <li>
            <span className="zone-name">
                <Marking color={t.markingColor} shape={t.markingShape} size={20} />
                <Link href={`/trasee/${trailSlug(t)}`}>{t.name}</Link>
            </span>
            <span>{note}</span>
        </li>
    );
}

// counts how often each value appears, most frequent first
function top(values, n) {
    const m = new Map();
    for (const v of values) if (v) m.set(v, (m.get(v) || 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
}

async function ZoneView({ params }) {
    const { slug } = await params;
    const z = await getZone(slug);
    if (!z) notFound();

    const [trails, zones] = await Promise.all([getZoneTrails(z.region), getZones()]);
    const withKm = trails.filter((t) => t.km);

    const easiest = [...withKm].sort((a, b) => effort(a) - effort(b)).slice(0, 5);
    const longest = [...withKm].sort((a, b) => b.km - a.km).slice(0, 5);
    const steepest = trails.filter((t) => t.gain).sort((a, b) => b.gain - a.gain).slice(0, 5);
    const towns = top(trails.map((t) => t.nearTown), 8);
    const places = top(trails.flatMap((t) => t.places || []), 16);
    const highest = Math.max(0, ...trails.map((t) => t.maxEle || 0));
    const totalKm = withKm.reduce((s, t) => s + t.km, 0);
    const shortest = withKm.length ? Math.min(...withKm.map((t) => t.km)) : null;
    const longestKm = longest[0]?.km;

    const nearby = zones
        .filter((o) => o.slug !== z.slug)
        .map((o) => ({ ...o, d: (o.lat - z.lat) ** 2 + ((o.lng - z.lng) * 0.7) ** 2 }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 6);

    const map = zoneMapUrl(z);
    const url = `${SITE_URL}/zone/${z.slug}`;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `Trasee în ${z.region}`,
        url,
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: trails.length,
            itemListElement: trails.slice(0, 30).map((t, i) => ({
                '@type': 'ListItem', position: i + 1, name: t.name, url: `${SITE_URL}/trasee/${trailSlug(t)}`,
            })),
        },
    };

    return (
        <main className="trail-page zone-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <nav className="trail-crumbs" aria-label="Breadcrumb">
                <Link href="/zone">Zone</Link><span>/</span><span>{z.region}</span>
            </nav>

            <header className="trail-head">
                <h1>Trasee în {z.region}</h1>
                <p className="trail-route">
                    {trails.length} trasee marcate
                    {shortest && longestKm ? `, de la ${km(shortest)} la ${km(longestKm)}` : ''}
                    {highest ? `. Cel mai sus ajungi la ${highest} m.` : '.'}
                </p>
            </header>

            <dl className="trail-facts">
                <div><dt>Trasee</dt><dd>{trails.length}</dd></div>
                {totalKm > 0 && <div><dt>Poteci marcate</dt><dd>{Math.round(totalKm)} km</dd></div>}
                {highest > 0 && <div><dt>Cel mai sus</dt><dd>{highest} m</dd></div>}
                {towns[0] && <div><dt>Pleci din</dt><dd>{towns[0][0]}</dd></div>}
            </dl>

            {map && (
                <figure className="trail-map">
                    <img src={map} alt={`Harta traseelor din ${z.region}`} width={1200} height={640} loading="eager" />
                    <figcaption>© Mapbox © OpenStreetMap</figcaption>
                </figure>
            )}

            <div className="zone-picks">
                {easiest.length > 0 && (
                    <section className="trail-related">
                        <h2>Pentru început</h2>
                        <ul>{easiest.map((t) => <TrailRow key={t.id} t={t} note={[km(t.km), t.gain ? `↑${Math.round(t.gain)} m` : null].filter(Boolean).join(' · ')} />)}</ul>
                    </section>
                )}
                {longest.length > 0 && (
                    <section className="trail-related">
                        <h2>Cele mai lungi</h2>
                        <ul>{longest.map((t) => <TrailRow key={t.id} t={t} note={[km(t.km), fmtDuration(t.minutes)].filter(Boolean).join(' · ')} />)}</ul>
                    </section>
                )}
                {steepest.length > 0 && (
                    <section className="trail-related">
                        <h2>Cea mai multă urcare</h2>
                        <ul>{steepest.map((t) => <TrailRow key={t.id} t={t} note={`↑${Math.round(t.gain)} m`} />)}</ul>
                    </section>
                )}
            </div>

            {towns.length > 0 && (
                <section className="trail-text">
                    <h2>De unde pleci</h2>
                    <p className="zone-inline">
                        {towns.map(([name, n]) => <span key={name}>{name} <em>{n}</em></span>)}
                    </p>
                </section>
            )}

            {places.length > 0 && (
                <section className="trail-text">
                    <h2>Cabane, vârfuri și alte repere</h2>
                    <p className="zone-inline">
                        {places.map(([name, n]) => <span key={name}>{name} <em>{n}</em></span>)}
                    </p>
                </section>
            )}

            <section className="trail-group">
                <h2>Toate traseele din {z.region}</h2>
                <ul>
                    {trails.map((t) => (
                        <TrailRow
                            key={t.id}
                            t={t}
                            note={[t.km ? km(t.km) : null, t.difficulty].filter(Boolean).join(' · ')}
                        />
                    ))}
                </ul>
            </section>

            {nearby.length > 0 && (
                <section className="trail-related">
                    <h2>Zone apropiate</h2>
                    <ul>
                        {nearby.map((o) => (
                            <li key={o.slug}>
                                <Link href={`/zone/${o.slug}`}>{o.region}</Link>
                                <span>{o.n} trasee</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <p className="trail-source">
                Datele provin din OpenStreetMap (© contribuitorii OpenStreetMap, ODbL). Timpii și dificultatea sunt estimări;
                verifică marcajele și vremea înainte să pleci.
            </p>
        </main>
    );
}

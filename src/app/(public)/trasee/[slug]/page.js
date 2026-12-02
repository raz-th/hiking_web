import '../trasee.css';
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    getTrail, getRelated, getAllTrails, idFromSlug, trailSlug, slugify,
    summaryLine, fmtDuration, staticMapUrl, profile, SITE_URL,
} from '../data';
import Marking from '../Marking';
import { SITE } from '../../site';

export async function generateStaticParams() {
    const all = await getAllTrails();
    return all.slice(0, 150).map((t) => ({ slug: trailSlug(t) }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const t = await getTrail(idFromSlug(slug));
    if (!t) return { title: 'Traseu negăsit' };
    const title = `${t.name}${t.region ? `, ${t.region}` : ''} · traseu montan`;
    const description = (t.description?.split('\n')[0] || summaryLine(t)).slice(0, 158);
    const map = staticMapUrl(t, 1200, 630);
    return {
        title,
        description,
        alternates: { canonical: `${SITE_URL}/trasee/${trailSlug(t)}` },
        openGraph: { title, description, type: 'article', images: map ? [{ url: map, width: 1200, height: 630 }] : [] },
    };
}

export default function Page({ params }) {
    return (
        <Suspense fallback={<main className="trail-page trail-wait" />}>
            <TrailView params={params} />
        </Suspense>
    );
}

async function TrailView({ params }) {
    const { slug } = await params;
    const t = await getTrail(idFromSlug(slug));
    if (!t) notFound();

    const related = await getRelated(t);
    const map = staticMapUrl(t);
    const prof = profile(t);
    const paragraphs = (t.description || '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    const url = `${SITE_URL}/trasee/${trailSlug(t)}`;

    const facts = [
        t.km && ['Distanță', `${t.km.toLocaleString('ro-RO', { maximumFractionDigits: 1 })} km`],
        t.gain && ['Urcare', `${Math.round(t.gain)} m`],
        t.maxEle && ['Cel mai sus', `${Math.round(t.maxEle)} m`],
        t.minutes && ['Timp', fmtDuration(t.minutes)],
        t.difficulty && ['Dificultate', t.difficulty],
    ].filter(Boolean);

    const jsonLd = [
        {
            '@context': 'https://schema.org',
            '@type': 'TouristAttraction',
            name: t.name,
            description: paragraphs[0] || summaryLine(t),
            url,
            ...(t.lines[0]?.[0] && {
                geo: { '@type': 'GeoCoordinates', latitude: t.lines[0][0][1], longitude: t.lines[0][0][0] },
            }),
            ...(t.region && { containedInPlace: { '@type': 'Place', name: t.region } }),
            touristType: 'Drumeție montană',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Trasee', item: `${SITE_URL}/trasee` },
                ...(t.region ? [{ '@type': 'ListItem', position: 2, name: t.region, item: `${SITE_URL}/trasee#${slugify(t.region)}` }] : []),
                { '@type': 'ListItem', position: t.region ? 3 : 2, name: t.name, item: url },
            ],
        },
    ];

    return (
        <main className="trail-page">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <nav className="trail-crumbs" aria-label="Breadcrumb">
                <Link href="/trasee">Trasee</Link>
                {t.region && <><span>/</span><Link href={`/trasee#${slugify(t.region)}`}>{t.region}</Link></>}
            </nav>

            <header className="trail-head">
                <h1>{t.name}</h1>
                {(t.from || t.to) && (
                    <p className="trail-route">{[t.from, t.to].filter(Boolean).join(' → ')}</p>
                )}
                {t.nearTown && <p className="trail-near">Cel mai aproape oraș: {t.nearTown}</p>}
            </header>

            <dl className="trail-facts">
                {facts.map(([k, v]) => (
                    <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
                {(t.markingColor || t.marking) && (
                    <div>
                        <dt>Marcaj</dt>
                        <dd className="trail-mark">
                            <Marking color={t.markingColor} shape={t.markingShape} />
                            <span>{t.marking || [t.markingShape, t.markingColor].filter(Boolean).join(' ')}</span>
                        </dd>
                    </div>
                )}
            </dl>

            {map && (
                <figure className="trail-map">
                    <img src={map} alt={`Harta traseului ${t.name}`} width={1200} height={640} loading="eager" />
                    <figcaption>© Mapbox © OpenStreetMap</figcaption>
                </figure>
            )}

            {prof && (
                <figure className="trail-profile">
                    <svg viewBox={`0 0 ${prof.w} ${prof.h}`} preserveAspectRatio="none" role="img" aria-label="Profil de altitudine">
                        <path d={prof.area} className="trail-profile-area" />
                        <path d={prof.line} className="trail-profile-line" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <figcaption>
                        <span>{prof.min} m</span>
                        <span>profil de altitudine, {prof.km.toFixed(1)} km</span>
                        <span>{prof.max} m</span>
                    </figcaption>
                </figure>
            )}

            {paragraphs.length > 0 && (
                <section className="trail-text">
                    <h2>Despre traseu</h2>
                    {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                </section>
            )}

            {t.places.length > 0 && (
                <section className="trail-text">
                    <h2>Pe drum</h2>
                    <p className="trail-places">{t.places.join(', ')}</p>
                </section>
            )}

            <aside className="trail-app">
                <div>
                    <strong>Mergi pe el cu telefonul în buzunar.</strong>
                    <p>În aplicație ai harta offline, ora la care să pleci ca să nu te prindă întunericul și ce au raportat alții pe traseu în ultimele zile.</p>
                </div>
                <div className="trail-app-links">
                    {SITE.playUrl && <a href={SITE.playUrl} className="btn">Google Play</a>}
                    {SITE.appStoreUrl && <a href={SITE.appStoreUrl} className="btn btn-ghost">App Store</a>}
                </div>
            </aside>

            {related.length > 0 && (
                <section className="trail-related">
                    <h2>Tot prin {t.region}</h2>
                    <ul>
                        {related.map((r) => (
                            <li key={r.id}>
                                <Link href={`/trasee/${trailSlug(r)}`}>{r.name}</Link>
                                <span>{summaryLine({ ...r, region: null })}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <p className="trail-source">
                Datele traseului provin din OpenStreetMap (© contribuitorii OpenStreetMap, ODbL) și pot avea greșeli.
                Verifică marcajele pe teren.
            </p>
        </main>
    );
}

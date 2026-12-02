import './trasee.css';
import { getAllTrails, trailSlug, SITE_URL } from './data';
import TrailSearch from './TrailSearch';

export const metadata = {
    title: 'Trasee montane din România, pe zone',
    description: 'Trasee marcate din Carpați, grupate pe masive: distanță, urcare, marcaj și hartă pentru fiecare.',
    alternates: { canonical: `${SITE_URL}/trasee` },
};

export default async function TrailsIndex() {
    const all = await getAllTrails();
    const trails = all.map((t) => ({
        id: t.id,
        slug: trailSlug(t),
        name: t.name,
        region: t.region,
        near: t.nearTown,
        km: t.km,
    }));
    const zones = new Set(trails.map((t) => t.region || 'Alte zone')).size;

    return (
        <main className="trail-page trail-index">
            <header className="trail-head">
                <h1>Trasee</h1>
                <p className="trail-route">{trails.length.toLocaleString('ro-RO')} de trasee, în {zones} de zone.</p>
            </header>
            <TrailSearch trails={trails} />
        </main>
    );
}

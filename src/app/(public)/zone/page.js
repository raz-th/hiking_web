import '../trasee/trasee.css';
import Link from 'next/link';
import { getZones, SITE_URL } from '../trasee/data';

export const metadata = {
    title: 'Zone montane din România: trasee pe masive',
    description: 'Munții României, unul câte unul: câte trasee marcate are fiecare masiv, cele mai ușoare pentru început și de unde pleci.',
    alternates: { canonical: `${SITE_URL}/zone` },
};

export default async function Zones() {
    const zones = await getZones();
    const total = zones.reduce((s, z) => s + z.n, 0);
    const byName = [...zones].sort((a, b) => a.region.localeCompare(b.region, 'ro'));

    return (
        <main className="trail-page">
            <header className="trail-head">
                <h1>Zone</h1>
                <p className="trail-route">{zones.length} de masive și zone, {total.toLocaleString('ro-RO')} de trasee în total.</p>
            </header>

            <section className="trail-related zone-top">
                <h2>Cu cele mai multe trasee</h2>
                <ol>
                    {zones.slice(0, 10).map((z) => (
                        <li key={z.slug}>
                            <Link href={`/zone/${z.slug}`}>{z.region}</Link>
                            <span>{z.n} trasee</span>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="trail-group">
                <h2>Toate, alfabetic</h2>
                <ul className="zone-columns">
                    {byName.map((z) => (
                        <li key={z.slug}>
                            <Link href={`/zone/${z.slug}`}>{z.region}</Link>
                            <span>{z.n}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}

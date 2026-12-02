import Link from 'next/link';
import './(public)/public.css';
import './(public)/trasee/trasee.css';
import { getZones } from './(public)/trasee/data';

export const metadata = { title: 'Pagina nu există' };

export default async function NotFound() {
    const zones = (await getZones()).slice(0, 8); // the zones with the most trails

    return (
        <div className="pub">
            <main className="trail-page lost">
                <p className="lost-code">404</p>
                <h1>Aici nu duce niciun marcaj.</h1>
                <p className="trail-route">
                    Pagina nu există sau a fost mutată. Întoarce-te la ultimul semn pe care l-ai văzut:
                </p>

                <div className="lost-actions">
                    <Link href="/trasee" className="btn-dark">Caută un traseu</Link>
                    <Link href="/" className="btn-light">Pagina principală</Link>
                </div>

                {zones.length > 0 && (
                    <section className="trail-related">
                        <h2>Sau alege o zonă</h2>
                        <ul>
                            {zones.map((z) => (
                                <li key={z.slug}>
                                    <Link href={`/zone/${z.slug}`}>{z.region}</Link>
                                    <span>{z.n} trasee</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </main>
        </div>
    );
}

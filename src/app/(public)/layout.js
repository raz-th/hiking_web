import Link from 'next/link';
import { SITE } from './site';
import { Arrow } from './ui';
import './public.css';

export const metadata = {
    title: { default: `${SITE.name} · trasee montane din România`, template: `%s · ${SITE.name}` },
    description: 'Trasee montane din România pe hartă: vremea de pe vârf, raportări de pe traseu, înregistrare GPS și locație live pentru cei de acasă.',
};

export default function PublicLayout({ children }) {
    const store = SITE.playUrl || SITE.appStoreUrl || '/#descarca';
    return (
        <div className="pub">
            <header className="nav-wrap">
                <nav className="nav">
                    <Link href="/" className="nav-logo">
                        <span className="nav-mark" aria-hidden="true">▲</span>
                        {SITE.name}
                    </Link>
                    <div className="nav-links">
                        <Link href="/#functii">Funcții</Link>
                        <Link href="/#cum-merge">Cum merge</Link>
                        <Link href="/#preturi">Prețuri</Link>
                        <Link href="/#intrebari">Întrebări</Link>
                    </div>
                    <a href={store} className="btn-dark btn-sm">
                        Descarcă <span className="btn-dot"><Arrow /></span>
                    </a>
                </nav>
            </header>

            <main>{children}</main>

            <footer className="foot">
                <div className="foot-in">
                    <div>
                        <p className="foot-logo"><span className="nav-mark" aria-hidden="true">▲</span>{SITE.name}</p>
                        <p className="foot-muted">Trasee montane din România. Date hărți © OpenStreetMap contributors, © Mapbox.</p>
                    </div>
                    <div className="foot-links">
                        <Link href="/confidentialitate">Confidențialitate</Link>
                        <Link href="/termeni">Termeni</Link>
                        <Link href="/sterge-cont">Ștergerea contului</Link>
                        <Link href="/contact">Contact</Link>
                    </div>
                </div>
                <p className="foot-copy">© 2026 {SITE.name}</p>
            </footer>
        </div>
    );
}


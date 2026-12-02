import Link from 'next/link';
import { SITE } from './site';
import { Arrow } from './ui';
import './public.css';
import ScrollTop from '@/components/ScrollTop';
import MobileMenu from '@/components/MobileMenu';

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
                        <Link href="/trasee">Trasee</Link>
                        <Link href="/zone">Zone</Link>
                        <Link href="/ghiduri">Ghiduri</Link>
                        <Link href="/#preturi">Prețuri</Link>
                    </div>
                    <div className="nav-end">
                        <a href={store} className="btn-dark btn-sm">
                            Descarcă <span className="btn-dot"><Arrow /></span>
                        </a>
                        <MobileMenu store={store} name={SITE.name} />
                    </div>
                </nav>
            </header>

            <main>{children}</main>

            <footer className="foot">
                <div className="foot-in">
                    <div>
                        <p className="foot-logo"><span className="nav-mark" aria-hidden="true">▲</span>{SITE.name}</p>
                        <p className="foot-muted">Trasee montane din România. Date hărți © OpenStreetMap contributors, © Mapbox.</p>
                        <p className="foot-muted">Urgență pe munte: <a href="tel:112">112</a> sau <a href="tel:0725826668">0SALVAMONT (0725 826 668)</a></p>
                    </div>
                    <div className="foot-cols">
                        <div className="foot-links">
                            <Link href="/trasee">Trasee</Link>
                            <Link href="/zone">Zone</Link>
                            <Link href="/ghiduri">Ghiduri</Link>
                            <Link href="/siguranta">Siguranță pe munte</Link>
                        </div>
                        <div className="foot-links">
                            <Link href="/confidentialitate">Confidențialitate</Link>
                            <Link href="/cookies">Cookie-uri</Link>
                            <Link href="/termeni">Termeni</Link>
                            <Link href="/sterge-cont">Ștergerea contului</Link>
                            <Link href="/contact">Contact</Link>
                        </div>
                    </div>
                </div>
                <p className="foot-copy">© 2026 {SITE.name}</p>
            </footer>

            <ScrollTop />
        </div>
    );
}
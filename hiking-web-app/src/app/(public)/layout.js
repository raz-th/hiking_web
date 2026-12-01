import Link from 'next/link';
import { SITE } from './site';
import './public.css';

export const metadata = {
    title: { default: `${SITE.name} · trasee montane din România`, template: `%s · ${SITE.name}` },
    description: 'Trasee montane din România pe hartă: înregistrare GPS, vremea pe vârf, raportări de pe traseu și locație live pentru cei de acasă.',
};

export default function PublicLayout({ children }) {
    return (
        <div className="pub">
            <header className="pub-header">
                <div className="pub-wrap pub-header-in">
                    <Link href="/" className="pub-logo">{SITE.name}</Link>
                    <nav className="pub-nav">
                        <Link href="/">Aplicația</Link>
                        <Link href="/confidentialitate">Confidențialitate</Link>
                        <Link href="/contact">Contact</Link>
                    </nav>
                </div>
            </header>

            <main className="pub-main">{children}</main>

            <footer className="pub-footer">
                <div className="pub-wrap pub-footer-in">
                    <p>© 2026 {SITE.name}. Date hărți © OpenStreetMap contributors, © Mapbox.</p>
                    <nav className="pub-footer-nav">
                        <Link href="/confidentialitate">Confidențialitate</Link>
                        <Link href="/termeni">Termeni</Link>
                        <Link href="/sterge-cont">Ștergerea contului</Link>
                        <Link href="/contact">Contact</Link>
                    </nav>
                </div>
            </footer>
        </div>
    );
}

import Link from 'next/link';
import { SITE } from '../site';

export const metadata = {
    title: 'Cookie-uri',
    description: `Ce stochează ${SITE.name} în browserul tău și de ce.`,
};

// Keep this page true: if you ever add analytics, ads or a chat widget, update it (and add a consent banner).
export default function Cookies() {
    return (
        <main className="pub-page">
            <h1>Cookie-uri</h1>
            <p className="pub-updated">Ultima actualizare: {SITE.updated}</p>

            <div className="pub-note">
                <p style={{ margin: 0 }}>
                    <strong>Pe scurt:</strong> site-ul nu folosește cookie-uri de urmărire sau de publicitate și nu te urmărește de la un site la altul.
                    De aceea nu îți arătăm un banner de consimțământ.
                </p>
            </div>

            <h2>Ce poate rămâne în browserul tău</h2>
            <table className="pub-table">
                <thead>
                    <tr><th>Ce</th><th>De ce</th><th>Cât timp</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Bucăți de hartă (cache)</td>
                        <td>Pe pagina de locație live, harta Mapbox păstrează temporar imaginile hărții ca să se încarce mai repede.</td>
                        <td>Până le șterge browserul</td>
                    </tr>
                    <tr>
                        <td>Setări tehnice</td>
                        <td>Strict necesare ca paginile să funcționeze (de exemplu, preferința pentru animații reduse vine direct din sistemul tău).</td>
                        <td>Pe durata vizitei</td>
                    </tr>
                </tbody>
            </table>

            <h2>Servicii terțe</h2>
            <p>
                Hărțile sunt furnizate de Mapbox, iar datele traseelor provin din OpenStreetMap. Când o pagină încarcă o hartă,
                browserul tău cere imaginile direct de la Mapbox, care vede adresa IP, ca orice server web.
                Detalii în <a href="https://www.mapbox.com/legal/privacy" target="_blank" rel="noreferrer">politica de confidențialitate Mapbox</a>.
            </p>

            <h2>Cum le ștergi</h2>
            <p>
                Din setările browserului, la „Confidențialitate” sau „Date de navigare”, poți șterge oricând cookie-urile și datele stocate de site.
            </p>

            <h2>Întrebări</h2>
            <p>
                Scrie-ne la <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Mai multe despre datele tale găsești în{' '}
                <Link href="/confidentialitate">politica de confidențialitate</Link>.
            </p>
        </main>
    );
}

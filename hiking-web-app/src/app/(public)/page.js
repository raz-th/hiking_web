import Link from 'next/link';
import { SITE } from './site';

export const metadata = { title: { absolute: 'Hike · trasee montane din România' } };

// screenshots go in /public/landing/ (see CE-POZE-TREBUIE.txt); missing ones show an empty phone frame
function Phone({ src, alt }) {
    return (
        <div className="pub-phone" role="img" aria-label={alt}>
            <div className="pub-phone-screen" style={{ backgroundImage: `url(${src})` }} />
        </div>
    );
}

function Stores() {
    return (
        <div className="pub-stores">
            {SITE.playUrl ? (
                <a className="pub-store" href={SITE.playUrl}>Descarcă din Google Play</a>
            ) : (
                <span className="pub-store pub-store-soon">Google Play · în curând</span>
            )}
            {SITE.appStoreUrl ? (
                <a className="pub-store" href={SITE.appStoreUrl}>Descarcă din App Store</a>
            ) : (
                <span className="pub-store pub-store-soon">App Store · în curând</span>
            )}
        </div>
    );
}

const STEPS = [
    {
        img: '/landing/trail.png',
        title: 'Alegi tura',
        text: 'Cauți după munte, oraș sau vârf. Pe pagina traseului vezi profilul de nivel, vremea de pe vârf pe ore, cât îți ia ție, după ritmul din turele tale, și ce să pui în rucsac.',
    },
    {
        img: '/landing/navigator.png',
        title: 'Pleci',
        text: 'Harta te urmărește din spate, ca în navigație, și merge și cu ecranul blocat. Dacă cineva a raportat un copac căzut sau gheață mai încolo, telefonul vibrează când te apropii.',
    },
    {
        img: '/landing/live.png',
        title: 'Cei de acasă știu unde ești',
        text: 'Le trimiți un link și te văd pe hartă, fără să instaleze nimic. Unde nu e semnal, telefonul păstrează traseul și îl trimite când prinde iar rețea.',
    },
];

const MORE = [
    ['Raportări de pe traseu', 'Zăpadă, gheață, câini de stână, urs, traseu închis. Confirmi dacă mai sunt acolo și primești notificare pentru traseele salvate.'],
    ['Apusul de pe vârf', 'La ce oră să pleci ca să prinzi apusul sus și dacă cerul are șanse să se coloreze.'],
    ['Hărți fără semnal', 'Descarci traseul acasă și îl ai pe munte, cu tot cu hartă.'],
    ['Harta pozelor', 'Fiecare poză apare exact unde ai făcut-o.'],
    ['Rute proprii', 'Îți desenezi tura pe hartă sau o salvezi pe cea înregistrată.'],
    ['Prieteni', 'Postezi turele, vezi ce fac ceilalți, vorbiți în mesaje.'],
];

const FAQ = [
    ['De unde sunt traseele?', 'Majoritatea vin din OpenStreetMap, unde voluntari cartografiază traseele marcate din toată țara. Le completăm cu altitudine, vreme și descrieri, iar raportările vin de la cei care le parcurg.'],
    ['Merge fără semnal?', 'Da. Înregistrarea merge oricum, iar harta o ai dacă descarci traseul înainte. Locația live și raportările se trimit când prinzi din nou rețea.'],
    ['Cât costă?', 'Traseele, înregistrarea și tot ce ține de siguranță sunt gratuite.'],
    ['E și pe iPhone?', SITE.appStoreUrl ? 'Da, în App Store.' : 'Pornim cu Android; varianta de iPhone urmează.'],
];

export default function Home() {
    return (
        <>
            <section className="pub-hero2">
                <div className="pub-hero2-text">
                    <h1>Trasee montane din România, cu harta în buzunar.</h1>
                    <p>
                        {SITE.name} te ajută să alegi tura, să știi ce te așteaptă sus și să ajungi înapoi acasă la timp.
                        Iar cei de acasă știu unde ești.
                    </p>
                    <Stores />
                </div>
                <Phone src="/landing/explore.png" alt="Ecranul cu harta traseelor" />
            </section>

            <section className="pub-section">
                <h2 className="pub-section-title">O tură, de la un capăt la altul</h2>
                <div className="pub-steps">
                    {STEPS.map((s, i) => (
                        <div key={s.title} className="pub-step">
                            <Phone src={s.img} alt={s.title} />
                            <p className="pub-step-num">{i + 1}</p>
                            <h3>{s.title}</h3>
                            <p>{s.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="pub-section">
                <h2 className="pub-section-title">Și în rest</h2>
                <dl className="pub-more">
                    {MORE.map(([t, d]) => (
                        <div key={t}>
                            <dt>{t}</dt>
                            <dd>{d}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="pub-section">
                <div className="pub-safety">
                    <p>
                        <strong>Aplicația nu ține locul prudenței.</strong> Verifică prognoza și starea traseului înainte
                        să pleci, ia-ți frontală și baterie externă și spune cuiva unde mergi. În caz de urgență sună la
                        112 sau la Salvamont, <a href="tel:0725826668">0725 826 668</a>.
                    </p>
                </div>
            </section>

            <section className="pub-section">
                <h2 className="pub-section-title">Întrebări</h2>
                <div className="pub-faq">
                    {FAQ.map(([q, a]) => (
                        <details key={q}>
                            <summary>{q}</summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </div>
            </section>

            <section className="pub-section pub-end">
                <h2 className="pub-section-title">Ne vedem pe munte.</h2>
                <Stores />
                <p className="pub-end-note">
                    Întrebări sau idei: <a href={`mailto:${SITE.email}`}>{SITE.email}</a> ·{' '}
                    <Link href="/confidentialitate">Confidențialitate</Link>
                </p>
            </section>
        </>
    );
}

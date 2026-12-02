import Link from 'next/link';
import { SITE } from './site';
import { Arrow, Phone, Photo } from './ui';
import Pricing from './Pricing';
import Waitlist from './Waitlist';
import Motion from './Motion';
import CountUp from './CountUp';
import { getZones } from './trasee/data';

export const metadata = { title: { absolute: 'Hike · trasee montane din România' } };

const L = '/landing'; // images in /public/landing (see CE-POZE-TREBUIE.txt)

function StoreButtons() {
    return (
        <div className="stores">
            {SITE.playUrl ? (
                <a className="btn-dark" href={SITE.playUrl}>Google Play <span className="btn-dot"><Arrow /></span></a>
            ) : (
                <a className="btn-dark" href="#descarca">Google Play · în curând <span className="btn-dot"><Arrow /></span></a>
            )}
            {SITE.appStoreUrl ? (
                <a className="btn-light" href={SITE.appStoreUrl}>App Store <span className="btn-dot btn-dot-dark"><Arrow /></span></a>
            ) : (
                <a className="btn-light" href="#cum-merge">Cum merge <span className="btn-dot btn-dot-dark"><Arrow /></span></a>
            )}
        </div>
    );
}

// used only if the zones can't be loaded
const RANGES = ['Bucegi', 'Făgăraș', 'Piatra Craiului', 'Retezat', 'Ceahlău', 'Rodna', 'Parâng', 'Apuseni', 'Ciucaș', 'Postăvarul', 'Căliman', 'Iezer-Păpușa', 'Godeanu', 'Cozia'];

// stagger helper: style={d(2)} -> this element starts 2 steps later
const d = (i) => ({ '--d': `${i * 90}ms` });

const FAQ = [
    // ['De unde sunt traseele?', 'Majoritatea din OpenStreetMap, unde voluntari cartografiază traseele marcate din toată țara. Noi le adăugăm altitudinea, vremea și descrierile, iar raportările vin de la cei care le parcurg.'],
    ['Merge fără semnal?', 'Da. Înregistrarea merge oricum, iar harta o ai dacă descarci traseul înainte. Locația live și raportările se trimit când prinzi din nou rețea.'],
    ['Cine îmi vede locația?', 'Doar cei cărora le trimiți tu linkul, și doar cât timp ești pe traseu. Când termini tura, partajarea se oprește, iar după 24 de ore linkul nu mai merge.'],
    ['E și pe iPhone?', SITE.appStoreUrl ? 'Da, în App Store.' : 'Pornim cu Android; varianta de iPhone urmează.'],
    ['Cum îmi șterg contul?', 'Din aplicație, în Setări, sau scriindu-ne. Detalii pe pagina despre ștergerea contului.'],
];

export default async function Home() {
    const zones = await getZones(); // cached, sorted by number of trails
    const totalTrails = zones.reduce((s, z) => s + z.n, 0);
    const marquee = zones.length ? zones.slice(0, 14) : RANGES.map((r) => ({ region: r }));

    return (
        <>
            {/* ---------- hero ---------- */}
            <Motion />

            <section className="hero">
                <div className="hero-glow" aria-hidden="true" />

                <div className="hero-stage">
                    <Photo src={`${L}/reports.jpg`} className="hero-card hero-card-left">
                        <div className="chip chip-top">
                            <span className="chip-dot" style={{ background: '#4F8FD1' }} />
                            Gheață raportată · acum 2 ore
                        </div>
                    </Photo>

                    <Phone src={`${L}/explore.png`} className="hero-phone" />

                    <Photo src={`${L}/sunset.jpg`} className="hero-card hero-card-right">
                        <div className="chip chip-top chip-right">Apus pe vârf · 16:55</div>
                    </Photo>

                    <div className="float float-left">
                        <span className="float-icon">▲</span>
                        <div>
                            <p className="float-title">Hike</p>
                            <p className="float-text">Copac căzut în 120 m, raportat ieri.</p>
                        </div>
                    </div>

                    <div className="float float-right">
                        <p className="float-label">Ca să prinzi apusul</p>
                        <p className="float-big">pleacă la 13:40</p>
                    </div>
                </div>

                <h1 className="hero-title">
                    <span className="line"><span style={d(3)}>Fiecare tură,</span></span>
                    <span className="line">
                        <span style={d(4)}>
                            <span className="hero-pill" style={{ backgroundImage: `url(${L}/pill.jpg), linear-gradient(120deg, #a1c87d, #d8f27f)` }} aria-hidden="true" />
                            mai sigură.
                        </span>
                    </span>
                </h1>
                <p className="hero-sub">
                    Trasee montane din România, vremea de pe vârf și ce au văzut alții pe drum. Iar cei de acasă știu unde
                    ești.
                </p>
                <StoreButtons />
                {totalTrails > 0 && (
                    <p className="hero-browse">
                        sau <Link href="/trasee">răsfoiește cele {totalTrails.toLocaleString('ro-RO')} de trasee</Link> pe site →
                    </p>
                )}
            </section>

            {/* ---------- ranges marquee ---------- */}
            <div className="marquee" aria-label="Munți din aplicație">
                <div className="marquee-track">
                    {[0, 1].map((copy) => marquee.map((z) => (
                        // the second copy only fills the loop: hidden from screen readers and the keyboard
                        <span key={`${copy}-${z.region}`} aria-hidden={copy === 1 || undefined}>
                            {z.slug ? (
                                <Link href={`/zone/${z.slug}`} tabIndex={copy ? -1 : undefined}>{z.region}</Link>
                            ) : z.region}
                            <i aria-hidden="true">▲</i>
                        </span>
                    )))}
                </div>
            </div>

            {/* ---------- features (bento) ---------- */}
            <section className="sec" id="functii">
                <div className="sec-head" data-reveal>
                    <h2 className="display">Funcții<span className="count">07</span></h2>
                    <p className="sec-lead">Tot ce îți trebuie pentru o tură: înainte să pleci, pe drum și când te întorci.</p>
                </div>

                <div className="bento">
                    <div className="tile tile-lime tile-wide" data-reveal style={d(0)}>
                        <div className="tile-copy">
                            <h3>Vremea de sus, nu din oraș</h3>
                            <p>Temperatura, vântul și ploaia pe ore la altitudinea vârfului, plus la ce oră e bine să pleci.</p>
                        </div>
                        <div className="wx" aria-hidden="true">
                            <p className="wx-place">Vârful Omu · 2505 m</p>
                            <div className="wx-hours">
                                {[['09', '2°', 0], ['11', '4°', 0], ['13', '5°', 10], ['15', '3°', 40], ['17', '0°', 70]].map(([h, t, r]) => (
                                    <div key={h} className="wx-h">
                                        <span className="wx-t">{t}</span>
                                        <span className="wx-bar"><span style={{ '--h': `${Math.max(6, r)}%` }} /></span>
                                        <span className="wx-time">{h}:00</span>
                                    </div>
                                ))}
                            </div>
                            <p className="wx-tip">Pleacă până la 10:00, după 15:00 crește șansa de ploaie.</p>
                        </div>
                    </div>

                    <Photo src={`${L}/forest.jpg`} className="tile tile-photo" reveal delay={1}>
                        <div className="tile-overlay">
                            <h3>Raportări ca pe Waze</h3>
                            <p>Zăpadă, gheață, copac căzut, câini de stână, urs. Vezi ce e pe traseu înainte să pleci.</p>
                        </div>
                    </Photo>

                    <div className="tile tile-dark tile-stat" data-reveal style={d(2)}>
                        <span className="tile-spark">✦</span>
                        <p className="stat"><CountUp to={150} /> m</p>
                        <p>distanța la care telefonul vibrează când te apropii de ceva raportat.</p>
                    </div>

                    <div className="tile tile-soft" data-reveal style={d(0)}>
                        <h3>Ce să iei</h3>
                        <p>Lista se face din traseu, vreme și raportări.</p>
                        <div className="kit" aria-hidden="true">
                            {[['Frontală', 'termini după apus', true], ['Colțari', 'gheață raportată azi', true], ['Apă · 2,5 l', '', false]].map(([n, w, hot], i) => (
                                <div key={n} className="kit-row" style={{ '--d': `${250 + i * 120}ms` }}>
                                    <span className={`kit-check ${hot ? '' : 'kit-done'}`} />
                                    <span>
                                        {n}
                                        {w && <em>{w}</em>}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Photo src={`${L}/summit.jpg`} className="tile tile-photo" reveal delay={1}>
                        <div className="tile-overlay">
                            <h3>Locație live</h3>
                            <p>Cei de acasă te văd pe hartă dintr-un link, fără să instaleze nimic.</p>
                        </div>
                    </Photo>

                    <div className="tile tile-glow tile-wide" data-reveal style={d(2)}>
                        <div className="tile-copy">
                            <h3>Timpul tău, nu al indicatorului</h3>
                            <p>Din turele tale aplicația învață cât de repede urci și cobori, și îți estimează orele pe trasee noi.</p>
                        </div>
                        <div className="pace" aria-hidden="true">
                            <p className="pace-label">Bușteni – Vârful Omu</p>
                            <p className="pace-big">4 h 10 <span>pentru tine</span></p>
                            <div className="pace-bars">
                                {[38, 52, 47, 63, 58, 71, 84].map((h, i) => (
                                    <span key={i} style={{ '--h': `${h}%`, '--d': `${300 + i * 70}ms` }} className={i === 6 ? 'on' : ''} />
                                ))}
                            </div>
                            <p className="pace-note">indicatorul spune 5 h</p>
                        </div>
                    </div>
                </div>

                <ul className="mini" data-reveal>
                    <li><strong>Hărți fără semnal.</strong> Descarci traseul acasă și îl ai pe munte.</li>
                    <li><strong>Harta pozelor.</strong> Fiecare poză apare unde ai făcut-o.</li>
                    <li><strong>Prieteni.</strong> Postezi turele, vorbiți în mesaje.</li>
                </ul>
            </section>

            {/* ---------- how it works ---------- */}
            <section className="sec how" id="cum-merge">
                <div className="how-side" data-reveal>
                    <h2 className="display">Cum<br />merge</h2>
                    <p className="sec-lead">Trei pași, de acasă până înapoi acasă.</p>
                    <a href="#descarca" className="btn-dark btn-sm">Descarcă <span className="btn-dot"><Arrow /></span></a>
                </div>

                <div className="how-steps">
                    <div className="step step-soft" data-reveal>
                        <span className="step-num">01</span>
                        <div className="step-copy">
                            <h3>Alegi tura</h3>
                            <p>Cauți după munte, oraș sau vârf, ori scrii direct „ușor, sub 10 km”.</p>
                            <div className="tags">
                                <span>lângă Brașov</span><span>cabana</span><span>sub 10 km</span>
                            </div>
                        </div>
                        <Phone src={`${L}/trail.png`} className="step-phone" />
                    </div>

                    <div className="step step-lime" data-reveal>
                        <span className="step-num">02</span>
                        <div className="step-copy">
                            <h3>Pleci</h3>
                            <p>Harta te urmărește din spate, ca în navigație, și merge și cu ecranul blocat.</p>
                        </div>
                        <Phone src={`${L}/navigator.png`} className="step-phone" />
                    </div>

                    <div className="step step-dark" data-reveal>
                        <span className="step-num step-num-lime">03</span>
                        <div className="step-copy">
                            <h3>Ajungi acasă</h3>
                            <p>Tura se salvează cu poze și statistici, iar cei de acasă au știut tot drumul unde ești.</p>
                        </div>
                        <Phone src={`${L}/live.png`} className="step-phone" />
                    </div>
                </div>
            </section>

            {/* ---------- pricing ---------- */}
            <section className="sec" id="preturi">
                <div className="sec-head" data-reveal>
                    <h2 className="display">Prețuri</h2>
                    <p className="sec-lead">Siguranța e gratuită. Plătești doar dacă vrei mai mult.</p>
                </div>
                <Pricing />
            </section>

            {/* ---------- faq ---------- */}
            <section className="sec faq-sec" id="intrebari">
                <h2 className="display" data-reveal>Întrebări</h2>
                <div className="faq" data-reveal>
                    {FAQ.map(([q, a]) => (
                        <details key={q}>
                            <summary>{q}</summary>
                            <p>{a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* ---------- cta ---------- */}
            <section className="sec" id="descarca">
                <div className="cta" data-reveal>
                    <div className="cta-copy">
                        <h2 className="display display-sm">Fii pe munte<br />printre primii.</h2>
                        <p>Lasă-ne adresa și îți scriem când apare aplicația. Doar atât, fără newslettere.</p>
                        <Waitlist />
                        <p className="cta-safety">
                            Pe munte, în caz de urgență: 112 sau Salvamont, <a href="tel:0725826668">0725 826 668</a>.{' '}
                            <Link href="/siguranta">Ce spui când suni</Link>
                        </p>
                    </div>
                    <Phone src={`${L}/explore.png`} className="cta-phone" />
                </div>
            </section>
        </>
    );
}
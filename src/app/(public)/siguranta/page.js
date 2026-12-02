import '../trasee/trasee.css';
import Link from 'next/link';
import { SITE_URL } from '../trasee/data';

export const metadata = {
    title: 'Siguranță pe munte: ce faci înainte, pe traseu și în caz de urgență',
    description: 'Numerele de urgență (112 și 0SALVAMONT), ce spui când suni, ce faci înainte să pleci și cum te porți dacă vremea se strică sau întâlnești un urs.',
    alternates: { canonical: `${SITE_URL}/siguranta` },
};

export default function Siguranta() {
    return (
        <main className="trail-page guide">
            <header className="trail-head">
                <h1>Siguranță pe munte</h1>
                <p className="trail-route">Puține lucruri, dar care contează. Citește-le o dată acasă, nu pe creastă.</p>
            </header>

            <section className="sos" aria-labelledby="sos-title">
                <h2 id="sos-title">Dacă ai nevoie de ajutor</h2>
                <div className="sos-numbers">
                    <a href="tel:112"><strong>112</strong><span>Numărul unic de urgență</span></a>
                    <a href="tel:0725826668"><strong>0SALVAMONT</strong><span>0725 826 668, Dispeceratul Național Salvamont</span></a>
                </div>
                <p>Când suni, spune pe rând:</p>
                <ol>
                    <li><strong>Unde ești:</strong> masivul, traseul, culoarea și forma marcajului, ultimul reper pe lângă care ai trecut (cabană, vârf, izvor). Dacă ai aplicația deschisă, citește coordonatele de pe ecran.</li>
                    <li><strong>Ce s-a întâmplat</strong> și câte persoane sunteți.</li>
                    <li><strong>Starea celui rănit:</strong> e conștient, respiră, poate merge?</li>
                    <li><strong>Vremea</strong> acolo unde ești: ceață, vânt, ninsoare.</li>
                </ol>
                <p>După apel, păstrează telefonul deschis și bateria pentru salvatori. Nu te muta din loc dacă nu ți se cere.</p>
            </section>

            <section className="trail-text">
                <h2>Înainte să pleci</h2>
                <ul className="guide-list">
                    <li><strong>Spune cuiva unde mergi</strong> și la ce oră te întorci. Mai simplu: trimite-i linkul de locație live din aplicație, ca să te vadă pe hartă.</li>
                    <li><strong>Verifică vremea pentru vârf, nu pentru oraș.</strong> Pe creastă e mai rece cu câteva grade la fiecare sută de metri și vântul bate mult mai tare.</li>
                    <li><strong>Pleacă devreme.</strong> Calculează ora la care trebuie să fii înapoi și scade o oră pentru siguranță. În aplicație, pagina traseului îți spune la ce oră apune soarele.</li>
                    <li><strong>Descarcă harta offline.</strong> Pe multe văi nu ai semnal.</li>
                    <li><strong>Încarcă telefonul și ia o baterie externă.</strong> GPS-ul pornit consumă mult.</li>
                    <li><strong>Alege traseul după cel mai slab din grup</strong>, nu după cel mai antrenat.</li>
                </ul>
            </section>

            <section className="trail-text">
                <h2>Pe traseu</h2>
                <ul className="guide-list">
                    <li><strong>Rămâi pe marcaj.</strong> Scurtăturile pe văi și prin jnepeni sunt cauza multor rătăciri. Dacă n-ai mai văzut un semn de câteva minute, întoarce-te la ultimul.</li>
                    <li><strong>Întoarce-te la timp.</strong> Dacă vine ceața, se strică vremea sau ai depășit ora pe care ți-ai fixat-o, vârful rămâne acolo și data viitoare.</li>
                    <li><strong>Pe furtună, coboară de pe creastă</strong> și stai departe de stânci izolate, cabluri și lanțuri metalice.</li>
                    <li><strong>Mănâncă și bea puțin și des</strong>, chiar dacă nu ți-e foame.</li>
                </ul>
            </section>

            <section className="trail-text">
                <h2>Dacă întâlnești un urs</h2>
                <ul className="guide-list">
                    <li>Fă zgomot pe potecă, mai ales în pădure și pe lângă pâraie: vorbește, fluieră. Ursul care te aude de departe pleacă.</li>
                    <li>Nu fugi și nu te apropia pentru o poză. Retrage-te încet, cu fața spre el, pe unde ai venit.</li>
                    <li>Nu lăsa mâncare și gunoaie pe traseu sau lângă cort.</li>
                    <li>Dacă vezi pui, pleacă imediat: ursoaica e prin apropiere.</li>
                </ul>
            </section>

            <section className="trail-text">
                <h2>Iarna e alt munte</h2>
                <p>
                    Multe trasee ușoare vara devin periculoase iarna: zăpada acoperă marcajele, pantele pot face avalanșe,
                    iar potecile de pe creste îngheață. Pentru trasee de altitudine ai nevoie de colțari, piolet și de cineva
                    care știe să le folosească. Înainte să pleci, verifică buletinul nivologic (riscul de avalanșă) publicat
                    de Administrația Națională de Meteorologie și sună la Salvamontul din zonă dacă nu ești sigur.
                </p>
            </section>

            <aside className="trail-app">
                <div>
                    <strong>Mai departe</strong>
                    <p>Vezi cum se citesc <Link href="/ghiduri/cum-citesti-marcajele-turistice">marcajele turistice</Link> și ce să ai în rucsac pentru o tură de o zi.</p>
                </div>
            </aside>

            <p className="trail-source">
                Informații generale, nu înlocuiesc pregătirea și instructajul de specialitate. În caz de urgență, urmează indicațiile dispecerului.
            </p>
        </main>
    );
}

import Link from 'next/link';
import Marking from '../trasee/Marking';
import { getEasyTrails, trailSlug, zoneSlug } from '../trasee/data';

// Each guide: plain data + a server component for the body.
// Keep them few and useful; every one links into trails/zones.

function Marcaje() {
    const signs = [
        ['stripe', 'Bandă', 'Traseele principale (magistrale), de obicei pe creastă. Dacă ești pe bandă roșie în Făgăraș, ești pe creasta mare.'],
        ['cross', 'Cruce', 'Trasee de legătură: te duc de la un traseu la altul sau spre traseul principal.'],
        ['triangle', 'Triunghi', 'Trasee secundare, de obicei urcări sau coborâri pe văi și pe culmi laterale.'],
        ['dot', 'Punct', 'Tot trasee secundare (punctul e pus într-un cerc alb). Punctul cu cerc dublu, alb și roșu, înseamnă traseu dus-întors.'],
    ];
    return (
        <>
            <p>
                Semnele vopsite pe copaci și pe stânci nu sunt alese la întâmplare. Forma și culoarea lor sunt stabilite prin
                Hotărârea de Guvern 77/2003, iar dacă știi să le citești, îți dai seama dintr-o privire ce fel de traseu ai în față.
            </p>

            <h2>Patru forme</h2>
            <dl className="guide-signs">
                {signs.map(([shape, name, text]) => (
                    <div key={shape}>
                        <dt><Marking color="red" shape={shape} size={40} /><span>{name}</span></dt>
                        <dd>{text}</dd>
                    </div>
                ))}
            </dl>

            <h2>Trei culori</h2>
            <p>
                <strong>Roșu, albastru și galben</strong>, mereu pe fond alb. Culoarea nu înseamnă dificultate: un traseu cu bandă
                galbenă nu e mai ușor decât unul cu bandă roșie. Culorile deosebesc traseele între ele acolo unde se întâlnesc,
                ca să nu le încurci la răscruce.
            </p>

            <h2>Cum le citești pe teren</h2>
            <ul className="guide-list">
                <li><strong>Semnele sunt la 1,5 – 2 m înălțime</strong>, pe copaci, stânci sau pe stâlpi vopsiți alb-negru în poieni mari.</li>
                <li><strong>De la un semn ar trebui să-l vezi pe următorul.</strong> Dacă n-ai mai văzut niciunul de câteva minute, întoarce-te la ultimul.</li>
                <li><strong>Unde se suprapun mai multe trasee</strong>, semnele sunt puse unul sub altul, nu alternativ. Urmărește-l doar pe al tău.</li>
                <li><strong>Săgețile în două culori</strong> (alb și culoarea marcajului) arată o schimbare bruscă de direcție.</li>
                <li><strong>La răscruci</strong> găsești de obicei tăblițe cu marcajul, direcția și timpul până la următorul punct.</li>
            </ul>

            <h2>Prescurtări pe care le vei întâlni</h2>
            <p>
                În ghiduri și pe forumuri traseele se scriu cu inițiale: <strong>BR</strong> bandă roșie, <strong>BA</strong> bandă
                albastră, <strong>CG</strong> cruce galbenă, <strong>TA</strong> triunghi albastru, <strong>PR</strong> punct roșu și așa mai departe.
            </p>

            <p>
                Pe fiecare <Link href="/trasee">pagină de traseu</Link> vezi marcajul desenat exact cum arată pe copac,
                ca să-l recunoști când ajungi la începutul potecii.
            </p>
        </>
    );
}

function Rucsac() {
    return (
        <>
            <p>
                Pentru o tură de o zi pe un traseu marcat nu ai nevoie de echipament de expediție. Ai nevoie de câteva lucruri
                care te scot din încurcătură când ceva nu merge cum ai plănuit: vremea, ora sau glezna.
            </p>

            <h2>Mereu, indiferent de traseu</h2>
            <ul className="guide-checks">
                <li><strong>Apă:</strong> cam un litru la trei ore de mers, mai mult vara. Nu te baza pe izvoare dacă nu știi sigur că au apă.</li>
                <li><strong>Mâncare</strong> ușor de mâncat din mers: nuci, fructe uscate, un sandviș.</li>
                <li><strong>Un strat cald</strong> (polar sau geacă subțire de puf), chiar și în august. Pe creastă poate fi cu 10 grade mai frig decât la poale.</li>
                <li><strong>Geacă de ploaie</strong> care chiar ține apa.</li>
                <li><strong>Telefon încărcat, baterie externă</strong> și harta traseului descărcată offline.</li>
                <li><strong>Frontală</strong>, pentru că turele se lungesc mai des decât crezi.</li>
                <li><strong>Trusă mică de prim ajutor:</strong> plasturi pentru bășici, bandaj elastic, calmante.</li>
                <li><strong>Încălțăminte cu talpă bună</strong>, deja purtată. Încălțările noi fac bășici.</li>
            </ul>

            <h2>Depinde de zi</h2>
            <ul className="guide-checks">
                <li><strong>Soare puternic:</strong> șapcă, ochelari, cremă. Pe creastă nu e umbră.</li>
                <li><strong>Pantă lungă la coborâre:</strong> bețe de trekking, care îți cruță genunchii.</li>
                <li><strong>Primăvara și toamna târziu:</strong> mănuși, căciulă, un rând de șosete de schimb.</li>
                <li><strong>Iarna, pe trasee de altitudine:</strong> colțari, piolet și cunoștințele să le folosești. Altfel, alege un traseu de pădure.</li>
            </ul>

            <h2>Ce lași acasă</h2>
            <p>
                Al doilea rând de haine „pentru orice eventualitate”, cana de ceramică, cartea. Fiecare kilogram în plus se simte la urcare.
                Un rucsac de 20–30 de litri ajunge pentru o zi.
            </p>

            <p>
                În aplicație, lista de echipament se ajustează singură după traseu, vremea din ziua aceea și raportările recente
                de pe potecă (gheață, noroi, urși). Vezi și <Link href="/siguranta">ce faci în caz de urgență</Link>.
            </p>
        </>
    );
}

async function Incepatori() {
    const trails = await getEasyTrails(15);
    return (
        <>
            <p>
                Primul traseu ar trebui să fie scurt, cu urcare puțină și cu poteca bine marcată. Ideea e să te întorci cu chef
                de următorul, nu să afli cât de mult te dor picioarele.
            </p>

            <h2>Cum alegi</h2>
            <ul className="guide-list">
                <li><strong>Sub 10 km și sub 500 m urcare</strong> pentru prima tură. Urcarea obosește mai mult decât distanța.</li>
                <li><strong>Calculează timpul cu rezervă:</strong> cam 4 km pe oră pe plat, iar la fiecare 300 m de urcare mai adaugă o oră.</li>
                <li><strong>Alege trasee cu cabană sau sat la capăt</strong>, ca să ai unde să te oprești.</li>
                <li><strong>Mergi cu cineva</strong> care a mai fost pe munte, măcar primele dăți.</li>
            </ul>

            {trails.length > 0 && (
                <>
                    <h2>Trasee ușoare, câte unul din fiecare zonă</h2>
                    <p className="guide-note">Alese automat după distanță și urcare, din traseele marcate pe care le avem.</p>
                    <ul className="guide-trails">
                        {trails.map((t) => (
                            <li key={t.id}>
                                <span className="zone-name">
                                    <Marking color={t.markingColor} shape={t.markingShape} size={20} />
                                    <Link href={`/trasee/${trailSlug(t)}`}>{t.name}</Link>
                                </span>
                                <span>
                                    {t.region && <Link href={`/zone/${zoneSlug(t.region)}`} className="guide-zone">{t.region}</Link>}
                                    {' '}{t.km?.toLocaleString('ro-RO', { maximumFractionDigits: 1 })} km
                                    {t.gain ? ` · ↑${Math.round(t.gain)} m` : ''}
                                </span>
                            </li>
                        ))}
                    </ul>
                </>
            )}

            <p>
                Înainte să pleci, citește <Link href="/ghiduri/ce-iei-in-rucsac-pentru-o-tura-de-o-zi">ce să ai în rucsac</Link> și
                cum <Link href="/ghiduri/cum-citesti-marcajele-turistice">se citesc marcajele</Link>.
            </p>
        </>
    );
}

export const ARTICLES = [
    {
        slug: 'cum-citesti-marcajele-turistice',
        title: 'Cum citești marcajele turistice de pe munte',
        description: 'Bandă, cruce, triunghi și punct: ce înseamnă fiecare semn de pe traseele montane din România și cum le urmărești pe teren.',
        updated: '2026-12-02',
        Body: Marcaje,
    },
    {
        slug: 'ce-iei-in-rucsac-pentru-o-tura-de-o-zi',
        title: 'Ce iei în rucsac pentru o tură de o zi',
        description: 'Lista scurtă cu ce ai nevoie pe un traseu marcat de o zi, ce depinde de vreme și ce poți lăsa acasă.',
        updated: '2026-12-02',
        Body: Rucsac,
    },
    {
        slug: 'trasee-usoare-pentru-incepatori',
        title: 'Trasee montane ușoare pentru început',
        description: 'Cum îți alegi primul traseu pe munte și o listă de trasee scurte, cu urcare puțină, din zonele României.',
        updated: '2026-12-02',
        Body: Incepatori,
    },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug) || null;

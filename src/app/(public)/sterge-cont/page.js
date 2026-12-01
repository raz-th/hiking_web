import { SITE } from '../site';

export const metadata = { title: 'Ștergerea contului' };

export default function StergeCont() {
    const subject = encodeURIComponent(`Ștergere cont ${SITE.name}`);
    const body = encodeURIComponent(
        `Bună,\n\nVă rog să îmi ștergeți contul ${SITE.name} și toate datele asociate.\n\nEmailul contului: \nNumele de utilizator: \n\nMulțumesc.`
    );

    return (
        <article className="pub-page">
            <h1>Ștergerea contului {SITE.name}</h1>
            <p className="pub-updated">Ultima actualizare: {SITE.updated}</p>

            <h2>Din aplicație (cel mai rapid)</h2>
            <ul>
                <li>Deschide aplicația și intră pe <strong>Profil</strong>.</li>
                <li>Apasă pe <strong>Setări</strong>, apoi pe <strong>Șterge contul</strong>.</li>
                <li>Confirmă. Contul se șterge pe loc și ești deconectat.</li>
            </ul>

            <h2>Fără aplicație</h2>
            <p>
                Dacă nu mai ai aplicația sau nu te poți conecta, trimite-ne un email de la adresa cu care ți-ai făcut
                contul:{' '}
                <a href={`mailto:${SITE.email}?subject=${subject}&body=${body}`}>{SITE.email}</a>. Îți confirmăm ștergerea
                în cel mult 30 de zile.
            </p>

            <h2>Ce se șterge</h2>
            <ul>
                <li>contul: emailul, numele de utilizator și poza de profil;</li>
                <li>activitățile înregistrate, cu traseele GPS, pozele și locurile pozelor;</li>
                <li>postările, comentariile, aprecierile și mesajele tale;</li>
                <li>lista de prieteni, traseele salvate, rutele create și setările;</li>
                <li>raportările de pe trasee, voturile și sesiunile de locație live;</li>
                <li>tokenul pentru notificări, așa că nu mai primești nimic de la noi.</li>
            </ul>

            <h2>Ce rămâne</h2>
            <p>
                Mesajele trimise în conversații de grup pot rămâne vizibile pentru ceilalți participanți, fără numele tău.
                Datele din copiile de siguranță se șterg automat în cel mult 30 de zile. Nu păstrăm nimic altceva.
            </p>
        </article>
    );
}

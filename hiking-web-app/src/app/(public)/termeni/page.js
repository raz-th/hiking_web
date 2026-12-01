import Link from 'next/link';
import { SITE } from '../site';

export const metadata = { title: 'Termeni și condiții' };

export default function Termeni() {
    return (
        <article className="pub-page">
            <h1>Termeni și condiții</h1>
            <p className="pub-updated">Ultima actualizare: {SITE.updated}</p>

            <p>
                Folosind aplicația {SITE.name} ești de acord cu termenii de mai jos. Sunt scriși cât de simplu am putut;
                dacă ceva nu e clar, scrie-ne la <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>

            <h2>1. Muntele e responsabilitatea ta</h2>
            <p className="pub-note">
                Informațiile din aplicație (trasee, timpi, vreme, raportări, listele de echipament) te ajută să te
                pregătești, dar nu țin locul judecății tale, al hărții pe hârtie și al informațiilor oficiale. Traseele se
                schimbă, prognozele greșesc, iar raportările vin de la alți utilizatori și pot fi vechi sau greșite.
            </p>
            <ul>
                <li>Verifică vremea și starea traseului din surse oficiale înainte să pleci (ANM, Salvamont, administrația parcului).</li>
                <li>Nu te baza doar pe telefon: bateria se descarcă, iar semnalul lipsește des pe munte.</li>
                <li>
                    În caz de urgență sună la <strong>112</strong> sau la Salvamont, <strong>0725 826 668</strong>.
                    Locația live din aplicație nu înlocuiește un apel de urgență.
                </li>
            </ul>

            <h2>2. Contul</h2>
            <p>
                Trebuie să ai cel puțin 16 ani. Răspunzi de ce se întâmplă în contul tău, așa că păstrează-ți parola doar
                pentru tine. Îți poți șterge contul oricând, vezi <Link href="/sterge-cont">aici</Link> cum.
            </p>

            <h2>3. Ce publici</h2>
            <p>
                Postările, pozele, comentariile și raportările rămân ale tale. Publicându-le în aplicație, ne dai dreptul
                să le afișăm celorlalți utilizatori, atât cât e nevoie ca aplicația să funcționeze. Dreptul acesta se
                încheie când ștergi conținutul sau contul.
            </p>
            <p>Nu ai voie să publici:</p>
            <ul>
                <li>conținut ilegal, violent, sexual sau care incită la ură;</li>
                <li>hărțuire, amenințări sau date personale ale altor persoane fără acordul lor;</li>
                <li>raportări false sau făcute ca să inducă oamenii în eroare;</li>
                <li>spam, reclame sau conținut care nu îți aparține.</li>
            </ul>
            <p>
                Putem șterge conținutul care încalcă aceste reguli și putem suspenda conturile care le încalcă în mod
                repetat. Poți raporta orice postare sau utilizator direct din aplicație.
            </p>

            <h2>4. Datele despre trasee</h2>
            <p>
                Traseele provin în mare parte din OpenStreetMap (© OpenStreetMap contributors), disponibile sub licența
                Open Database License. Hărțile sunt furnizate de Mapbox, iar prognoza de Open-Meteo. Descrierile scurte ale
                traseelor sunt generate automat și pot conține greșeli; ne poți semnala orice inexactitate.
            </p>

            <h2>5. Răspunderea</h2>
            <p>
                Aplicația e oferită așa cum este. Facem tot ce putem ca informațiile să fie corecte și aplicația să
                funcționeze, dar nu putem garanta că nu vor exista erori sau întreruperi. În limitele permise de lege, nu
                răspundem pentru accidente, pagube sau pierderi rezultate din folosirea informațiilor din aplicație.
                Drepturile pe care ți le dă legea ca utilizator nu sunt afectate de această prevedere.
            </p>

            <h2>6. Modificări</h2>
            <p>
                Dacă schimbăm termenii, te anunțăm în aplicație. Dacă nu ești de acord cu noua variantă, îți poți șterge
                contul; dacă folosești în continuare aplicația, înseamnă că o accepți.
            </p>

            <h2>7. Legea aplicabilă</h2>
            <p>
                Acești termeni sunt guvernați de legea română. Încercăm să rezolvăm orice neînțelegere direct, prin email;
                dacă nu reușim, competente sunt instanțele din România.
            </p>
        </article>
    );
}

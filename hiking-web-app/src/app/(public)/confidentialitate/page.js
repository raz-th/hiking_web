import Link from 'next/link';
import { SITE } from '../site';

export const metadata = { title: 'Politica de confidențialitate' };

export default function Confidentialitate() {
    return (
        <article className="pub-page">
            <h1>Politica de confidențialitate</h1>
            <p className="pub-updated">Ultima actualizare: {SITE.updated}</p>

            <p>
                Aici explicăm ce date colectează aplicația {SITE.name}, de ce, cu cine le împărțim și ce drepturi ai.
                Pe scurt: folosim datele doar ca aplicația să funcționeze, nu le vindem și nu facem reclame pe baza lor.
            </p>

            <h2>1. Cine răspunde de date</h2>
            <p>
                Operatorul datelor este <strong>{SITE.operator}</strong>, {SITE.address}. Pentru orice întrebare despre
                datele tale ne scrii la <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            </p>

            <h2>2. Ce date colectăm</h2>
            <table className="pub-table">
                <thead>
                    <tr><th>Ce</th><th>Când și de ce</th></tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Contul</td>
                        <td>Adresa de email, numele de utilizator și, dacă o adaugi, poza de profil. Ca să te poți autentifica și ca prietenii să te găsească.</td>
                    </tr>
                    <tr>
                        <td>Locația</td>
                        <td>Doar cu permisiunea ta: când te uiți pe hartă, cauți trasee în apropiere sau înregistrezi o tură. În fundal (cu ecranul blocat) o folosim numai cât timp înregistrezi, iar telefonul afișează o notificare tot timpul acesta.</td>
                    </tr>
                    <tr>
                        <td>Activitățile</td>
                        <td>Traseul GPS al turelor pe care alegi să le salvezi, cu timpii, distanța, urcarea, titlul și pozele. Din ele calculăm ritmul tău, pentru estimările de timp.</td>
                    </tr>
                    <tr>
                        <td>Pozele</td>
                        <td>Pozele pe care le adaugi la ture, postări sau mesaje. Pentru harta foto păstrăm locul unde a fost făcută fiecare poză, citit din fișier sau din GPS-ul telefonului în momentul fotografierii.</td>
                    </tr>
                    <tr>
                        <td>Locația live</td>
                        <td>Doar dacă pornești tu partajarea: poziția ta în timpul turei, vizibilă pentru oricine are linkul. Partajarea se oprește când termini tura, iar linkul nu mai poate fi deschis după 24 de ore.</td>
                    </tr>
                    <tr>
                        <td>Raportările de pe traseu</td>
                        <td>Ce raportezi (de exemplu „copac căzut”), locul, ora și nota opțională. Sunt vizibile pentru toți utilizatorii, fără numele tău, și dispar singure după un timp. Păstrăm și voturile tale („încă e acolo” / „nu mai e”).</td>
                    </tr>
                    <tr>
                        <td>Conținutul social</td>
                        <td>Postările, comentariile, aprecierile, mesajele, lista de prieteni și traseele salvate. Mesajele le văd doar participanții la conversație.</td>
                    </tr>
                    <tr>
                        <td>Notificările</td>
                        <td>Un identificator al telefonului (token), ca să-ți putem trimite notificări despre mesaje, prieteni și raportări pe traseele salvate. Le poți opri din setări.</td>
                    </tr>
                    <tr>
                        <td>Siguranța comunității</td>
                        <td>Raportările de conținut și utilizatorii pe care i-ai blocat.</td>
                    </tr>
                </tbody>
            </table>
            <p>Nu colectăm date despre sănătate, nu urmărim ce faci în alte aplicații și nu folosim cookie-uri de publicitate.</p>

            <h2>3. Pe ce temei le folosim</h2>
            <ul>
                <li><strong>Contractul cu tine</strong> (art. 6 alin. 1 lit. b GDPR): contul, activitățile, conținutul pe care îl publici și funcțiile pe care le folosești.</li>
                <li><strong>Consimțământul tău</strong> (art. 6 alin. 1 lit. a): locația, accesul la poze și cameră, notificările și locația live. Îl poți retrage oricând din setările telefonului sau ale aplicației.</li>
                <li><strong>Interesul legitim</strong> (art. 6 alin. 1 lit. f): siguranța utilizatorilor, moderarea conținutului și prevenirea abuzurilor.</li>
            </ul>

            <h2>4. Cu cine le împărțim</h2>
            <p>Doar cu furnizorii fără de care aplicația nu poate funcționa, fiecare pentru un scop precis:</p>
            <ul>
                <li><strong>Supabase</strong>: găzduiește baza de date, autentificarea și fișierele (pozele).</li>
                <li><strong>Mapbox</strong>: afișează hărțile. Primește adresa IP și zona de hartă pe care o vezi, nu și contul tău.</li>
                <li><strong>Open-Meteo</strong>: prognoza meteo. Primește doar coordonatele traseului, nu și cine ești.</li>
                <li><strong>Expo și Google Firebase Cloud Messaging</strong>: livrează notificările pe telefon.</li>
            </ul>
            <p>
                Unii dintre acești furnizori prelucrează date și în afara Uniunii Europene, de exemplu în SUA. În aceste
                cazuri transferul se face pe baza clauzelor contractuale standard aprobate de Comisia Europeană sau a
                cadrului de protecție a datelor UE–SUA.
            </p>
            <p>
                În afara lor, datele tale le văd doar ceilalți utilizatori, și numai ce alegi tu să publici (postări,
                comentarii, raportări), plus persoanele cărora le trimiți linkul de locație live. Nu vindem și nu
                închiriem date nimănui.
            </p>

            <h2>5. Cât timp le păstrăm</h2>
            <ul>
                <li>Contul, activitățile și conținutul tău: cât timp ai cont. Pe cele pe care le ștergi tu dispar imediat.</li>
                <li>Locația live: linkul nu mai poate fi deschis după 24 de ore, iar punctele le ștergem după 7 zile.</li>
                <li>Raportările de pe traseu: dispar de pe hartă după un timp, între o zi și două luni, în funcție de tip, și le ștergem definitiv după încă 30 de zile.</li>
                <li>
                    După ce îți ștergi contul, datele se șterg în cel mult 30 de zile, inclusiv din copiile de siguranță.
                    Vezi <Link href="/sterge-cont">cum îți ștergi contul</Link>.
                </li>
            </ul>

            <h2>6. Drepturile tale</h2>
            <p>Conform GDPR, ai dreptul:</p>
            <ul>
                <li>să afli ce date avem despre tine și să primești o copie a lor;</li>
                <li>să le corectezi;</li>
                <li>să le ștergi, inclusiv tot contul;</li>
                <li>să restricționezi sau să te opui prelucrării;</li>
                <li>să le primești într-un format pe care îl poți duce în altă parte (portabilitate);</li>
                <li>să îți retragi consimțământul, fără să fie afectat ce s-a făcut până atunci.</li>
            </ul>
            <p>
                Pentru oricare dintre ele, scrie-ne la <a href={`mailto:${SITE.email}`}>{SITE.email}</a>; răspundem în
                cel mult o lună. Dacă crezi că nu ne-am respectat obligațiile, poți depune o plângere la Autoritatea
                Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal
                (<a href="https://www.dataprotection.ro" target="_blank" rel="noreferrer">dataprotection.ro</a>).
            </p>

            <h2>7. Vârsta minimă</h2>
            <p>
                Aplicația este pentru persoane de cel puțin 16 ani. Dacă afli că un copil sub 16 ani și-a făcut cont,
                scrie-ne și îl ștergem.
            </p>

            <h2>8. Securitate</h2>
            <p>
                Datele circulă criptat (HTTPS), accesul la ele e limitat prin reguli la nivel de bază de date, astfel încât
                fiecare utilizator să vadă doar ce are voie, iar cheile de administrare nu ajung niciodată în aplicație.
            </p>

            <h2>9. Modificări</h2>
            <p>
                Dacă schimbăm ceva important în această politică, te anunțăm în aplicație înainte ca schimbarea să intre în
                vigoare. Data ultimei actualizări e mereu sus, pe această pagină.
            </p>
        </article>
    );
}

import { SITE } from '../site';

export const metadata = { title: 'Contact' };

export default function Contact() {
    return (
        <article className="pub-page">
            <h1>Contact</h1>

            <p>
                Pentru întrebări, probleme cu aplicația, un traseu greșit sau o idee, scrie-ne la{' '}
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Răspundem de obicei în câteva zile.
            </p>

            <h2>Ca să te putem ajuta mai repede</h2>
            <ul>
                <li>ce telefon ai (Android sau iPhone) și versiunea aplicației, pe care o găsești în Setări;</li>
                <li>pentru un traseu, numele lui sau o captură de ecran;</li>
                <li>pentru o problemă, ce ai făcut înainte să apară.</li>
            </ul>

            <h2>Urgențe pe munte</h2>
            <p className="pub-note">
                Nu ne scrie nouă în caz de urgență. Sună la <strong>112</strong> sau la Salvamont,{' '}
                <a href="tel:0725826668"><strong>0725 826 668</strong></a>.
            </p>
        </article>
    );
}

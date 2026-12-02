import '../trasee/trasee.css';
import Link from 'next/link';
import { ARTICLES } from './articles';
import { SITE_URL } from '../trasee/data';

export const metadata = {
    title: 'Ghiduri pentru drumeții pe munte',
    description: 'Marcaje turistice, echipament, trasee pentru început și siguranță pe munte, explicate scurt.',
    alternates: { canonical: `${SITE_URL}/ghiduri` },
};

export default function Guides() {
    return (
        <main className="trail-page">
            <header className="trail-head">
                <h1>Ghiduri</h1>
                <p className="trail-route">Lucrurile pe care e bine să le știi înainte de prima tură, și de multe după.</p>
            </header>

            <ul className="guide-index">
                {ARTICLES.map((a) => (
                    <li key={a.slug}>
                        <Link href={`/ghiduri/${a.slug}`}>
                            <strong>{a.title}</strong>
                            <span>{a.description}</span>
                        </Link>
                    </li>
                ))}
                <li>
                    <Link href="/siguranta">
                        <strong>Siguranță pe munte</strong>
                        <span>Numerele de urgență, ce spui când suni și ce faci înainte să pleci.</span>
                    </Link>
                </li>
            </ul>
        </main>
    );
}

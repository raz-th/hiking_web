import '../../trasee/trasee.css';
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARTICLES, getArticle } from '../articles';
import { SITE_URL } from '../../trasee/data';
import { SITE } from '../../site';

export function generateStaticParams() {
    return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const a = getArticle(slug);
    if (!a) return { title: 'Ghid negăsit' };
    return {
        title: a.title,
        description: a.description,
        alternates: { canonical: `${SITE_URL}/ghiduri/${a.slug}` },
        openGraph: { title: a.title, description: a.description, type: 'article' },
    };
}

const fmtDate = (d) => new Date(d).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Page({ params }) {
    return (
        <Suspense fallback={<main className="trail-page trail-wait" />}>
            <Guide params={params} />
        </Suspense>
    );
}

async function Guide({ params }) {
    const { slug } = await params;
    const a = getArticle(slug);
    if (!a) notFound();

    const { Body } = a;
    const others = ARTICLES.filter((o) => o.slug !== a.slug);
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title,
        description: a.description,
        dateModified: a.updated,
        inLanguage: 'ro',
        mainEntityOfPage: `${SITE_URL}/ghiduri/${a.slug}`,
        publisher: { '@type': 'Organization', name: SITE.name },
    };

    return (
        <main className="trail-page guide">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <nav className="trail-crumbs" aria-label="Breadcrumb">
                <Link href="/ghiduri">Ghiduri</Link>
            </nav>

            <header className="trail-head">
                <h1>{a.title}</h1>
                <p className="trail-near">Actualizat la {fmtDate(a.updated)}</p>
            </header>

            <article className="guide-body">
                <Body />
            </article>

            {others.length > 0 && (
                <section className="trail-related">
                    <h2>Alte ghiduri</h2>
                    <ul>
                        {others.map((o) => (
                            <li key={o.slug}><Link href={`/ghiduri/${o.slug}`}>{o.title}</Link></li>
                        ))}
                    </ul>
                </section>
            )}
        </main>
    );
}
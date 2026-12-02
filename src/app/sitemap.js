import { getAllTrails, getZones, trailSlug, SITE_URL } from './(public)/trasee/data';
import { ARTICLES } from './(public)/ghiduri/articles';

export default async function sitemap() {
    const [trails, zones] = await Promise.all([getAllTrails(), getZones()]);

    const pages = [
        ['', 1],
        ['/trasee', 0.9],
        ['/zone', 0.9],
        ['/ghiduri', 0.7],
        ['/siguranta', 0.7],
        ['/contact', 0.3],
        ['/confidentialitate', 0.2],
        ['/termeni', 0.2],
        ['/cookies', 0.2],
    ].map(([p, priority]) => ({ url: `${SITE_URL}${p}`, changeFrequency: 'weekly', priority }));

    return [
        ...pages,
        ...zones.map((z) => ({ url: `${SITE_URL}/zone/${z.slug}`, changeFrequency: 'weekly', priority: 0.8 })),
        ...ARTICLES.map((a) => ({ url: `${SITE_URL}/ghiduri/${a.slug}`, lastModified: a.updated, changeFrequency: 'monthly', priority: 0.6 })),
        ...trails.map((t) => ({ url: `${SITE_URL}/trasee/${trailSlug(t)}`, changeFrequency: 'monthly', priority: 0.7 })),
    ];
}

import { SITE_URL } from './(public)/trasee/data';

export default function robots() {
    return {
        rules: [{ userAgent: '*', allow: '/', disallow: ['/live/'] }],
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}

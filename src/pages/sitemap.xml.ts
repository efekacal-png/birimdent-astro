import type { APIRoute } from 'astro';
import treatments from '../data/treatments.json';
import blogPosts from '../data/blog-posts.json';

const SITE = 'https://birimdent.com';
const LASTMOD = '2026-12-26';

export const GET: APIRoute = () => {
  const staticUrls = [
    { loc: `${SITE}/`, changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE}/cankaya-dis-hizmetleri/`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE}/cankaya-dis-klinigi-birim-dent/`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/cankaya-dis-sagligi-rehberi/`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${SITE}/cankaya-dis-klinigi-iletisim/`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE}/kvkk-aydinlatma-metni/`, changefreq: 'yearly', priority: '0.5' },
  ];

  const treatmentUrls = treatments.map((t) => ({
    loc: `${SITE}/${t.slug}/`,
    changefreq: 'monthly',
    priority: '0.85',
  }));

  const blogUrls = blogPosts.map((p) => ({
    loc: `${SITE}/${p.slug}/`,
    changefreq: 'monthly',
    priority: '0.75',
  }));

  const allUrls = [...staticUrls, ...treatmentUrls, ...blogUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

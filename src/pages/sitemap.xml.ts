import type { APIRoute } from 'astro';
import { CASE_STUDIES, DESIGN_PROJECTS, SITE } from '../data/site';

export const GET: APIRoute = () => {
  const staticPaths = [
    '/',
    '/pt/',
    '/work/',
    '/pt/work/',
    '/open-source/',
    '/pt/open-source/',
    '/design/',
    '/pt/design/',
    '/about/',
    '/pt/about/',
    '/sound/',
    '/pt/sound/',
    '/contact/',
    '/pt/contact/',
    '/cv/',
    '/pt/cv/',
    '/aulas/',
    '/site-privacy/',
    '/pt/site-privacy/',
  ];

  const casePaths = CASE_STUDIES.flatMap((c) => [
    `/work/${c.slug}/`,
    `/pt/work/${c.slug}/`,
  ]);

  const designPaths = DESIGN_PROJECTS.flatMap((d) => [
    `/design/${d.slug}/`,
    `/pt/design/${d.slug}/`,
  ]);

  const allUrls = [...staticPaths, ...casePaths, ...designPaths];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((p) => `  <url><loc>${SITE.siteUrl}${p}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};

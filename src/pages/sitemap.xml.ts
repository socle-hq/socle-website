import type { APIRoute } from 'astro';
import { locales, languages } from '../i18n';

// One entry per language, each listing all the others, so search engines show the right one.
export const GET: APIRoute = ({ site }) => {
  const base = site!.origin;
  const alternates = locales
    .map((l) => `    <xhtml:link rel="alternate" hreflang="${languages[l].tag}" href="${base}${languages[l].path}"/>`)
    .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/"/>`)
    .join('\n');
  const urls = locales
    .map((l) => `  <url>\n    <loc>${base}${languages[l].path}</loc>\n${alternates}\n  </url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};

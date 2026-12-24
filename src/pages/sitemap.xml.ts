import type { APIRoute } from 'astro';
import { locales, languages } from '../i18n';
import { toolPageIds } from '../tool-pages';

// One entry per page and language, each listing all the others, so search engines show the right one.
export const GET: APIRoute = ({ site }) => {
  const base = site!.origin;
  const pages = ['', 'tools/', ...toolPageIds.map((id) => `tools/${id}/`), 'whats-new/', 'privacy/'];
  const urls = pages.flatMap((page) => {
    const alternates = locales
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${languages[l].tag}" href="${base}${languages[l].path}${page}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${base}/${page}"/>`)
      .join('\n');
    return locales.map((l) => `  <url>\n    <loc>${base}${languages[l].path}${page}</loc>\n${alternates}\n  </url>`);
  }).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};

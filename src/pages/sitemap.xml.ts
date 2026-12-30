import type { APIRoute } from 'astro';
import { caseStudies } from '../data/caseStudies';

// Generated at build time so a new project page can never be missing from it.
export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/',
    '/ar/',
    ...caseStudies.flatMap((c) => [`/work/${c.slug}/`, `/ar/work/${c.slug}/`]),
  ];
  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site).toString()}</loc></url>`)
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

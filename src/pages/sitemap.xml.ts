import type { APIRoute } from 'astro';
import { COMPANY } from '../data/company';
import { terugblikken } from '../data/terugblik';

/** Statische sitemap zonder extra dependency. Nieuwe publieke pagina hier toevoegen. */
const PAGES: Array<[path: string, priority: string]> = [
  ['/', '1.0'],
  ['/over-club-vanguard/', '0.8'],
  ['/meetups/', '0.8'],
  ['/mastermind-e-commerce/', '0.8'],
  ['/ondernemersclub-den-bosch/', '0.8'],
  ['/welke-ondernemersclub-past-bij-jou/', '0.7'],
  ['/ai-en-e-commerce/', '0.7'],
  ['/shopify-d2c-community/', '0.7'],
  ['/e-commerce-agencies-freelancers/', '0.7'],
  ['/nederlandse-ondernemers-spanje/', '0.6'],
  ['/e-commerce-events-2027/', '0.7'],
  ['/marketplaces-nederland/', '0.7'],
  ['/webshop-verkopen-of-overnemen/', '0.6'],
  ['/jonge-ondernemers/', '0.6'],
  ['/financiering-webshop/', '0.6'],
  ['/canton-fair-2027/', '0.7'],
  ['/van-webshop-naar-retail/', '0.7'],
  ['/aanvragen/', '0.7'],
  ['/join/', '0.5'],
  ['/events/the-next-chapter/', '0.8'],
  ['/events/deep-dive-21-november/', '0.6'],
  ['/the-shift-event/', '0.4'],
  ['/contact/', '0.3'],
  ['/algemene-voorwaarden/', '0.1'],
  ['/privacy/', '0.1'],
  ...Object.keys(terugblikken).map((slug): [string, string] => [`/events/terugblik/${slug}/`, '0.5']),
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    PAGES.map(([p, prio]) => `  <url><loc>${COMPANY.site}${p}</loc><lastmod>${today}</lastmod><priority>${prio}</priority></url>`).join('\n') +
    `\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

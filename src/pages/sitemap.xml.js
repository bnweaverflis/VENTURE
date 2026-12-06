// Builds /sitemap.xml automatically from the pages and towns in site.js.
// If you add a new page, add its path to `pages` below.
import { site, townPages } from '../config/site.js';

const pages = ['/', '/pricing/', '/book/', '/contractors/', '/service-area/', '/faq/'];

export function GET() {
  if (!site.termsDraft) pages.push('/rental-terms/'); // hidden while terms are a draft
  if (!site.privacyDraft) pages.push('/privacy/'); // hidden while the policy is a draft
  const urls = [...pages, ...townPages.map((t) => `/service-area/${t.slug}/`)];
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${site.url}${u}</loc></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}

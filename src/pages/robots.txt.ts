import type { APIRoute } from 'astro';
import { LAUNCHED } from '../config';

// Before launch: allow crawling so Google sees the noindex tags (a Disallow would hide them).
export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (LAUNCHED) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

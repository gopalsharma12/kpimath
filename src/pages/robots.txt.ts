import type { APIRoute } from 'astro';
import { LAUNCHED } from '../config';

// Allow crawling of everything; the sitemap line appears once LAUNCHED.
export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (LAUNCHED) lines.push('', `Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

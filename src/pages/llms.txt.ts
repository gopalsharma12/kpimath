import type { APIRoute } from 'astro';
import { SITE, CATEGORIES, LAUNCHED } from '../config';
import { liveTools, toolUrl } from '../data/tools';
import { getPosts, postUrl } from '../lib/posts';

/**
 * llms.txt: a plain-markdown map of the site for AI assistants (see llmstxt.org).
 * Generated from the tools registry and the blog collection, so it never goes stale.
 */
export const GET: APIRoute = async () => {
  if (!LAUNCHED) {
    return new Response(`# ${SITE.name}\n\n> This site is not launched yet.\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const abs = (path: string) => new URL(path, SITE.url).href;
  const tools = liveTools();
  const posts = await getPosts();
  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description} Every calculator runs in the browser and nothing the visitor enters is sent to a server. Written and maintained by Gopal Sharma, a digital marketing manager.`,
    '',
    '## Calculators',
    ...tools.map((t) => `- [${t.name}](${abs(toolUrl(t.slug))}): ${t.summary}`),
    '',
    '## Guides',
    ...posts.map((p) => `- [${p.data.title}](${abs(postUrl(p))}): ${p.data.answer}`),
    '',
    '## Topics',
    ...Object.entries(CATEGORIES).map(([id, c]) => `- [${c.name}](${abs(`/blog/category/${id}/`)}): ${c.description}`),
    '',
    '## About and policies',
    `- [About](${abs('/about/')}): who runs the site and how guides are written and checked`,
    `- [Editorial policy](${abs('/editorial-policy/')}): how AI is used, how facts are checked and how errors are corrected`,
    `- [Contact](${abs('/contact/')}): how to report an error or suggest a calculator`,
    `- [Privacy policy](${abs('/privacy-policy/')}): what data is and is not collected`,
    `- [Disclaimer](${abs('/disclaimer/')}): results are estimates, not financial advice`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

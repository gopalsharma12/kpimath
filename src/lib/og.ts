import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Share image for a page path: /og/<path>.png when `npm run og` has drawn one, else the site default. */
export function shareImage(path: string): string {
  const file = `/og${path.replace(/\/$/, '')}.png`;
  return existsSync(join(process.cwd(), 'public', file)) ? file : '/og-image.png';
}

/** Which site the counters belong to (the API keeps each site's counters apart). */
export const SITE = 'ui';

/**
 * The registry page as one slug: "/" → "home", "/components/stat-tile" → "stat-tile".
 * Anything unusual is "other".
 */
export function pageKey(pathname: string): string {
  const clean = pathname.replace(/\/+$/u, '') || '/';
  if (clean === '/') return 'home';
  const component = /^\/components\/([^/]+)$/u.exec(clean)?.[1];
  const slug = component ?? clean.slice(1).replace(/\//gu, '-');
  return /^[a-z0-9][a-z0-9-]{0,63}$/u.test(slug) ? slug : 'other';
}

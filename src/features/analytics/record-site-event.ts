'use server';

import { headers } from 'next/headers';

import { SITE } from './page-key';

const API = `${process.env.API_URL ?? 'https://api.nuven.im'}/v1/site/events`;
const TOKEN = process.env.SITE_INGEST_TOKEN;
const KINDS = new Set(['visit', 'pagevisit', 'engagedday', 'ping']);
const SOURCES = new Set([
  'instagram',
  'youtube',
  'tiktok',
  'x',
  'facebook',
  'whatsapp',
  'telegram',
  'linkedin',
  'reddit',
  'google',
  'bing',
  'yandex',
  'duckduckgo',
  'other',
  'direct',
]);
const DEVICES = new Set(['mobile', 'tablet', 'desktop']);
const BROWSERS = new Set([
  'safari',
  'chrome',
  'firefox',
  'edge',
  'samsung',
  'opera',
  'instagram',
  'other',
]);
const OSES = new Set(['ios', 'android', 'macos', 'windows', 'linux', 'other']);
const PAGE_RE = /^[a-z0-9][a-z0-9-]{0,63}$/u;

const pick = (set: Set<string>, v: unknown) =>
  typeof v === 'string' && set.has(v) ? v : undefined;
const intIn = (v: unknown, min: number, max: number) =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max
    ? v
    : undefined;

/**
 * Anonymous visit counters (see VisitBeacon), forwarded to the API with the shared site
 * token. Only fixed categories, a page slug and "days since" numbers pass; nothing about the
 * visitor (no IP, cookie or user agent) except the CDN's two-letter country. Never throws.
 */
export async function recordSiteEvent(
  body: Record<string, unknown>,
): Promise<void> {
  if (!TOKEN || JSON.stringify(body ?? {}).length > 300) return;
  const h = await headers();
  const ua = h.get('user-agent') ?? '';
  if (
    /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse/iu.test(
      ua,
    )
  )
    return;
  const kind = body.kind;
  if (typeof kind !== 'string' || !KINDS.has(kind)) return;

  const event: Record<string, unknown> = { kind, site: SITE };
  const gap = intIn(body.gap, 1, 36500);
  if (kind === 'visit') {
    if (gap) event.gap = gap;
    event.source = pick(SOURCES, body.source) ?? 'direct';
    const cc = (
      h.get('cloudfront-viewer-country') ??
      h.get('cf-ipcountry') ??
      ''
    ).toUpperCase();
    event.country =
      /^[A-Z]{2}$/u.test(cc) && cc !== 'XX' && cc !== 'T1' ? cc : 'ZZ';
    event.device = pick(DEVICES, body.device);
    event.browser = pick(BROWSERS, body.browser);
    event.os = pick(OSES, body.os);
  }
  if (kind === 'pagevisit') {
    event.page =
      typeof body.page === 'string' && PAGE_RE.test(body.page)
        ? body.page
        : 'other';
    if (gap) event.gap = gap;
  }
  if (kind === 'engagedday') {
    const hour = intIn(body.hour, 0, 23);
    if (hour !== undefined) event.hour = hour;
  }

  try {
    await fetch(API, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-site-token': TOKEN },
      body: JSON.stringify(event),
      signal: AbortSignal.timeout(2500),
      cache: 'no-store',
    });
  } catch {
    // counting must never break the site
  }
}

'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { pageKey } from './page-key';
import { recordSiteEvent } from './record-site-event';

/** Whole days between two YYYY-MM-DD dates; undefined when there is no earlier date. */
function dayGap(from: string | null | undefined, to: string) {
  if (!from) return undefined;
  const days = Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000);
  return days >= 1 ? days : undefined;
}

/** localStorage that never throws (private mode, blocked storage). */
const localStore = {
  /** A stored JSON value, or null. */
  readJson<T>(key: string): T | null {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },
  /** A stored string, or null. */
  read(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  /** Stores a string or JSON value; false when storage is unavailable. */
  write(key: string, value: unknown): boolean {
    try {
      localStorage.setItem(
        key,
        typeof value === 'string' ? value : JSON.stringify(value),
      );
      return true;
    } catch {
      return false;
    }
  },
};

/** False for automation and when the visitor asked not to be tracked (DNT, GPC). */
function trackingAllowed() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return !(nav.webdriver || nav.doNotTrack === '1' || nav.globalPrivacyControl);
}

const formats = new Map<string, Intl.DateTimeFormat>();

/** Today's date ("YYYY-MM-DD") and hour in a time zone. */
function zonedNow(timeZone: string) {
  let format = formats.get(timeZone);
  if (!format) {
    format = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23',
    });
    formats.set(timeZone, format);
  }
  const p = Object.fromEntries(
    format.formatToParts(new Date()).map((x) => [x.type, x.value]),
  );
  return { day: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour ?? 0) };
}

type Client = { userAgent: string; maxTouchPoints: number };

/** iPadOS reports itself as a Mac; touch support gives it away. */
const isIpad = ({ userAgent, maxTouchPoints }: Client) =>
  /ipad/iu.test(userAgent) ||
  (/macintosh/iu.test(userAgent) && maxTouchPoints > 1);

function deviceOf(c: Client): string {
  const ua = c.userAgent;
  if (isIpad(c) || /tablet|playbook|silk|android(?!.*mobile)/iu.test(ua))
    return 'tablet';
  if (/mobi|iphone|ipod|android/iu.test(ua)) return 'mobile';
  return 'desktop';
}

function browserOf({ userAgent: ua }: Client): string {
  if (/instagram/iu.test(ua)) return 'instagram';
  if (/samsungbrowser/iu.test(ua)) return 'samsung';
  if (/edg(e|a|ios)?\//iu.test(ua)) return 'edge';
  if (/opr\/|opera|opt\//iu.test(ua)) return 'opera';
  if (/firefox|fxios/iu.test(ua)) return 'firefox';
  if (/chrome|crios|chromium/iu.test(ua)) return 'chrome';
  if (/safari|applewebkit/iu.test(ua)) return 'safari';
  return 'other';
}

function osOf(c: Client): string {
  const ua = c.userAgent;
  if (/iphone|ipod/iu.test(ua) || isIpad(c)) return 'ios';
  if (/android/iu.test(ua)) return 'android';
  if (/windows/iu.test(ua)) return 'windows';
  if (/mac os x|macintosh/iu.test(ua)) return 'macos';
  if (/linux|cros/iu.test(ua)) return 'linux';
  return 'other';
}

/** Checked in order; the first category whose pattern matches wins. */
const RULES: [string, RegExp][] = [
  // Instagram's own share links carry utm_source=ig_web_copy_link, ig_…
  ['instagram', /instagram|^ig$|^ig[_-]/u],
  ['youtube', /youtube|youtu\.be|^yt$/u],
  ['tiktok', /tiktok|musical_ly|bytedancewebview/u],
  ['x', /^(x|twitter)$|twitter\.com|^x\.com|(^|\.)t\.co$/u],
  ['facebook', /facebook|^fb(\.com|\.me)?$|\bfban\b|\bfbav\b/u],
  ['whatsapp', /whatsapp|^wa\.me$/u],
  ['telegram', /telegram|^t\.me$/u],
  ['linkedin', /linkedin|^lnkd\.in$/u],
  ['reddit', /reddit/u],
  ['google', /(^|\.)google\.|^google$/u],
  ['bing', /(^|\.)bing\.com$|^bing$/u],
  ['yandex', /yandex/u],
  ['duckduckgo', /duckduckgo/u],
];

const match = (value: string): string | null => {
  const v = value.toLowerCase();
  return v ? (RULES.find(([, re]) => re.test(v))?.[0] ?? null) : null;
};

/**
 * Decides, in the browser, which category a visit came from. Only the category leaves the
 * page — never the URL, the referrer or the user agent.
 *
 * 1. a source tag in the link (`?ref=…`, `?utm_source=…`, `?src=…`) — including the ones
 *    Instagram adds by itself to shared links (`utm_source=ig_web_copy_link`);
 * 2. Instagram's own share parameter (`igsh` / `igshid`), added to every copied link;
 * 3. an in-app browser that names itself (Instagram, TikTok, Facebook often send no referrer);
 * 4. the referring site's domain;
 * 5. Meta's click id (`fbclid`) with nothing else to go on — counted as Facebook, since it
 *    can't tell Instagram from Facebook on its own;
 * 6. otherwise: an unrecognised tag or site is "other", nothing at all is "direct".
 */
function classifyVisitSource({
  search,
  referrer,
  userAgent,
  ownHost,
}: {
  search: string;
  referrer: string;
  userAgent: string;
  ownHost: string;
}): string {
  const params = new URLSearchParams(search);
  const tag =
    params.get('ref') ?? params.get('utm_source') ?? params.get('src') ?? '';
  const fromTag = match(tag);
  if (fromTag) return fromTag;
  if (params.has('igsh') || params.has('igshid')) return 'instagram';

  const ua = userAgent.toLowerCase();
  if (/\binstagram\b/u.test(ua)) return 'instagram';
  if (/musical_ly|bytedancewebview|tiktok/u.test(ua)) return 'tiktok';
  if (/\bfban\b|\bfbav\b/u.test(ua)) return 'facebook';

  let host = '';
  try {
    host = referrer ? new URL(referrer).hostname : '';
  } catch {
    host = '';
  }
  const bare = (h: string) => h.replace(/^(www|m|l|lm|mobile)\./u, '');
  const external = host && bare(host) !== bare(ownHost) ? bare(host) : '';
  if (external) return match(external) ?? 'other';

  if (params.has('fbclid')) return 'facebook';
  return tag ? 'other' : 'direct';
}

/** This browser's last visit day. */
const LAST_VISIT_KEY = 'nv-last-visit';
/** Today in this browser: when the day began and which pages it has seen. */
const DAY_KEY = 'nv-day';
/** The last day this browser saw each page. */
const PAGE_SEEN_KEY = 'nv-page-seen';
/** When any tab of this browser last pinged — one live ping per browser, not per tab. */
const LIVE_KEY = 'nv-live';
const PING_MS = 15_000;
const TIME_ZONE = 'Europe/Istanbul';

type SiteEvent =
  | { kind: 'ping' }
  | { kind: 'pagevisit'; page: string; gap?: number }
  | { kind: 'engagedday'; hour: number }
  | {
      kind: 'visit';
      gap?: number;
      source: string;
      device: string;
      browser: string;
      os: string;
    };

type DayState = {
  day: string;
  hour: number;
  pages: string[];
  engaged: boolean;
};

const send = (event: SiteEvent) =>
  void recordSiteEvent(event as Record<string, unknown>).catch(() => undefined);
const now = () => zonedNow(TIME_ZONE);

/**
 * Today's first visit from this browser: reports it once, with how many days ago the previous
 * one was and this visit's source and device family. Returns today's state, or null when the
 * browser can't remember (then it is not counted at all, rather than counted twice).
 */
function ensureVisit(): DayState | null {
  const { day, hour } = now();
  const state = localStore.readJson<DayState>(DAY_KEY);
  if (state?.day === day && localStore.read(LAST_VISIT_KEY) === day)
    return state;

  const last = localStore.read(LAST_VISIT_KEY);
  const fresh: DayState = { day, hour, pages: [], engaged: false };
  if (
    !localStore.write(LAST_VISIT_KEY, day) ||
    !localStore.write(DAY_KEY, fresh)
  )
    return null;
  if (last !== day) {
    const client = {
      userAgent: navigator.userAgent,
      maxTouchPoints: navigator.maxTouchPoints ?? 0,
    };
    send({
      kind: 'visit',
      gap: dayGap(last, day),
      source: classifyVisitSource({
        search: window.location.search,
        referrer: document.referrer,
        userAgent: navigator.userAgent,
        ownHost: window.location.hostname,
      }),
      device: deviceOf(client),
      browser: browserOf(client),
      os: osOf(client),
    });
  }
  return fresh;
}

/** First time today this browser sees `page`: count it; at the second page, it didn't bounce. */
function seePage(page: string) {
  const state = ensureVisit();
  if (!state || state.pages.includes(page)) return;

  const seen = localStore.readJson<Record<string, string>>(PAGE_SEEN_KEY) ?? {};
  send({ kind: 'pagevisit', page, gap: dayGap(seen[page], state.day) });
  seen[page] = state.day;
  localStore.write(PAGE_SEEN_KEY, seen);

  const next: DayState = { ...state, pages: [...state.pages, page] };
  if (next.pages.length >= 2 && !state.engaged) {
    next.engaged = true;
    send({ kind: 'engagedday', hour: state.hour });
  }
  localStore.write(DAY_KEY, next);
}

/** One live ping per browser: skipped if another tab pinged moments ago. */
function ping() {
  if (document.visibilityState !== 'visible') return;
  let last = 0;
  try {
    last = Number(localStorage.getItem(LIVE_KEY) ?? 0);
  } catch {
    /* no storage: every tab pings */
  }
  if (Date.now() - last < PING_MS - 3_000) return;
  localStore.write(LIVE_KEY, String(Date.now()));
  send({ kind: 'ping' });
}

/**
 * Anonymous site analytics in unique visitors — no cookie, no id, nothing about the person.
 * The browser keeps a few dates of its own (its last visit, the last day it saw each page)
 * and sends only "first time today, previous time N days ago" plus fixed categories, so the
 * server can count each browser once per period without ever telling two visitors apart:
 *
 * - `visit`: first visit of the day, with its source (Instagram, Google, direct…) and device /
 *   browser / OS family; our server adds Cloudflare's country code;
 * - `pagevisit`: first time today this browser sees a page;
 * - `engagedday`: it saw a second different page today (→ bounce rate);
 * - `ping`: the site is open and visible, once per browser every 15 s (→ live count).
 *
 * Skipped for automated browsers and when the visitor sends Do Not Track / GPC.
 */
export function VisitBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    if (!trackingAllowed()) return;
    ping();
    const timer = window.setInterval(ping, PING_MS);
    // Back on the tab: show up again right away instead of waiting for the next tick.
    document.addEventListener('visibilitychange', ping);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', ping);
    };
  }, []);

  useEffect(() => {
    if (trackingAllowed()) seePage(pageKey(pathname));
  }, [pathname]);

  return null;
}

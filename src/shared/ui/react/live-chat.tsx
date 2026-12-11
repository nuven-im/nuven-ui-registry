import Script from 'next/script';

/**
 * Nuven's own live chat (livechat.nuven.im), end-to-end encrypted, in the page's language
 * (data-lang). Off until NEXT_PUBLIC_LIVECHAT_SITE holds the Nuven workspace's site key.
 */
const SITE = process.env.NEXT_PUBLIC_LIVECHAT_SITE ?? '';

export function LiveChat({ lang }: { lang?: string }) {
  if (!SITE) return null;
  return (
    <Script
      src="https://livechat.nuven.im/widget/v1.js"
      data-site={SITE}
      {...(lang && { 'data-lang': lang })}
      strategy="lazyOnload"
    />
  );
}

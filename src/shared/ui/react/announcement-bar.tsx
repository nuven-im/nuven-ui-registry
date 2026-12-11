import { ArrowRight, Sparkles, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { Container } from '@/shared/ui/react/design-system';

/**
 * The thin blue strip above the panel's top bar: one short line about Nuven and a link.
 * It also paints the phone's safe area, so the top of the screen is blue, not white.
 */
export function AnnouncementBar({
  children,
  href,
  cta,
  tone = 'primary',
}: {
  children: ReactNode;
  href?: string;
  cta?: string;
  /** destructive: a warning (e.g. the plan is about to end). */
  tone?: 'primary' | 'destructive';
}) {
  const external = href?.startsWith('http');
  const Icon = tone === 'destructive' ? TriangleAlert : Sparkles;
  return (
    <div
      role={tone === 'destructive' ? 'alert' : undefined}
      className={`pt-[env(safe-area-inset-top)] ${tone === 'destructive' ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'}`}
    >
      <Container className="flex h-9 items-center justify-center gap-2 text-xs sm:text-sm">
        <Icon aria-hidden className="size-3.5 shrink-0" />
        <span className="min-w-0 truncate">{children}</span>
        {href && cta && (
          <Link
            href={href}
            {...(external && { target: '_blank', rel: 'noreferrer' })}
            className="inline-flex shrink-0 items-center gap-1 font-semibold underline-offset-4 hover:underline"
          >
            {cta}
            <ArrowRight aria-hidden className="size-3.5" />
          </Link>
        )}
      </Container>
    </div>
  );
}

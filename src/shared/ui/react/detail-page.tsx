import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { SegmentedLinks } from '@/shared/ui/react/segmented-links';
import { StatTile } from '@/shared/ui/react/stat-tile';

/**
 * One record's page, the same everywhere: a way back, the title with its status, the actions
 * at the right, a row of key numbers, tabs (links, so the tab is in the URL) and the content.
 */
export function DetailPage({
  back,
  title,
  status,
  description,
  actions,
  stats,
  tabs,
  children,
}: {
  back?: { href: string; label: string };
  title: string;
  /** Next to the title, e.g. a StatusPill. */
  status?: ReactNode;
  description?: ReactNode;
  /** Buttons at the top right. */
  actions?: ReactNode;
  stats?: { label: string; value: string; hint?: string; emphasis?: boolean }[];
  tabs?: { href: string; label: string; active: boolean; count?: number }[];
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      {back && (
        <Link
          href={back.href}
          className="flex items-center gap-1.5 self-start text-sm text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden /> {back.label}
        </Link>
      )}
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-sans text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h1>
            {status}
          </div>
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
        </div>
        {actions && (
          <div className="flex flex-wrap items-center gap-2">{actions}</div>
        )}
      </header>
      {stats && stats.length > 0 && (
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((s) => (
            <StatTile key={s.label} {...s} />
          ))}
        </div>
      )}
      {tabs && tabs.length > 0 && (
        <SegmentedLinks label="Bölümler" items={tabs} className="self-start" />
      )}
      {children}
    </div>
  );
}

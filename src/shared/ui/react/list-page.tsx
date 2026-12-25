import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { Button } from '@/shared/ui/primitives/button';
import { Input } from '@/shared/ui/primitives/input';
import { EmptyState } from '@/shared/ui/react/empty-state';
import { PageHeader } from '@/shared/ui/react/page-header';
import { SegmentedLinks } from '@/shared/ui/react/segmented-links';
import { TableCard } from '@/shared/ui/react/table-card';

type Filter = { href: string; label: string; active: boolean; count?: number };

/**
 * Every list screen the same way: header, a search box (a plain GET form, so the query is in
 * the URL), filter chips, the table in a card, an empty state and previous / next pages.
 * Works in server components; the table rows are the children.
 */
export function ListPage({
  title,
  description,
  aside,
  docs,
  search,
  filters,
  tableTitle,
  meta,
  action,
  empty,
  pagination,
  children,
}: {
  title: string;
  description?: ReactNode;
  /** Right of the page title (e.g. "Yeni ekle"). */
  aside?: ReactNode;
  docs?: string;
  search?: {
    placeholder: string;
    defaultValue?: string;
    /** Query parameter name (default "q"). */
    name?: string;
    /** Other parameters to keep when searching (e.g. the active filter). */
    keep?: Record<string, string>;
  };
  filters?: { label: string; items: Filter[] };
  tableTitle?: ReactNode;
  /** Right of the table title, e.g. "42 şirket". */
  meta?: ReactNode;
  /** Right of the table title, after the filters. */
  action?: ReactNode;
  /** Shown instead of the children when set (nothing to list). */
  empty?: { icon: ReactNode; title: string; description?: string } | null;
  pagination?: { page: number; pages: number; href: (page: number) => string };
  children?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title={title}
        description={description}
        aside={aside}
        docs={docs}
      />

      {search && (
        <form method="get" className="grid gap-3 sm:grid-cols-[1fr_auto]">
          {Object.entries(search.keep ?? {}).map(([k, v]) => (
            <input key={k} type="hidden" name={k} value={v} />
          ))}
          <Input
            name={search.name ?? 'q'}
            defaultValue={search.defaultValue}
            maxLength={100}
            autoComplete="off"
            placeholder={search.placeholder}
            aria-label={search.placeholder}
            className="bg-card"
          />
          <Button type="submit">
            <Search aria-hidden /> Ara
          </Button>
        </form>
      )}

      <TableCard
        title={tableTitle ?? title}
        meta={meta}
        action={
          (filters || action) && (
            <div className="flex flex-wrap items-center gap-2">
              {filters && (
                <SegmentedLinks label={filters.label} items={filters.items} />
              )}
              {action}
            </div>
          )
        }
      >
        {empty ? (
          <div className="p-5 sm:p-6">
            <EmptyState
              icon={empty.icon}
              title={empty.title}
              description={empty.description}
            />
          </div>
        ) : (
          children
        )}
      </TableCard>

      {pagination && pagination.pages > 1 && (
        <nav
          aria-label="Sayfalar"
          className="flex items-center justify-center gap-3 text-sm"
        >
          <Button
            asChild
            variant="outline"
            size="sm"
            aria-disabled={pagination.page <= 1}
          >
            <Link
              href={pagination.href(Math.max(1, pagination.page - 1))}
              className={
                pagination.page <= 1
                  ? 'pointer-events-none border-border text-muted-foreground'
                  : undefined
              }
            >
              <ChevronLeft aria-hidden /> Önceki
            </Link>
          </Button>
          <span className="text-muted-foreground tabular-nums">
            {pagination.page} / {pagination.pages}
          </span>
          <Button
            asChild
            variant="outline"
            size="sm"
            aria-disabled={pagination.page >= pagination.pages}
          >
            <Link
              href={pagination.href(
                Math.min(pagination.pages, pagination.page + 1),
              )}
              className={
                pagination.page >= pagination.pages
                  ? 'pointer-events-none border-border text-muted-foreground'
                  : undefined
              }
            >
              Sonraki <ChevronRight aria-hidden />
            </Link>
          </Button>
        </nav>
      )}
    </div>
  );
}

import { ChevronRight, CircleCheck, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/primitives/card';
import { EmptyState } from '@/shared/ui/react/empty-state';
import { IconTile } from '@/shared/ui/react/icon-tile';

export type InboxItem = {
  href: string;
  label: string;
  count: number;
  hint?: string;
  icon: LucideIcon;
  /** Red for what can't wait (security); the rest are blue. */
  urgent?: boolean;
};

/**
 * "What needs me today": one row per kind of waiting work, with its count, linking to where
 * it is handled. Rows with nothing waiting are hidden; with nothing at all, a calm empty state.
 */
export function InboxList({
  items,
  emptyTitle = 'Bekleyen iş yok',
  emptyDescription = 'Her şey yolunda; yeni bir şey gelince burada görünür.',
  className,
}: {
  items: InboxItem[];
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}) {
  const waiting = items.filter((i) => i.count > 0);
  if (waiting.length === 0)
    return (
      <Card className={cn('gap-0 rounded-2xl p-5 sm:p-6', className)}>
        <EmptyState
          icon={<CircleCheck />}
          title={emptyTitle}
          description={emptyDescription}
        />
      </Card>
    );
  return (
    <Card
      asChild
      className={cn('gap-0 overflow-hidden rounded-2xl py-0', className)}
    >
      <ul>
        {waiting.map((item) => (
          <li key={item.href} className="border-b border-border last:border-0">
            <Link
              href={item.href}
              className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted sm:px-6"
            >
              <IconTile
                className={cn(
                  'size-10 shrink-0 [&_svg]:size-5',
                  item.urgent && 'bg-destructive text-destructive-foreground',
                )}
              >
                <item.icon aria-hidden />
              </IconTile>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-medium">{item.label}</span>
                {item.hint && (
                  <span className="truncate text-sm text-muted-foreground">
                    {item.hint}
                  </span>
                )}
              </span>
              <span className="text-2xl font-semibold tabular-nums">
                {item.count}
              </span>
              <ChevronRight
                className="size-5 shrink-0 text-muted-foreground"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}

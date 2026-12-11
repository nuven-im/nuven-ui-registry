import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/primitives/card';

/**
 * Every list in the panel: a white card with a title row (and an optional count or action on
 * the right), then a Table that runs edge to edge.
 */
export function TableCard({
  title,
  meta,
  action,
  className,
  children,
}: {
  title: ReactNode;
  /** Short text on the right, e.g. "3 yönetici". */
  meta?: ReactNode;
  /** A button or link on the right, after the meta. */
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Card
      className={cn(
        'w-full min-w-0 gap-0 overflow-hidden rounded-2xl py-0',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
        <h2 className="font-semibold">{title}</h2>
        {(meta || action) && (
          <div className="flex items-center gap-3">
            {meta && (
              <span className="text-sm text-muted-foreground tabular-nums">
                {meta}
              </span>
            )}
            {action}
          </div>
        )}
      </div>
      {children}
    </Card>
  );
}

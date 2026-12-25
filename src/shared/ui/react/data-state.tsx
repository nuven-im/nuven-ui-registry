import { CircleAlert } from 'lucide-react';

import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/primitives/card';
import { Skeleton } from '@/shared/ui/primitives/skeleton';
import { EmptyState } from '@/shared/ui/react/empty-state';

/** Placeholder rows while a table or list loads (use in a route's loading.tsx). */
export function LoadingRows({
  rows = 5,
  className,
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-3 p-5 sm:p-6', className)} aria-busy>
      <span className="sr-only">Yükleniyor…</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-xl" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3.5 w-1/3" />
            <Skeleton className="h-3 w-1/5" />
          </div>
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** A whole page while it loads: header lines, a row of tiles and a list. */
export function LoadingPage({ tiles = 4 }: { tiles?: number }) {
  return (
    <div className="flex flex-col gap-5" aria-busy>
      <span className="sr-only">Yükleniyor…</span>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      {tiles > 0 && (
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {Array.from({ length: tiles }, (_, i) => (
            <Skeleton key={i} className="h-28 rounded-2xl" />
          ))}
        </div>
      )}
      <Card className="gap-0 rounded-2xl py-0">
        <LoadingRows />
      </Card>
    </div>
  );
}

/** Something failed to load: says so plainly, with an optional retry. */
export function ErrorState({
  title = 'Yüklenemedi',
  description = 'Bir sorun oldu. Biraz sonra yeniden dene.',
  action,
  className,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <EmptyState
      icon={<CircleAlert />}
      title={title}
      description={description}
      action={action}
      className={className}
    />
  );
}

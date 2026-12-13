'use client';

import { Plus } from 'lucide-react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';

/** A board's columns side by side, scrolling sideways. */
export function KanbanBoard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        '-mx-1 flex min-h-[60vh] gap-4 overflow-x-auto px-1 pb-4',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * One column of a board: a header (a status pill, say) with a count and a + button, the
 * cards, and an "add" row. Cards mark themselves with `data-card`; dragging over the column
 * but not over a card calls `onDragOverEnd` (drop at the end), and `onDrop` on release.
 */
export function KanbanColumn({
  label,
  header,
  count,
  onAdd,
  addLabel,
  addText = 'Ekle',
  showAddRow = true,
  onDragOverEnd,
  onDrop,
  className,
  children,
}: {
  label: string;
  header: React.ReactNode;
  count?: number;
  onAdd?: () => void;
  addLabel?: string;
  addText?: string;
  showAddRow?: boolean;
  onDragOverEnd?: () => void;
  onDrop?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={label}
      className={cn('flex w-72 shrink-0 flex-col gap-2', className)}
      onDragOver={(e) => {
        e.preventDefault();
        if (!(e.target as HTMLElement).closest('[data-card]'))
          onDragOverEnd?.();
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDrop?.();
      }}
    >
      <header className="flex items-center justify-between gap-2 px-1">
        <span className="flex items-center gap-2">
          {header}
          {count !== undefined && (
            <span className="text-sm text-muted-foreground tabular-nums">
              {count}
            </span>
          )}
        </span>
        {onAdd && (
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label={addLabel ?? addText}
            onClick={onAdd}
          >
            <Plus aria-hidden />
          </Button>
        )}
      </header>
      <div className="flex min-h-24 flex-1 flex-col gap-2 rounded-2xl">
        {children}
        {onAdd && showAddRow && (
          <Button
            variant="ghost"
            type="button"
            onClick={onAdd}
            className="h-9 justify-start rounded-xl px-3 text-sm text-muted-foreground hover:bg-card hover:text-primary"
          >
            <Plus className="size-4" aria-hidden /> {addText}
          </Button>
        )}
      </div>
    </section>
  );
}

/** Where a dragged card will land. */
export function KanbanDropMarker() {
  return <div className="my-1 h-1 rounded-full bg-primary" />;
}

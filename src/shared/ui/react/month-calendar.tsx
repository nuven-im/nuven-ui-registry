'use client';

import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useMemo } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';
import { Card } from '@/shared/ui/primitives/card';

const sameDay = (a: Date, b: Date) => a.toDateString() === b.toDateString();

/** Monday-first weeks covering the month (five or six). */
function weeksOf(month: Date) {
  const start = new Date(month.getFullYear(), month.getMonth(), 1);
  start.setDate(1 - ((start.getDay() + 6) % 7));
  const out: Date[] = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    out.push(d);
  }
  return out[35].getMonth() !== month.getMonth() ? out.slice(0, 35) : out;
}

/**
 * A month grid with its own header (month name, previous, today, next). Each day shows what
 * `renderDay` gives it; things dragged onto a day call `onDropDay`; `onAddDay` puts a + on
 * the day when hovered.
 */
export function MonthCalendar({
  month,
  onMonthChange,
  renderDay,
  onDropDay,
  onAddDay,
  locale = 'tr-TR',
  labels = {
    previous: 'Önceki ay',
    next: 'Sonraki ay',
    today: 'Bugün',
    add: 'için ekle',
  },
}: {
  /** Any day in the month shown. */
  month: Date;
  onMonthChange: (first: Date) => void;
  renderDay: (day: Date) => React.ReactNode;
  onDropDay?: (day: Date) => void;
  onAddDay?: (day: Date) => void;
  locale?: string;
  labels?: { previous: string; next: string; today: string; add: string };
}) {
  const days = useMemo(() => weeksOf(month), [month]);
  const weekdays = useMemo(
    () =>
      days
        .slice(0, 7)
        .map((d) => d.toLocaleDateString(locale, { weekday: 'short' })),
    [days, locale],
  );
  const today = new Date();
  const go = (n: number) =>
    onMonthChange(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-sans text-xl font-semibold tracking-tight capitalize">
          {month.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}
        </h2>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            aria-label={labels.previous}
            onClick={() => go(-1)}
          >
            <ChevronLeft aria-hidden />
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              onMonthChange(new Date(today.getFullYear(), today.getMonth(), 1))
            }
          >
            {labels.today}
          </Button>
          <Button
            variant="secondary"
            size="icon"
            aria-label={labels.next}
            onClick={() => go(1)}
          >
            <ChevronRight aria-hidden />
          </Button>
        </div>
      </div>
      <Card className="gap-0 overflow-hidden rounded-2xl p-0">
        <div className="grid grid-cols-7 border-b border-border bg-background">
          {weekdays.map((d) => (
            <div
              key={d}
              className="px-2 py-2 text-center text-xs font-medium text-muted-foreground capitalize"
            >
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {days.map((d) => {
            const inMonth = d.getMonth() === month.getMonth();
            return (
              <div
                key={d.toDateString()}
                onDragOver={onDropDay && ((e) => e.preventDefault())}
                onDrop={
                  onDropDay &&
                  ((e) => {
                    e.preventDefault();
                    onDropDay(d);
                  })
                }
                className={cn(
                  'group/day flex min-h-28 flex-col gap-1 border-e border-b border-border p-1.5 [&:nth-child(7n)]:border-e-0',
                  !inMonth && 'bg-background',
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'flex size-6 items-center justify-center rounded-full text-xs tabular-nums',
                      sameDay(d, today)
                        ? 'bg-primary font-semibold text-primary-foreground'
                        : inMonth
                          ? 'text-foreground'
                          : 'text-muted-foreground',
                    )}
                  >
                    {d.getDate()}
                  </span>
                  {onAddDay && (
                    <Button
                      variant="ghost"
                      type="button"
                      aria-label={`${d.toLocaleDateString(locale)} ${labels.add}`}
                      onClick={() => onAddDay(d)}
                      className="size-6 rounded-full p-0 text-muted-foreground opacity-0 group-hover/day:opacity-100 hover:bg-primary hover:text-primary-foreground focus-visible:opacity-100"
                    >
                      <Plus className="size-3.5" aria-hidden />
                    </Button>
                  )}
                </div>
                {renderDay(d)}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

/** One item on a calendar day: a colored dot and a name; draggable, opens on click. */
export function CalendarChip({
  color,
  done = false,
  onClick,
  onDragStart,
  className,
  children,
}: {
  color?: string;
  done?: boolean;
  onClick?: () => void;
  onDragStart?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Button
      variant="ghost"
      type="button"
      draggable={!!onDragStart}
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move';
        onDragStart?.();
      }}
      onClick={onClick}
      className={cn(
        'h-auto justify-start gap-1.5 truncate rounded-md bg-background px-1.5 py-1 text-start text-xs text-foreground hover:bg-primary hover:text-primary-foreground',
        done && 'text-muted-foreground line-through',
        className,
      )}
    >
      {color && (
        <span
          aria-hidden
          className="size-2 shrink-0 rounded-full"
          style={{ backgroundColor: color }}
        />
      )}
      <span className="truncate">{children}</span>
    </Button>
  );
}

'use client';

import { Lightbulb } from 'lucide-react';
import { useEffect, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';

export type Insight = { value: string; title: string; body?: string };

/**
 * A bright card of findings that turn over by themselves (and by the bars at the bottom):
 * one big figure, a line about it and a short explanation.
 */
export function InsightCard({
  items,
  label = 'Öngörüler',
  interval = 7000,
  className,
}: {
  items: Insight[];
  label?: string;
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (items.length < 2) return;
    const id = setInterval(() => setI((n) => (n + 1) % items.length), interval);
    return () => clearInterval(id);
  }, [items.length, interval]);
  const it = items[i % Math.max(1, items.length)];
  return (
    <div
      className={cn(
        'relative flex min-h-[22rem] flex-col justify-between gap-6 overflow-hidden rounded-[2rem] p-6 text-white shadow-sm',
        className,
      )}
      style={{
        background:
          'linear-gradient(160deg, hsl(22 92% 62%) 0%, hsl(14 80% 70%) 22%, hsl(214 60% 52%) 58%, hsl(226 71% 24%) 100%)',
      }}
    >
      <span
        aria-hidden
        className="absolute -end-24 -top-32 size-60 rotate-[30deg] rounded-[3.5rem] border-[1.25rem] border-[hsl(30_100%_90%)]"
      />
      <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-[hsl(24_90%_72%)] px-3 py-1.5 text-sm font-medium text-white">
        <Lightbulb className="size-4" aria-hidden /> {label}
      </span>
      {it && (
        <div className="relative flex flex-col gap-3" aria-live="polite">
          <p className="text-6xl font-light tracking-tight tabular-nums sm:text-7xl">
            {it.value}
          </p>
          <p className="text-xl leading-snug font-semibold">{it.title}</p>
          {it.body && (
            <p className="text-sm leading-relaxed text-white">{it.body}</p>
          )}
        </div>
      )}
      {items.length > 1 && (
        <div className="relative flex gap-1.5">
          {items.map((x, k) => (
            <Button
              key={x.title}
              type="button"
              variant="ghost"
              aria-label={`${k + 1}. öngörü`}
              onClick={() => setI(k)}
              className={cn(
                'h-1 flex-1 rounded-full p-0 hover:bg-white',
                k === i ? 'bg-white' : 'bg-[hsl(214_40%_70%)]',
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

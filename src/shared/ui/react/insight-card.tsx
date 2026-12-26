'use client';

import { Lightbulb } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';

export type Insight = { value: string; title: string; body?: string };

/**
 * A bright card of findings that turn over by themselves (and by the bars at the bottom):
 * one big figure, a line about it and a short explanation. The bars at the bottom fill up
 * as each slide's time runs (paused while the pointer is over the card).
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
  const [paused, setPaused] = useState(false);
  const next = () => setI((n) => (n + 1) % items.length);
  const it = items[i % Math.max(1, items.length)];
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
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
        // A new slide's lines rise in one after another.
        <div
          key={i}
          className="relative flex flex-col gap-3"
          aria-live="polite"
        >
          <style>
            {
              '@keyframes nv-insight-in{from{opacity:0;transform:translateY(14px);filter:blur(4px)}to{opacity:1;transform:none;filter:none}}'
            }
          </style>
          <p
            className="text-6xl font-light tracking-tight tabular-nums sm:text-7xl"
            style={{
              animation: 'nv-insight-in 560ms cubic-bezier(.22,1,.36,1) both',
            }}
          >
            {it.value}
          </p>
          <p
            className="text-xl leading-snug font-semibold"
            style={{
              animation:
                'nv-insight-in 560ms cubic-bezier(.22,1,.36,1) 90ms both',
            }}
          >
            {it.title}
          </p>
          {it.body && (
            <p
              className="text-sm leading-relaxed text-white"
              style={{
                animation:
                  'nv-insight-in 560ms cubic-bezier(.22,1,.36,1) 180ms both',
              }}
            >
              {it.body}
            </p>
          )}
        </div>
      )}
      {items.length > 1 && (
        <div className="relative flex gap-1.5">
          <style>
            {'@keyframes nv-insight-fill{from{width:0}to{width:100%}}'}
          </style>
          {items.map((x, k) => (
            <Button
              key={x.title}
              type="button"
              variant="ghost"
              aria-label={`${k + 1}. öngörü`}
              aria-current={k === i ? 'true' : undefined}
              onClick={() => setI(k)}
              className="relative h-1 flex-1 overflow-hidden rounded-full bg-[hsl(214_40%_70%)] p-0 hover:bg-[hsl(214_40%_70%)]"
            >
              {/* Past slides full, the current one fills over `interval`, later ones empty. */}
              <span
                key={k === i ? `on-${i}` : 'off'}
                className="absolute inset-y-0 start-0 rounded-full bg-white"
                onAnimationEnd={k === i ? next : undefined}
                style={
                  k === i
                    ? {
                        animation: `nv-insight-fill ${interval}ms linear forwards`,
                        animationPlayState: paused ? 'paused' : 'running',
                      }
                    : { width: k < i ? '100%' : 0 }
                }
              />
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

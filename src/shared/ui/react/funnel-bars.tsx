'use client';

import { useState } from 'react';

import { hatch, TONES, type Tone } from '@/shared/lib/tones';
import { cn } from '@/shared/lib/utils';

export type FunnelStep = { label: string; value: number };

const fmt = (v: number) =>
  v >= 10_000
    ? `${(v / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}k`
    : v.toLocaleString('tr-TR');

/**
 * A funnel as stepped bars: one column per step with its label and count, hatched bars
 * joined by sloped shoulders; the `active` step is solid, and the hovered one is solid and
 * shows its conversion in a tooltip that closes when the pointer leaves.
 */
export function FunnelBars({
  steps,
  active: initial,
  tone = 'blue',
  className,
}: {
  steps: FunnelStep[];
  /** Step highlighted before any hover (default: the last one). */
  active?: number;
  tone?: Tone;
  className?: string;
}) {
  // The hovered step; the tooltip only shows while the pointer is over a step.
  const [hover, setActive] = useState<number | null>(null);
  const active = hover ?? initial ?? steps.length - 1;
  const max = Math.max(1, ...steps.map((s) => s.value));
  const t = TONES[tone];
  const top = (v: number) => 100 - (v / max) * 100;
  const cur = steps[active];
  const prev = steps[active - 1];
  const conv = prev && prev.value > 0 ? (cur.value / prev.value) * 100 : null;
  const first = steps[0]?.value ?? 0;

  return (
    <div
      className={cn('flex flex-col gap-4', className)}
      onMouseLeave={() => setActive(null)}
    >
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
        }}
      >
        {steps.map((s, i) => (
          <div
            key={s.label}
            onMouseEnter={() => setActive(i)}
            className={cn(
              'flex min-w-0 flex-col gap-1 border-s border-border px-3 pb-2',
              i === active ? 'text-foreground' : 'text-muted-foreground',
            )}
          >
            <span className="truncate text-xs sm:text-sm">{s.label}</span>
            <span className="text-xl font-medium tabular-nums sm:text-3xl">
              {fmt(s.value)}
            </span>
          </div>
        ))}
      </div>
      <div className="relative h-56">
        <div className="absolute inset-0 flex">
          {steps.map((s, i) => {
            const next = steps[i + 1];
            return (
              <div
                key={s.label}
                className="relative h-full flex-1 border-s border-border"
                onMouseEnter={() => setActive(i)}
              >
                <div
                  className="absolute start-0 bottom-0 w-[85%] rounded-t-md"
                  style={{
                    top: `${top(s.value)}%`,
                    background:
                      i === active
                        ? `linear-gradient(180deg, ${t.solid}, ${t.deep})`
                        : hatch(tone, 7),
                  }}
                />
                {next && (
                  <div
                    className="absolute end-0 bottom-0 w-[15%]"
                    style={{
                      top: `${top(s.value)}%`,
                      background: t.light,
                      clipPath: `polygon(0 0, 100% ${
                        ((top(next.value) - top(s.value)) /
                          Math.max(1, 100 - top(s.value))) *
                        100
                      }%, 100% 100%, 0 100%)`,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
        {cur && hover !== null && (
          <div
            className="pointer-events-none absolute top-2 z-10 rounded-full bg-card px-4 py-2 text-sm whitespace-nowrap shadow-md ring-1 ring-border"
            style={{
              left: `${Math.min(70, ((active + 0.4) / steps.length) * 100)}%`,
            }}
          >
            <b className="tabular-nums">{cur.value.toLocaleString('tr-TR')}</b>
            {conv !== null && (
              <>
                <span className="text-muted-foreground"> · Dönüşüm: </span>
                <b className="tabular-nums">%{conv.toFixed(0)}</b>
              </>
            )}
            {first > 0 && active > 0 && (
              <>
                <span className="text-muted-foreground"> · Baştan: </span>
                <b className="tabular-nums">
                  %{((cur.value / first) * 100).toFixed(1)}
                </b>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

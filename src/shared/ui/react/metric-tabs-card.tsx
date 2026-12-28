'use client';

import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/primitives/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/primitives/tabs';

import { AreaChart, type AreaPoint } from './area-chart';

export type Metric = {
  key: string;
  label: string;
  /** Already formatted headline value ("1.240", "%38"). */
  value: string;
  /**
   * Change versus the previous period: a ratio for counts (0.12 = +12 %), percentage points
   * for rates (0.04 = +4 pts). null when there is nothing to compare with.
   */
  delta: number | null;
  deltaKind: 'ratio' | 'points';
  /** For bounce rate: going down is good. */
  lowerIsBetter?: boolean;
  points: AreaPoint[];
  kind: 'number' | 'percent';
  unit: string;
};

function Delta({ metric }: { metric: Metric }) {
  const { delta, deltaKind, lowerIsBetter } = metric;
  if (delta === null) {
    return (
      <span className="text-xs text-muted-foreground">önceki dönem yok</span>
    );
  }
  const flat = Math.abs(delta) < 0.005;
  const up = delta > 0;
  const good = flat ? null : up !== Boolean(lowerIsBetter);
  const amount =
    deltaKind === 'points'
      ? `${Math.abs(Math.round(delta * 100))} puan`
      : `%${Math.abs(Math.round(delta * 100))}`;
  const Icon = flat ? Minus : up ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 rounded-lg px-1.5 py-0.5 text-xs font-semibold tabular-nums',
        good === null && 'bg-secondary text-muted-foreground',
        good === true && 'bg-primary text-primary-foreground',
        good === false && 'bg-destructive text-destructive-foreground',
      )}
    >
      <Icon className="size-3.5" aria-hidden />
      <span className="sr-only">
        {flat ? 'değişmedi' : up ? 'arttı:' : 'azaldı:'}
      </span>
      {flat ? '0' : amount}
    </span>
  );
}

/**
 * The analytics headline card: one tab per metric (label, value, change against the previous
 * period) and, below, the selected metric over time.
 */
export function MetricTabsCard({
  metrics,
  chartLabel,
}: {
  metrics: Metric[];
  /** Describes the time axis, e.g. "son 7 gün". */
  chartLabel: string;
}) {
  const [selected, setSelected] = useState(metrics[0]?.key ?? '');
  const current = metrics.find((m) => m.key === selected) ?? metrics[0];

  return (
    <Card className="gap-0 overflow-hidden rounded-[2rem] py-0 shadow-sm">
      <Tabs value={current?.key} onValueChange={setSelected} className="gap-0">
        <TabsList
          aria-label="Metrik"
          className={cn(
            'grid w-full grid-cols-1 gap-0 rounded-none border-b border-border bg-card p-0',
            metrics.length === 4
              ? 'sm:grid-cols-2 lg:grid-cols-4'
              : metrics.length === 1
                ? 'sm:grid-cols-1'
                : 'sm:grid-cols-3',
          )}
        >
          {metrics.map((m) => (
            <TabsTrigger
              key={m.key}
              value={m.key}
              className={cn(
                'relative flex h-auto flex-col items-start gap-1.5 rounded-none border-0 bg-card px-5 py-4 text-left hover:text-foreground',
                'border-border not-last:border-b sm:not-last:border-r sm:not-last:border-b-0',
                'data-[state=active]:border-border data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-none',
                'data-[state=active]:after:absolute data-[state=active]:after:inset-x-0 data-[state=active]:after:bottom-0 data-[state=active]:after:h-0.5 data-[state=active]:after:bg-primary',
              )}
            >
              <span className="text-xs font-normal text-muted-foreground">
                {m.label}
              </span>
              <span className="flex flex-wrap items-baseline gap-2.5">
                <span className="font-sans text-4xl leading-none font-medium tracking-tight text-foreground tabular-nums">
                  {m.value}
                </span>
                <Delta metric={m} />
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
        {metrics.map((m) => (
          <TabsContent
            key={m.key}
            value={m.key}
            className="mt-0 px-3 pt-5 pb-3 sm:px-5"
          >
            <AreaChart
              points={m.points}
              kind={m.kind}
              unit={m.unit}
              label={`${m.label}, ${chartLabel}`}
            />
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}

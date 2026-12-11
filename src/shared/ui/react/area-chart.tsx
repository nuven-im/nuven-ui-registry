'use client';

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

import { formatNumber, formatPercent } from '@/shared/lib/format';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/primitives/chart';

export type AreaPoint = {
  /** Short axis label ("12 Kas", "14:00"). */
  label: string;
  /** Longer label for the tooltip ("12 Kasım", "14:00–15:00"). */
  title?: string;
  /** null = no data for this point (the line breaks). */
  value: number | null;
};

/** One series over time (shadcn line chart) with a tooltip. */
export function AreaChart({
  points,
  kind = 'number',
  unit,
  label,
}: {
  points: AreaPoint[];
  kind?: 'number' | 'percent';
  /** e.g. "ziyaretçi" — the tooltip's series name. */
  unit: string;
  /** Accessible name of the chart. */
  label: string;
}) {
  const format = (v: number) =>
    kind === 'percent' ? formatPercent(v) : formatNumber(v);
  const config = {
    value: { label: unit, color: 'hsl(var(--chart-1))' },
  } satisfies ChartConfig;

  return (
    <ChartContainer
      config={config}
      className="aspect-auto h-64 w-full"
      role="img"
      aria-label={label}
    >
      <LineChart data={points} margin={{ left: -8, right: 12, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={32}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          width={48}
          allowDecimals={false}
          domain={kind === 'percent' ? [0, 1] : [0, 'auto']}
          tickFormatter={format}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelFormatter={(_, p) => {
                const pt = p?.[0]?.payload as AreaPoint | undefined;
                return pt?.title ?? pt?.label ?? '';
              }}
              formatter={(v) => (
                <span className="flex w-full justify-between gap-4">
                  <span className="text-muted-foreground">{unit}</span>
                  <span className="font-semibold tabular-nums">
                    {format(Number(v))}
                  </span>
                </span>
              )}
            />
          }
        />
        <Line
          dataKey="value"
          type="monotone"
          stroke="var(--color-value)"
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5 }}
          connectNulls={false}
        />
      </LineChart>
    </ChartContainer>
  );
}

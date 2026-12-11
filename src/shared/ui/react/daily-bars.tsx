'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import { formatNumber, shortDay } from '@/shared/lib/format';
import { cn } from '@/shared/lib/utils';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/primitives/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/primitives/chart';

/** Daily totals as a shadcn bar chart in a card. */
export function DailyBars({
  title,
  description,
  unit,
  points,
  summary = 'sum',
  className,
}: {
  className?: string;
  title: string;
  description?: string;
  /**
   * 'sum' for daily counts, 'last' for a running total (summing it would be meaningless),
   * 'none' when neither adds up (e.g. daily unique visitors).
   */
  summary?: 'sum' | 'last' | 'none';
  /** e.g. "yeni hesap" — the tooltip's series name. */
  unit: string;
  points: { day: string; value: number }[];
}) {
  const total =
    summary === 'last'
      ? (points.at(-1)?.value ?? 0)
      : points.reduce((s, p) => s + p.value, 0);
  const config = {
    value: { label: unit, color: 'hsl(var(--chart-1))' },
  } satisfies ChartConfig;

  return (
    <Card className={cn('gap-4 rounded-2xl', className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
        {summary !== 'none' && (
          <CardAction className="text-right">
            <span className="block text-xs text-muted-foreground">
              {summary === 'last' ? 'Şu an' : 'Toplam'}
            </span>
            <span className="text-2xl font-semibold tabular-nums">
              {formatNumber(total)}
            </span>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="aspect-auto h-48 w-full">
          <BarChart data={points} margin={{ left: -16, right: 4, top: 4 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
              tickFormatter={shortDay}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
              width={44}
              tickFormatter={(v: number) => formatNumber(v)}
            />
            <ChartTooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              content={
                <ChartTooltipContent
                  labelFormatter={(_, p) =>
                    shortDay(String(p?.[0]?.payload?.day ?? ''))
                  }
                />
              }
            />
            <Bar
              dataKey="value"
              fill="var(--color-value)"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

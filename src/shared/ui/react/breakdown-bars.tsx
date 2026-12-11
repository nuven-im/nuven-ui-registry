'use client';

import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts';

import { formatNumber } from '@/shared/lib/format';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/shared/ui/primitives/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/ui/primitives/chart';

/** Horizontal bars for a short categorical breakdown (shadcn bar chart). */
export function BreakdownBars({
  title,
  rows,
  unit,
}: {
  title: string;
  rows: { label: string; value: number }[];
  unit: string;
}) {
  const config = {
    value: { label: unit, color: 'hsl(var(--chart-1))' },
  } satisfies ChartConfig;
  return (
    <Card className="gap-4 rounded-2xl">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">Henüz veri yok.</p>
        ) : (
          <ChartContainer
            config={config}
            className="aspect-auto w-full"
            style={{ height: rows.length * 40 + 8 }}
          >
            <BarChart
              data={rows}
              layout="vertical"
              margin={{ left: 0, right: 40 }}
            >
              <YAxis
                dataKey="label"
                type="category"
                tickLine={false}
                axisLine={false}
                width={84}
              />
              <XAxis type="number" hide />
              <ChartTooltip
                cursor={{ fill: 'hsl(var(--muted))' }}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar
                dataKey="value"
                fill="var(--color-value)"
                radius={6}
                barSize={22}
              >
                <LabelList
                  dataKey="value"
                  position="right"
                  className="fill-foreground text-sm tabular-nums"
                  formatter={(v: unknown) => formatNumber(Number(v))}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  );
}

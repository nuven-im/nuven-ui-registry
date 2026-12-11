import Link from 'next/link';

import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/primitives/tabs';

type Item = { href: string; label: string; active: boolean; count?: number };

/**
 * A shadcn Tabs bar made of real links, so the choice lives in the URL and survives refresh
 * and sharing.
 */
export function SegmentedLinks({
  items,
  label,
  className,
}: {
  items: Item[];
  /** Accessible name for the group, e.g. "Zaman aralığı". */
  label: string;
  className?: string;
}) {
  const active = items.find((i) => i.active)?.href;
  return (
    <Tabs value={active} className={className}>
      <TabsList aria-label={label} className="h-auto max-w-full flex-wrap">
        {items.map((item) => (
          <TabsTrigger key={item.href} value={item.href} asChild>
            <Link href={item.href} scroll={false}>
              {item.label}
              {item.count !== undefined && item.count > 0 && (
                <span className="ml-1.5 rounded-full bg-muted px-1.5 text-xs text-muted-foreground tabular-nums">
                  {item.count}
                </span>
              )}
            </Link>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}

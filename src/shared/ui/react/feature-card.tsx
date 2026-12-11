import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';
import { Card } from '@/shared/ui/primitives/card';

/**
 * The panel's card for a product, service or section (plugin-card layout): a blue icon tile
 * top left, an optional badge top right, then title, text, any extra content and the action
 * at the bottom. Cards in a grid line up because the action is pushed to the bottom.
 */
export function FeatureCard({
  icon,
  badge,
  title,
  description,
  action,
  className,
  children,
}: {
  icon: ReactNode;
  badge?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Card className={cn('gap-0 rounded-2xl p-6 sm:p-7', className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground [&_svg]:size-7">
          {icon}
        </span>
        {badge}
      </div>
      <h2 className="mt-6 font-sans text-xl font-semibold tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {children && <div className="mt-5">{children}</div>}
      {action && (
        <div className="mt-auto flex flex-wrap gap-3 pt-6">{action}</div>
      )}
    </Card>
  );
}

import Link from 'next/link';

import { cn } from '@/shared/lib/utils';

type Props = {
  href: string;
  label: string;
  current?: boolean;
  /** `bar` for the desktop header, `menu` for the phone sheet. */
  variant?: 'bar' | 'menu';
};

/** A plain navigation link: quiet grey text that darkens on hover or when current. */
export function NavLink({ href, label, current, variant = 'bar' }: Props) {
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className={cn(
        'inline-flex items-center text-muted-foreground transition-colors duration-200 hover:text-foreground aria-[current=page]:text-foreground',
        variant === 'bar'
          ? 'h-10 rounded-lg px-4 text-sm font-medium tracking-tight hover:text-primary'
          : 'h-12 w-full border-b border-border text-xl font-semibold tracking-tight text-foreground',
      )}
    >
      {label}
    </Link>
  );
}

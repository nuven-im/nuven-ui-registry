import { cn } from '@/shared/lib/utils';

type Props = React.ComponentProps<'h2'> & {
  /** `display` for page titles, `title` for section titles. */
  size?: 'display' | 'title';
  /** Heading level to render (defaults to h2). */
  as?: 'h1' | 'h2' | 'h3';
};

/** Headline in the display face: large, tight, sentence case. */
export function Heading({
  size = 'title',
  as: Comp = 'h2',
  className,
  ...props
}: Props) {
  return (
    <Comp
      className={cn(
        'font-sans font-semibold text-balance text-foreground',
        size === 'display'
          ? 'text-5xl tracking-tight md:text-7xl'
          : 'text-3xl tracking-tight md:text-5xl',
        className,
      )}
      {...props}
    />
  );
}

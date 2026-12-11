import { cn } from '@/shared/lib/utils';

/** Rounded tile that holds a single icon, like a Settings row icon. */
export function IconTile({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground',
        className,
      )}
      {...props}
    />
  );
}

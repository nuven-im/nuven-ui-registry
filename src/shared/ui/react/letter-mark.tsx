import { cn } from '@/shared/lib/utils';

/** A colored rounded square with a name's first letter (a space, a project). */
export function LetterMark({
  name,
  color,
  className,
}: {
  name: string;
  color: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-5 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold text-white uppercase',
        className,
      )}
      style={{ backgroundColor: color }}
    >
      {name.slice(0, 1)}
    </span>
  );
}

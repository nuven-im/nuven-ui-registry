import { cn } from '@/shared/lib/utils';
import { Label } from '@/shared/ui/primitives/label';

/** Label, optional hint and the control below them — the frame of every form field. */
export function Field({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  /** Small grey line under the label. */
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    // The control sits at the bottom, so fields side by side line up even when only one
    // has a hint.
    <Label
      className={cn('flex h-full flex-col items-stretch gap-1.5', className)}
    >
      <span className="text-sm font-medium text-foreground">{label}</span>
      {hint && (
        <span className="-mt-1 text-xs text-muted-foreground">{hint}</span>
      )}
      <span className="mt-auto flex flex-col">{children}</span>
    </Label>
  );
}

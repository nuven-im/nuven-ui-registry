import { cn } from '@/shared/lib/utils';
import { Textarea } from '@/shared/ui/primitives/textarea';

import { Field } from './field';

type Props = React.ComponentProps<'textarea'> & {
  label: string;
  hint?: string;
  /** `bg-card` when the field sits on the gray page instead of a white card. */
  inputClassName?: string;
};

/** A labelled multi-line text input in the iOS Settings style. */
export function TextAreaField({
  label,
  hint,
  className,
  inputClassName,
  ...props
}: Props) {
  return (
    <Field label={label} hint={hint} className={className}>
      <Textarea
        className={cn('min-h-40 resize-y', inputClassName)}
        {...props}
      />
    </Field>
  );
}

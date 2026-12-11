import { Input } from '@/shared/ui/primitives/input';

import { Field } from './field';

type Props = Omit<React.ComponentProps<'input'>, 'size'> & {
  label: string;
  hint?: string;
  /** `bg-card` when the field sits on the gray page instead of a white card. */
  inputClassName?: string;
};

/** A labelled single-line text input in the iOS Settings style. */
export function TextField({
  label,
  hint,
  className,
  inputClassName,
  ...props
}: Props) {
  return (
    <Field label={label} hint={hint} className={className}>
      <Input size="lg" className={inputClassName} {...props} />
    </Field>
  );
}

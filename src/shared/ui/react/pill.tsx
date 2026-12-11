import { Badge } from '@/shared/ui/primitives/badge';

const VARIANT = {
  neutral: 'secondary',
  blue: 'default',
  green: 'default',
  orange: 'outline',
  red: 'destructive',
} as const;

/** A small rounded label (status, category, severity) — a shadcn Badge by tone. */
export function Pill({
  tone = 'neutral',
  ...props
}: React.ComponentProps<'span'> & { tone?: keyof typeof VARIANT }) {
  return <Badge variant={VARIANT[tone]} {...props} />;
}

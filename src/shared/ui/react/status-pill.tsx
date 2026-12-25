import { Pill } from '@/shared/ui/react/pill';

type Tone = 'neutral' | 'blue' | 'green' | 'orange' | 'red';

/** One status: its label and color. */
export type StatusDef = { label: string; tone: Tone };

/**
 * A status vocabulary, written once and used by every table, card and detail page that
 * shows it, so "Açık" is always orange and always spelled the same:
 *
 *   const TICKET = defineStatuses({ open: { label: 'Yanıt bekliyor', tone: 'orange' }, … });
 *   <StatusPill map={TICKET} status={t.status} />
 */
export const defineStatuses = <K extends string>(map: Record<K, StatusDef>) =>
  map;

/** The status's Pill; an unknown status shows as a grey pill with its raw key. */
export function StatusPill<K extends string>({
  map,
  status,
  className,
}: {
  map: Record<K, StatusDef>;
  status: K | (string & {});
  className?: string;
}) {
  const def = (map as Record<string, StatusDef | undefined>)[status];
  return (
    <Pill tone={def?.tone ?? 'neutral'} className={className}>
      {def?.label ?? status}
    </Pill>
  );
}

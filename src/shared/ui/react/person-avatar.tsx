import { cn } from '@/shared/lib/utils';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/shared/ui/primitives/avatar';

export type Person = {
  id?: string;
  name?: string;
  email?: string;
  avatar?: string;
};

/** A person's photo, or the first letter of their name on the primary color. */
export function PersonAvatar({
  person,
  className,
}: {
  person?: Person;
  className?: string;
}) {
  const label = person?.name || person?.email || '?';
  return (
    <Avatar className={cn('size-7', className)}>
      {person?.avatar ? <AvatarImage src={person.avatar} alt="" /> : null}
      <AvatarFallback className="bg-primary text-xs font-medium text-primary-foreground uppercase">
        {label.slice(0, 1)}
      </AvatarFallback>
    </Avatar>
  );
}

/** Overlapping faces, up to `max`, then "+n". */
export function AvatarStack({
  people,
  max = 3,
  className,
}: {
  people: Person[];
  max?: number;
  className?: string;
}) {
  return (
    <span className={cn('flex items-center -space-x-2', className)}>
      {people.slice(0, max).map((p, i) => (
        <PersonAvatar
          key={p.id ?? i}
          person={p}
          className="size-7 ring-2 ring-card"
        />
      ))}
      {people.length > max && (
        <span className="z-10 flex size-7 items-center justify-center rounded-full bg-background text-xs font-medium ring-2 ring-card">
          +{people.length - max}
        </span>
      )}
    </span>
  );
}

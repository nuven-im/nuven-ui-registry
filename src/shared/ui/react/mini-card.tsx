import type { ReactNode } from 'react';

/** A small card inside a product tile: icon, title and one line. */
export function MiniCard({
  icon,
  title,
  body,
}: {
  icon: ReactNode;
  title: ReactNode;
  body: ReactNode;
}) {
  return (
    <li className="flex flex-col gap-2 rounded-2xl bg-background p-5 text-start">
      <span
        aria-hidden
        className="mb-1 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground [&_svg]:size-5"
      >
        {icon}
      </span>
      <p className="text-lg font-semibold text-foreground">{title}</p>
      <p className="text-sm leading-snug text-muted-foreground">{body}</p>
    </li>
  );
}

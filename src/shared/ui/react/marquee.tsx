import { Sparkle } from 'lucide-react';

type Props = { items: string[] };

/** An endless strip of short phrases that scrolls sideways and pauses on hover. */
export function Marquee({ items }: Props) {
  const row = (hidden?: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 animate-marquee items-center gap-4 pr-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
    >
      {items.map((t) => (
        <li
          key={t}
          className="flex items-center gap-4 text-lg font-semibold whitespace-nowrap text-foreground md:text-xl"
        >
          <span className="rounded-full bg-card px-5 py-2.5">{t}</span>
          <Sparkle className="size-4 fill-primary text-primary" />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      dir="ltr"
      className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] py-2"
    >
      {row()}
      {row(true)}
    </div>
  );
}

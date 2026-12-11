import { Hash, LockKeyhole } from 'lucide-react';
import type { ReactNode } from 'react';

import { Container, Section } from '@/shared/ui/react/design-system';
import Image from 'next/image';

/**
 * An iPhone drawn in CSS: titanium edge, black bezel, Dynamic Island, side
 * buttons and a home indicator, with the app screen inside.
 */
function Phone({ src, className }: { src: string; className?: string }) {
  return (
    <div className={`@container absolute ${className ?? ''}`}>
      {/* side buttons */}
      <span className="absolute top-[16%] -left-[3px] h-[5%] w-[4px] rounded-l-sm bg-[#5d6169]" />
      <span className="absolute top-[24%] -left-[3px] h-[9%] w-[4px] rounded-l-sm bg-[#5d6169]" />
      <span className="absolute top-[35%] -left-[3px] h-[9%] w-[4px] rounded-l-sm bg-[#5d6169]" />
      <span className="absolute top-[27%] -right-[3px] h-[13%] w-[4px] rounded-r-sm bg-[#5d6169]" />
      {/* titanium frame */}
      <div className="rounded-[16cqw] bg-linear-to-br from-[#c9ccd2] via-[#6e727a] to-[#2b2d32] p-[1.4cqw] shadow-[0_30px_60px_-20px_rgb(11_20_48/0.55),0_12px_24px_-12px_rgb(11_20_48/0.4)]">
        {/* black bezel */}
        <div className="relative rounded-[15cqw] bg-black p-[3cqw]">
          <div className="relative aspect-[676/1469] overflow-hidden rounded-[12cqw] bg-background">
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 260px, 40vw"
              className="object-cover"
            />
            {/* Dynamic Island */}
            <span className="absolute top-[1.6%] left-1/2 z-20 flex h-[3.6%] w-[31%] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[5%]">
              <span className="size-[22%] rounded-full bg-[#1b2333] ring-1 ring-[#2c3a55]" />
            </span>
            {/* home indicator */}
            <span className="absolute bottom-[1.2%] left-1/2 z-20 h-[0.6%] w-[34%] -translate-x-1/2 rounded-full bg-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({
  icon,
  label,
  className,
}: {
  icon: ReactNode;
  label: string;
  className: string;
}) {
  return (
    <span
      className={`absolute z-30 flex items-center gap-2 rounded-full bg-card py-1.5 pr-3 pl-1.5 text-xs font-semibold whitespace-nowrap text-foreground shadow-xl sm:py-2 sm:pr-4 sm:pl-2 sm:text-sm ${className}`}
    >
      <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground [&_svg]:size-4">
        {icon}
      </span>
      {label}
    </span>
  );
}

/**
 * Home opening: copy on the left, three iPhones fanned out on the right (below
 * the copy on small screens), with two floating feature badges.
 */
export function PhonesHero({
  children,
  lang = 'tr',
  screens = ['groups.webp', 'chat.webp', 'chats.webp'],
  badges,
}: {
  children: ReactNode;
  /** Which language's app screens to show. */
  lang?: 'tr' | 'en';
  /** File names under /images/hero/<lang>/: left, right, centre phone. */
  screens?: [string, string, string];
  /** Two short feature labels floating over the phones. */
  badges?: [string, string];
}) {
  return (
    <Section className="overflow-hidden bg-background pt-8 pb-12 md:pt-28 lg:pb-20">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col items-start text-start">{children}</div>
        <div
          aria-hidden
          className="relative mx-auto aspect-[10/9] w-full max-w-[560px]"
        >
          <div className="absolute inset-[12%] rounded-full bg-primary blur-3xl" />
          <Phone
            src={`/images/hero/${lang}/${screens[0]}`}
            className="top-[10%] left-[2%] w-[35%] -rotate-6"
          />
          <Phone
            src={`/images/hero/${lang}/${screens[1]}`}
            className="top-[10%] right-[2%] w-[35%] rotate-6"
          />
          <Phone
            src={`/images/hero/${lang}/${screens[2]}`}
            className="top-0 left-1/2 z-10 w-[41%] -translate-x-1/2"
          />
          {badges && (
            <>
              <Badge
                icon={<Hash />}
                label={badges[0]}
                className="top-[18%] -right-[2%] md:-right-[6%]"
              />
              <Badge
                icon={<LockKeyhole />}
                label={badges[1]}
                className="bottom-[14%] -left-[2%] md:-left-[6%]"
              />
            </>
          )}
        </div>
      </Container>
    </Section>
  );
}

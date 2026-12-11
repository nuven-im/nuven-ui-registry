import { cn } from '@/shared/lib/utils';

type MarkProps = {
  /** Kept for call sites; the mark has no document-global ids. */
  uid?: string;
  className?: string;
  title?: string;
  /** On a blue tile: a white square with the blue ribbon. */
  inverted?: boolean;
};

/** The Nuven mark: the white "nu" ribbon with its dot on a blue rounded square. */
export function Mark({ className, title, inverted }: MarkProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      className={cn('block shrink-0', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect
        width="512"
        height="512"
        rx="115"
        className={inverted ? 'fill-primary-foreground' : 'fill-primary'}
      />
      <g transform="translate(95 141) scale(2.3)">
        <path
          d="M8 84 V40 A24 24 0 0 1 56 40 V60 A24 24 0 0 0 104 60 V16"
          fill="none"
          className={inverted ? 'stroke-primary' : 'stroke-primary-foreground'}
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="130"
          cy="82"
          r="10"
          className={inverted ? 'fill-primary' : 'fill-primary-foreground'}
        />
      </g>
    </svg>
  );
}

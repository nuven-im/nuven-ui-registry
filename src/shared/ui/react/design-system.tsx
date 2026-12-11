/**
 * Welcome to Craft DS this is the design system file for your project.
 * @file ds.tsx
 * @description Provides layout components for structuring pages and a design system for prose content.
 */

import { cn } from '@/shared/lib/utils';

/**
 * Props for layout components.
 *
 * @typedef {Object} DSProps
 * @property {string} [className] - Additional class names.
 * @property {React.ReactNode} [children] - Child elements to render.
 * @property {string} [id] - HTML id attribute.
 * @property {React.CSSProperties} [style] - Inline styles for the element.
 * @property {{ __html: string }} [dangerouslySetInnerHTML] - HTML content to set dangerously.
 * @property {string} [containerClassName] - Additional class names for inner container elements.
 * @property {boolean} [isArticle] - If true, renders the element as an article.
 * @property {boolean} [isSpaced] - If true, adds spacing between child elements.
 * @property {boolean} [suppressHydrationWarning] - If true, suppresses hydration warnings.
 */

/**
 * Section component to wrap content in a section element.
 * Default rhythm is the site's section spacing (--section-y); override it with `className` (e.g. `py-14`).
 * Every other prop (`aria-labelledby`, `data-*`, …) is passed through to the element.
 */
export const Section = ({
  className,
  flush,
  children,
  ...props
}: React.ComponentProps<'section'> & {
  /**
   * Continues the section above it: no top padding.
   */
  flush?: boolean;
}) => (
  <section
    data-flush={flush || undefined}
    className={cn(
      // Spacing is the site's: set --section-y (and --section-flush-y) in its globals.css.
      // Marketing sites stack sections like tiles (0.625rem); panels use the default.
      'relative py-(--section-y,clamp(4.5rem,10vw,8rem))',
      // The section above a flush one gives up most of its bottom padding.
      '[main>&:has(+section[data-flush])]:pb-(--section-flush-y,clamp(1.5rem,3vw,2.5rem))',
      flush && 'pt-0',
      className,
    )}
    {...props}
  >
    {children}
  </section>
);

/**
 * Container component to wrap content within a centered div with padding.
 */
export const Container = ({
  className,
  ...props
}: React.ComponentProps<'div'>) => (
  // Tailwind `container`, configured in globals.css: 1400px max, 20px / 32px gutters.
  <div className={cn('container', className)} {...props} />
);

/**
 * Nav component: a nav element with the centered container inside.
 */
export const Nav = ({
  children,
  className,
  containerClassName,
  ...props
}: React.ComponentProps<'nav'> & { containerClassName?: string }) => (
  <nav className={className} {...props}>
    <div className={cn('container', containerClassName)}>{children}</div>
  </nav>
);

/**
 * Layout component that renders the root HTML element with global settings.
 *
 * @param {DSProps} props - Component props.
 * @param {React.ReactNode} props.children - Child elements.
 * @param {string} [props.className] - Additional class names.
 * @param {React.CSSProperties} [props.style] - Inline styles.
 * @returns {JSX.Element} An HTML element wrapping the entire document.
 */

/**
 * Prose component to render formatted rich text content.
 * Can render as an article or a div based on the isArticle prop.
 *
 * @param {DSProps} props - Component props.
 * @param {React.ReactNode} props.children - Child elements.
 * @param {string} [props.className] - Additional class names.
 * @param {string} [props.id] - HTML id attribute.
 * @param {{ __html: string }} [props.dangerouslySetInnerHTML] - HTML content to be dangerously set.
 * @param {React.CSSProperties} [props.style] - Inline styles.
 * @param {boolean} [props.isArticle=false] - If true, renders as an article element.
 * @returns {JSX.Element} A div or article element containing styled rich text.
 */

/** Main component to wrap the primary content of the page. */
export const Main = ({ className, ...props }: React.ComponentProps<'main'>) => (
  <main className={cn(className)} {...props} />
);

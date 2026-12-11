'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { PlusIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '@/shared/lib/utils';

/**
 * shadcn/ui Accordion, themed for Nuven: hairline dividers, a round "+" that turns into "×"
 * and fills with neon while open.
 */
function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        'border-b border-border',
        className,
        'cursor-pointer disabled:cursor-not-allowed',
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'group flex flex-1 cursor-pointer items-center justify-between gap-6 rounded-lg py-[22px] text-left font-sans text-base font-semibold tracking-normal normal-case transition-colors outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 data-[state=open]:text-primary sm:text-xl',
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden
          className="flex size-7 shrink-0 items-center justify-center rounded-lg border-2 border-border transition-[transform,background-color,color,border-color] duration-300 ease-out group-hover:border-primary group-data-[state=open]:border-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground"
        >
          <PlusIcon
            className="size-3.5 transition-transform duration-300 ease-out group-data-[state=open]:rotate-45"
            strokeWidth={2}
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

/**
 * Closed panels stay in the server-rendered HTML (`forceMount`, hidden with CSS), so search
 * engines and answer engines still read every answer.
 */
function AccordionContent({
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof AccordionPrimitive.Content>,
  'forceMount'
>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      forceMount
      className="group/content text-muted-foreground"
      {...props}
    >
      {/* Height animates via grid rows 0fr/1fr on an inner layer (Radix zeroes the transition on Content while measuring). */}
      <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-data-[state=open]/content:grid-rows-[1fr] group-data-[state=open]/content:opacity-100 motion-reduce:transition-none">
        <div className="min-h-0 overflow-hidden">
          <div className={cn('pr-[52px] pb-6 leading-relaxed', className)}>
            {children}
          </div>
        </div>
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };

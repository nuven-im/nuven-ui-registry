'use client';

import { useRouter } from 'next/navigation';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/primitives/select';

type Option = { value: string; label: string; href: string };

/** A shadcn Select whose options are URLs: picking one navigates, so the filter lives in the URL. */
export function FilterSelect({
  label,
  value,
  options,
  className,
}: {
  label: string;
  value: string;
  options: Option[];
  className?: string;
}) {
  const router = useRouter();
  return (
    <Select
      value={value}
      onValueChange={(v) => {
        const o = options.find((x) => x.value === v);
        if (o) router.push(o.href, { scroll: false });
      }}
    >
      <SelectTrigger
        aria-label={label}
        className={className ?? 'h-10 w-44 bg-card'}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

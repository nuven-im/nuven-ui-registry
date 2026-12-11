'use client';

import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/shared/lib/utils';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/shared/ui/primitives/input-group';

/**
 * Every number in the panel: shadcn InputGroup with −/+ inside and no native spinners.
 * `value` null means empty (the placeholder shows, e.g. "Sınırsız"); the form gets `name`.
 */
export function NumberField({
  name,
  value,
  onChange,
  min = 0,
  max = 1_000_000,
  step = 1,
  placeholder,
  suffix,
  className,
  required,
  id,
}: {
  name: string;
  value: number | null;
  onChange: (v: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  /** A unit after the number: %, ay, kişi… */
  suffix?: string;
  className?: string;
  required?: boolean;
  id?: string;
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  return (
    <InputGroup className={cn('h-11', className)}>
      <InputGroupAddon align="inline-start">
        <InputGroupButton
          size="icon-sm"
          aria-label="Azalt"
          disabled={value === null || value <= min}
          onClick={() => onChange(value === null ? null : clamp(value - step))}
        >
          <Minus />
        </InputGroupButton>
      </InputGroupAddon>
      <InputGroupInput
        id={id}
        name={name}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={step}
        required={required}
        placeholder={placeholder}
        value={value ?? ''}
        onChange={(e) =>
          onChange(e.target.value === '' ? null : clamp(Number(e.target.value)))
        }
        className="[appearance:textfield] px-0 text-center font-medium tabular-nums [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      {suffix && (
        <InputGroupAddon align="inline-end" className="pe-0">
          <InputGroupText>{suffix}</InputGroupText>
        </InputGroupAddon>
      )}
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-sm"
          aria-label="Artır"
          disabled={value !== null && value >= max}
          onClick={() => onChange(clamp((value ?? min) + step))}
        >
          <Plus />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}

/** The same field holding its own value, for plain forms (server components, form actions). */
export function NumberInput({
  defaultValue = null,
  ...props
}: Omit<Parameters<typeof NumberField>[0], 'value' | 'onChange'> & {
  defaultValue?: number | null;
}) {
  const [value, setValue] = useState<number | null>(defaultValue);
  return <NumberField {...props} value={value} onChange={setValue} />;
}

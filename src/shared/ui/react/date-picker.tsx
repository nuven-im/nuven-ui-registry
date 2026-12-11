'use client';

import { CalendarDays, X } from 'lucide-react';
import { useState } from 'react';
import { tr } from 'react-day-picker/locale';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/primitives/button';
import { Calendar } from '@/shared/ui/primitives/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared/ui/primitives/popover';

/** YYYY-MM-DD in local time (what forms send). */
const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/**
 * A date field in the panel's input look: a grey pill that opens shadcn's calendar. Inside a
 * form it sends `name` as YYYY-MM-DD ('' when empty).
 */
export function DatePicker({
  name,
  placeholder = 'Tarih seç',
  fromToday = false,
  className,
}: {
  name: string;
  placeholder?: string;
  /** Days before today can't be picked. */
  fromToday?: boolean;
  className?: string;
}) {
  const [date, setDate] = useState<Date | undefined>();
  const [open, setOpen] = useState(false);
  const today = new Date(new Date().setHours(0, 0, 0, 0));
  return (
    <>
      <input type="hidden" name={name} value={date ? iso(date) : ''} />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className={cn(
              'h-11 w-full justify-start gap-2 rounded-full bg-background px-4 font-normal text-foreground hover:bg-background hover:text-foreground active:scale-100',
              !date && 'text-muted-foreground hover:text-muted-foreground',
              className,
            )}
          >
            <CalendarDays className="size-4" aria-hidden />
            <span className="flex-1 text-start">
              {date
                ? date.toLocaleDateString('tr-TR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : placeholder}
            </span>
            {date && (
              <span
                role="button"
                tabIndex={0}
                aria-label="Temizle"
                className="rounded-full p-0.5 hover:bg-muted"
                onClick={(e) => {
                  e.stopPropagation();
                  setDate(undefined);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.stopPropagation();
                    setDate(undefined);
                  }
                }}
              >
                <X className="size-4" aria-hidden />
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
          <Calendar
            mode="single"
            locale={tr}
            selected={date}
            defaultMonth={date}
            disabled={fromToday ? { before: today } : undefined}
            onSelect={(d) => {
              setDate(d);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
    </>
  );
}

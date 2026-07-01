import * as React from 'react';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { type DateRange } from 'react-day-picker';

import {
  Button,
  Calendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../kit';

export function DatePickerWithRange({
  children,
  onSelectDate,
}: {
  children?: React.ReactNode;
  onSelectDate?: (date: DateRange | undefined) => void;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [date, setDate] = React.useState<DateRange | undefined>();

  const handleSelectDate = (date: DateRange | undefined) => {
    setDate(date);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      onSelectDate?.(date);
    }
    setIsOpen(open);
  };

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        {children || (
          <Button
            variant="outline"
            className="justify-start px-2.5 font-normal">
            <CalendarIcon />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, 'LLL dd, y')} -{' '}
                  {format(date.to, 'LLL dd, y')}
                </>
              ) : (
                format(date.from, 'LLL dd, y')
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent className="max-w-full p-0" align="end">
        <Calendar
          mode="range"
          defaultMonth={date?.from}
          selected={date}
          onSelect={handleSelectDate}
        />
      </PopoverContent>
    </Popover>
  );
}

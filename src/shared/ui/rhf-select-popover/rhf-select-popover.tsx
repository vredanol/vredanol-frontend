import type { RHFSelectPopoverProps } from './rhf-select-popover.types';
import { Controller, useFormContext, type FieldValues } from 'react-hook-form';
import { useState } from 'react';
import { PopoverTrigger, Popover, PopoverContent, PopoverList } from '../kit';

export const RHFSelectPopover = <TFieldValues extends FieldValues, TValue>({
  name,
  label,
  options,
  disabled,
}: RHFSelectPopoverProps<TFieldValues, TValue>) => {
  const { control } = useFormContext<TFieldValues>();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selectedIndex = options.findIndex(
          (opt) => opt.value === field.value
        );

        const displayLabel =
          selectedIndex !== -1 ? options[selectedIndex].label : 'Выбрать';

        return (
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger
              disabled={disabled}
              className="bg-background flex flex-nowrap items-center justify-between gap-2 rounded-xl px-3 py-2 font-medium shadow-md disabled:opacity-50">
              <span>{label}</span>
              <span className="text-primary">{displayLabel}</span>
            </PopoverTrigger>

            <PopoverContent align="end">
              <PopoverList
                selectedIndex={selectedIndex}
                items={options.map((opt) => opt.label)}
                onItemSelect={(_, index) => {
                  field.onChange(options[index].value);
                  setIsOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        );
      }}
    />
  );
};

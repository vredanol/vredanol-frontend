import { DISEASES, DESEASES_FOR_SELECT } from '../../const';
import {
  ComboboxChipsInput,
  ComboboxContent,
  Combobox,
  ComboboxChips,
  ComboboxValue,
  ComboboxChip,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
  useComboboxAnchor,
} from '../kit';
import type { RHFDesesasesPickerProps } from './rhf-desesases-picker.types';
import { useFormContext, type FieldValues, Controller } from 'react-hook-form';
import { cn } from '../../lib/utils';

export const RHFDesesasesPicker = <T extends FieldValues>({
  name,
  disabled,
  className,
  ...props
}: RHFDesesasesPickerProps<T>) => {
  const { control } = useFormContext();
  const anchor = useComboboxAnchor();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selectedDiseases = (field.value ?? []) as number[];

        return (
          <Combobox
            items={DESEASES_FOR_SELECT}
            multiple
            value={selectedDiseases}
            onValueChange={field.onChange}
            disabled={disabled}
            {...props}>
            <ComboboxChips
              ref={anchor}
              className={cn({ 'opacity-50': disabled }, className)}>
              <ComboboxValue>
                {selectedDiseases.map((index) => (
                  <ComboboxChip key={index}>{DISEASES[index]}</ComboboxChip>
                ))}
              </ComboboxValue>
              <ComboboxChipsInput placeholder="Добавить" />
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
              <ComboboxEmpty>Заболеваний нет.</ComboboxEmpty>
              <ComboboxList>
                {(item) => (
                  <ComboboxItem key={item.value} value={item.value}>
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        );
      }}
    />
  );
};

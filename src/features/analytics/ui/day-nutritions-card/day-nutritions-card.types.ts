import type { ButtonProps } from '@/shared/ui/kit';
import type { Nutritions } from '@/shared/types';

export type DayNutritionsCardProps = Omit<ButtonProps, 'children'> & {
  nutritions: Nutritions;
  dateKey: string;
  isActive?: boolean;
};

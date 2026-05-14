import { Button } from '@/shared/ui/kit';
import type { DayNutritionsCardProps } from './day-nutritions-card.types';
import { cn } from '@/shared/lib/utils';
import type { Nutritions } from '@/shared/types';
import { NUTRITIONS_LABELS } from './day-nutritions-card.const';

export const DayNutritionsCard = ({
  className,
  dateKey,
  nutritions,
  isActive,
  ...props
}: DayNutritionsCardProps) => {
  const formattedDate = new Intl.DateTimeFormat('ru', {
    weekday: 'short',
  }).format(new Date(dateKey));

  return (
    <Button
      size="sm"
      variant="tab"
      className={cn(
        'block rounded-xl p-2.5',
        {
          'text-background bg-primary': isActive,
        },
        className
      )}
      {...props}>
      <h3 className="mb-1 text-xl font-semibold uppercase">{formattedDate}</h3>
      <div className="grid grid-cols-4 gap-2">
        {Object.entries(nutritions).map(([key, value]) => (
          <div key={key} className="flex flex-col items-center gap-1 text-xs">
            <div className="text-center text-xs">
              {NUTRITIONS_LABELS[key as keyof Nutritions]}
            </div>
            <div className="text-xs font-normal">{value}</div>
          </div>
        ))}
      </div>
    </Button>
  );
};

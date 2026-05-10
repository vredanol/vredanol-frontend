import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button, Skeleton } from '@/shared/ui/kit';
import { useDebounce } from '@/shared/hooks';
import { HealthTipCard } from '../health-tip-card';
import { useAddWaterMutation, useWaterQuery } from '../../api';
import type { WaterTipCardProps } from './water-tip-card.types';

export const WaterTipCard = ({ ...props }: WaterTipCardProps) => {
  const { data: water, isFetching } = useWaterQuery();
  const { mutate, isPending } = useAddWaterMutation();

  const [waterToAdd, setWatterToAdd] = useState<number>(0);
  const [localTotal, setLocalTotal] = useState<number | undefined>(undefined);

  const debouncedWaterToAdd = useDebounce(waterToAdd, 800);

  useEffect(() => {
    if (water !== undefined && waterToAdd === 0 && !isPending && !isFetching) {
      setLocalTotal(water.value);
    }
  }, [water, waterToAdd, isPending, isFetching]);

  useEffect(() => {
    if (debouncedWaterToAdd > 0) {
      mutate({ payload: debouncedWaterToAdd });
      setWatterToAdd(0);
    }
  }, [debouncedWaterToAdd, mutate]);

  const handleAddWater = () => {
    setWatterToAdd((prev) => prev + 100);
    setLocalTotal((prev) => {
      if (prev !== undefined) return prev + 100;
      if (water?.value !== undefined) return water.value + 100;
      return 100;
    });
  };

  const displayValue = localTotal !== undefined ? localTotal : water?.value;

  return (
    <HealthTipCard index={0} {...props}>
      <div className="mt-3 flex grow flex-col justify-between">
        {displayValue !== undefined ? (
          <span className="text-sm font-medium text-[#65aeff]">
            {displayValue} мл
          </span>
        ) : (
          <Skeleton className="h-5 w-18" />
        )}
        {displayValue !== undefined ? (
          <div className="z-1 flex items-center justify-between gap-2">
            <span className="text-background text-xs">Добавить 100 мл</span>
            <Button
              variant="white"
              size="icon-2sm"
              className="text-[#65AEFF]"
              onClick={handleAddWater}>
              <Plus className="stroke-3" />
            </Button>
          </div>
        ) : (
          <Skeleton className="h-6 w-full" />
        )}
      </div>
    </HealthTipCard>
  );
};

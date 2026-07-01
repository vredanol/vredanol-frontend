import { cn } from '@/shared/lib/utils';
import type { HealthTipsProps } from './health-tips.types';
import { DraggableCarousel } from '@/shared/ui';
import { HEALTH_TIPS, HealthTipCard, WaterTipCard } from '@/features/health';

export const HealthTips = ({ className, ...props }: HealthTipsProps) => {
  const randomIndexes = Array.from(
    { length: HEALTH_TIPS.length - 1 },
    (_, index) => index + 1
  )
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className={cn('', className)} {...props}>
      <h2 className="text-xl font-semibold">Советы на каждый день</h2>
      <DraggableCarousel
        carouselContentClassName="mb-2 mt-4"
        items={[0, ...randomIndexes]}
        renderItem={(item) =>
          item === 0 ? (
            <WaterTipCard />
          ) : (
            <HealthTipCard index={item} className="select-none" />
          )
        }
      />
    </div>
  );
};

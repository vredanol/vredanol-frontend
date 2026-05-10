import { cn } from '@/shared/lib/utils';
import type { HealthTipCardProps } from './health-tip-card.types';
import { HEALTH_TIPS } from '../../const';

export const HealthTipCard = ({
  index,
  className,
  children,
  ...props
}: HealthTipCardProps) => {
  const { description, imgSrc, title, titleCn } = HEALTH_TIPS[index];

  return (
    <div
      className={cn(
        'bg-background relative flex min-h-[173px] w-45 flex-col overflow-hidden rounded-xl p-4 shadow-md',
        titleCn,
        className
      )}
      {...props}>
      <img
        src={imgSrc}
        alt=""
        className="absolute bottom-0 left-0 h-auto w-full"
      />
      <div className="z-1 flex grow flex-col">
        <h3 className="text-xl leading-none font-medium">{title}</h3>
        <ul className="mt-3 flex flex-col gap-2">
          {description.map((item, index) => (
            <li key={index}>
              <p className="text-muted text-xs leading-[0.9]">{item}</p>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  );
};

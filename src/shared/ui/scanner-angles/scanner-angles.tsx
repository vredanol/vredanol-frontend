import { CameraAngle, Scan } from '../../assets/svg';
import type { ScannerAnglesProps } from './scanner-angles.types';
import { cn } from '../../lib/utils';

export const ScannerAngles = ({ highlighted }: ScannerAnglesProps) => {
  return (
    <>
      {Array.from({ length: 4 }, (_, index) => (
        <CameraAngle
          key={index}
          className={cn('text-background absolute size-10 transition-colors', {
            'top-5': index === 0 || index === 1,
            'bottom-5': index === 2 || index === 3,
            'left-5': index === 0 || index === 3,
            'right-5': index === 1 || index === 2,
            'text-primary': highlighted,
          })}
          style={{ transform: `rotate(${index * 90}deg)` }}
        />
      ))}

      <div
        className={cn(
          'border-background bg-background/30 absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-3 transition-colors',
          { 'border-primary bg-primary/30': highlighted }
        )}>
        <Scan className="size-10" />
      </div>
    </>
  );
};

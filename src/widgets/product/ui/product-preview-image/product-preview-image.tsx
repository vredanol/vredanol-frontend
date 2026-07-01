import { ImageWithFallback, BackButton } from '@/shared/ui';
import { Loader2 } from 'lucide-react';
import type { ProductPreviewImageProps } from './product-preview-image.types';
import { cn } from '@/shared/lib/utils';

export const ProductPreviewImage = ({
  image,
  name,
  className,
  onBack,
  ...props
}: ProductPreviewImageProps) => {
  return (
    <div
      className={cn(
        'bg-mistake/5 sticky top-0 -mb-6 h-[40dvh] w-full',
        className
      )}
      {...props}>
      <ImageWithFallback
        src={image}
        alt={name}
        className="h-full w-full object-cover object-center"
        wrapperClassName="h-full w-full"
        fallback={
          <Loader2 className="text-muted/40 absolute top-1/2 left-1/2 z-1 size-14 -translate-x-1/2 -translate-y-1/2 animate-spin" />
        }
      />
      <BackButton isX onClick={onBack} />
    </div>
  );
};

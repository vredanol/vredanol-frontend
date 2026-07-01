import { useState } from 'react';
import { cn } from '../../lib/utils';
import type { ImageWithFallbackProps } from './image-with-fallback.types';

export const ImageWithFallback = ({
  src,
  alt,
  className,
  wrapperClassName,
  fallback,
  ...props
}: ImageWithFallbackProps) => {
  const [isLoaded, setIsLoaded] = useState(!!src);

  return (
    <div className={cn('relative overflow-hidden', wrapperClassName)}>
      {!isLoaded && fallback}
      <img
        src={src}
        alt={alt}
        className={cn(
          'transition-opacity duration-500',
          isLoaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        onLoad={() => setIsLoaded(true)}
        {...props}
      />
    </div>
  );
};

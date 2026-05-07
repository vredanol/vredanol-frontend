import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type ImageWithFallbackProps = ComponentPropsWithoutRef<'img'> & {
  wrapperClassName?: string;
  fallback?: ReactNode;
};

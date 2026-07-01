import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

type BaseGeneralLayoutProps = {
  footer?: ReactNode;
  header?: ReactNode;
  className?: string;
  contentCn?: string;
  footerCn?: string;
  children?: ReactNode;
};

export type GeneralLayoutProps<T extends ElementType> =
  BaseGeneralLayoutProps & {
    as?: T;
  } & Omit<ComponentPropsWithoutRef<T>, keyof BaseGeneralLayoutProps>;

import type { Vitamin } from '@/entities/product';

export type VitaminsProps = React.HTMLAttributes<HTMLDivElement> & {
  items?: Vitamin[];
};

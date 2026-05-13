import type { ButtonProps } from '../kit';

export type TabItemsProps = React.HTMLAttributes<HTMLUListElement> & {
  items: { label: React.ReactNode; key: string }[];
  activeTabKey: string;
  onTabChange?: (key: string) => void;
};

export type TabItemProps = ButtonProps & {
  isActive: boolean;
};

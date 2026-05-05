export type TabItemsProps = React.HTMLAttributes<HTMLUListElement> & {
  items: { label: string; key: string }[];
  activeTabKey: string;
  onTabChange?: (key: string) => void;
};

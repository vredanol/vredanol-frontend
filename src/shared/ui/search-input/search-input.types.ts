export type SearchInputProps = React.ComponentProps<'input'> & {
  filtersSlot?: React.ReactNode;
  onIconClick?: () => void;
  wrapperClassName?: string;
  loading?: boolean;
};

export type ActionsPopoverProps = {
  actions: {
    title: string;
    cb: () => void;
  }[];
  ariaLabel?: string;
  className?: string;
  lastDestructive?: boolean;
};

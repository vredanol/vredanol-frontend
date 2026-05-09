export type CounterProps = React.HTMLAttributes<HTMLDivElement> & {
  onValueChange: (value: number) => void;
  value: number;
  step?: number;
  min?: number;
  max?: number;
  unitLabel?: string;
  disabled?: boolean;
};

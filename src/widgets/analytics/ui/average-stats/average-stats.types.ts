export type AverageStatsProps = React.HTMLAttributes<HTMLDivElement> & {
  date?: string;
  hazardRate: number | null;
  calories: number | null;
};

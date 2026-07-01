import type { PolicyItem } from '../../types';

export type PolicyDocumentProps = React.HTMLAttributes<HTMLDivElement> & {
  title: string;
  items: PolicyItem[];
};

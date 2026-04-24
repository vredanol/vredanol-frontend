import { Inbox } from 'lucide-react';
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from '../kit';
import type { NoDataProps } from './no-data.types';

export const NoData = ({
  title,
  description,
  className,
  ...props
}: NoDataProps) => {
  return (
    <Empty className={className} {...props}>
      <EmptyHeader>
        <EmptyMedia>
          <Inbox className="text-muted" />
        </EmptyMedia>
        {title && <EmptyTitle className="text-muted">{title}</EmptyTitle>}
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
    </Empty>
  );
};

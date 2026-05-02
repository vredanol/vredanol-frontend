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
  showIcon = true,
  ...props
}: NoDataProps) => {
  return (
    <Empty className={className} {...props}>
      <EmptyHeader>
        {showIcon && (
          <EmptyMedia>
            <Inbox className="text-muted" />
          </EmptyMedia>
        )}
        {title && <EmptyTitle className="text-muted">{title}</EmptyTitle>}
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
    </Empty>
  );
};

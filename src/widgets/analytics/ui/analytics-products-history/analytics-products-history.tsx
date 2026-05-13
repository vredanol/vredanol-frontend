import { cn } from '@/shared/lib/utils';
import type { AnalyticsProductsHistoryProps } from './analytics-products-history.types';
import {
  HistoryProductCard,
  ProductsHistoryGroup,
  useProductsHistoryActions,
  SkeletonProductsGroup,
} from '@/features/history';
import { Button } from '@/shared/ui/kit';
import { Tableware } from '@/shared/assets/svg';
import { useAnalytics } from '../../hooks';
import { ActionsPopover } from '@/shared/ui';

export const AnalyticsProductsHistory = ({
  className,
  ...props
}: AnalyticsProductsHistoryProps) => {
  const { productActions, groupActions } = useProductsHistoryActions();
  const { currentHistoryGroup } = useAnalytics();

  const mainAction = groupActions[0];

  return (
    <section
      {...props}
      className={cn('card rounded-b-[30px]! px-7! pb-6!', className)}>
      {currentHistoryGroup ? (
        <ProductsHistoryGroup
          title="История"
          titleCn="text-center grow pl-5"
          key={currentHistoryGroup.date}
          group={currentHistoryGroup}
          renderItem={(product) => (
            <HistoryProductCard product={product} actions={productActions} />
          )}
          renderGroupActions={() => (
            <ActionsPopover
              actions={groupActions.map((action) => ({
                title: action.title,
                cb: () => action.cb(currentHistoryGroup),
              }))}
              ariaLabel={`Действия с группой ${currentHistoryGroup.date}`}
              lastDestructive
            />
          )}
        />
      ) : (
        <SkeletonProductsGroup />
      )}

      <Button
        variant="primary"
        className="w-full"
        disabled={!currentHistoryGroup}
        onClick={() => {
          currentHistoryGroup && mainAction.cb(currentHistoryGroup);
        }}>
        <Tableware className="size-6" />
        {mainAction.title}
      </Button>
    </section>
  );
};

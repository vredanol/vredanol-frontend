// import styles from './history-product-card.module.css';
import { useState } from 'react';
import type { HistoryProductCardProps } from './history-product-card.types';
import type { AnyHistoryProduct } from '../../types';
import { cn } from '@/shared/lib/utils';
import { Button, Checkbox } from '@/shared/ui/kit';
import { PRODUCT_UNIT_SETTINGS } from '@/entities/product';
import { Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { Counter, InputTime, ActionsPopover } from '@/shared/ui';

export const HistoryProductCard = <T extends AnyHistoryProduct>({
  className,
  product,
  noLink,

  editable,
  onEdit,

  selectable,
  selected,
  onSelectChange,
  actions,

  ...props
}: HistoryProductCardProps<T>) => {
  const { id, image, name, calories, unit, value, scanId } = product;
  const isScan = 'scannedAt' in product;
  const date = !isScan ? product.consumedAt : product.scannedAt;

  const isExcluded = isScan && product.isExcluded;
  const addedAt = isScan && product.addedAt;

  const addedDate =
    addedAt &&
    Intl.DateTimeFormat('ru', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
    }).format(new Date(addedAt));

  const consumeTime = Intl.DateTimeFormat('ru', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));

  const [editValue, setEditValue] = useState<{
    value: number;
    time: string;
    consumedAt: string;
  }>({
    value,
    time: consumeTime,
    consumedAt: date,
  });

  const unitSettings = PRODUCT_UNIT_SETTINGS[unit];

  const handleChangeDate = (time: string) => {
    if (!time) {
      setEditValue({ ...editValue, time });
      return;
    }

    const [hours, minutes] = time.split(':').map(Number);
    const dateObj = new Date(editValue.consumedAt);
    dateObj.setHours(hours, minutes, 0, 0);
    const newDate = dateObj.toISOString();

    setEditValue({
      ...editValue,
      time,
      consumedAt: newDate,
    });

    onEdit?.({ value: editValue.value, consumedAt: newDate });
  };

  let statusText = { text: '', colorCn: '' };
  if (isExcluded) {
    statusText = {
      text: 'Исключен из рациона',
      colorCn: 'text-accent-destructive',
    };
  } else if (addedDate) {
    statusText = {
      text: `Добавлен в рацион ${addedDate}`,
      colorCn: 'text-primary',
    };
  }

  return (
    <div
      {...props}
      onClick={() => {
        if (selectable) {
          onSelectChange?.(!selected);
        }
      }}
      className={cn(
        'bg-background flex h-20 items-center justify-between gap-4 rounded-full pr-4 pl-5 shadow-md',
        selectable && 'cursor-pointer',
        className
      )}>
      <div className="flex min-w-0 items-center gap-4">
        <img
          src={image}
          alt={name}
          className="size-12 shrink-0 rounded-full shadow-md"
        />
        <div className="flex min-w-0 shrink flex-col">
          <div className="flex min-w-0 shrink gap-2">
            <h4 className="min-w-0 truncate">{name}</h4>
            {!editable && (
              <div className="whitespace-nowrap">{`${value} ${unitSettings.LABEL}`}</div>
            )}
          </div>
          {statusText.text && !editable && (
            <div className={cn('text-xs font-semibold', statusText.colorCn)}>
              {statusText.text}
            </div>
          )}
          <div className="text-muted flex gap-2.5 text-sm">
            <div>{calories} ккал</div>
            {editable ? (
              <InputTime
                value={editValue.time}
                onValueChange={handleChangeDate}
              />
            ) : (
              <div>{consumeTime}</div>
            )}
          </div>
          {editable && (
            <Counter
              step={unitSettings.COUNTER_STEP}
              value={editValue.value}
              onValueChange={(newValue) => {
                onEdit?.({ value: newValue, consumedAt: editValue.consumedAt });
                setEditValue({ ...editValue, value: newValue });
              }}
              max={unitSettings.COUNTER_MAX}
              min={unitSettings.COUNTER_MIN}>
              <Counter.Decrement />
              <Counter.Label>
                <Counter.Input />
                <div className="mr-1">{unitSettings.LABEL}</div>
              </Counter.Label>
              <Counter.Increment />
            </Counter>
          )}
        </div>
      </div>

      {!selectable ? (
        <div className="flex items-center gap-4">
          {!noLink && (
            <Button
              aria-label={`Подробнее о ${name}`}
              size="icon-2lg"
              variant="white-primary"
              className=""
              asChild>
              <Link
                to="/products/$productId"
                params={{
                  productId: String(id),
                }}
                search={{
                  scanId,
                }}>
                <ChevronRight className="size-10 translate-x-px" />
              </Link>
            </Button>
          )}

          {actions && (
            <ActionsPopover
              actions={actions.map((action) => ({
                title: action.title,
                cb: () => action.cb(product),
              }))}
              ariaLabel={`Действия с продуктом ${name}`}
              lastDestructive
            />
          )}
        </div>
      ) : (
        <Checkbox
          className="mr-5"
          checked={selected}
          onCheckedChange={() => onSelectChange?.(!selected)}
          onClick={(e) => e.stopPropagation()}
        />
      )}
    </div>
  );
};

// import styles from './history-product-card.module.css';
import { useState } from 'react';
import type { HistoryProductCardProps } from './history-product-card.types';
import { cn } from '@/shared/lib/utils';
import { Button, Checkbox } from '@/shared/ui/kit';
import { PRODUCT_DEGREE_SETTINGS } from '@/entities/product';
import { Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { Counter, InputTime, ActionsPopover } from '@/shared/ui';

export const HistoryProductCard = ({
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
}: HistoryProductCardProps) => {
  const { image, name, calories, degree, consumedAt, value } = product;

  const consumeTime = Intl.DateTimeFormat('ru', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(consumedAt));

  const [editValue, setEditValue] = useState<{
    value: number;
    time: string;
    consumedAt: string;
  }>({
    value,
    time: consumeTime,
    consumedAt,
  });

  const degreeSettings = PRODUCT_DEGREE_SETTINGS[degree];

  const handleChangeDate = (time: string) => {
    if (!time) {
      setEditValue({ ...editValue, time });
      return;
    }
    const [hours, minutes] = time.split(':').map(Number);
    const date = new Date(editValue.consumedAt);
    date.setHours(hours, minutes, 0, 0);
    const newConsumedAt = date.toISOString();

    setEditValue({
      ...editValue,
      time,
      consumedAt: newConsumedAt,
    });

    onEdit?.({ value: editValue.value, consumedAt: newConsumedAt });
  };

  return (
    <div
      {...props}
      onClick={(e) => {
        if (selectable) {
          onSelectChange?.(!selected);
        }
        props.onClick?.(e);
      }}
      className={cn(
        'bg-background flex h-20 items-center justify-between gap-4 rounded-full pr-4 pl-5 shadow-md',
        selectable && 'cursor-pointer',
        className
      )}>
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="size-12 shrink-0 rounded-full shadow-md"
        />
        <div>
          <div className="flex gap-2">
            <h4>{name}</h4>
            {!editable && <div>{`${value} ${degreeSettings.LABEL}`}</div>}
          </div>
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
              value={editValue.value}
              onValueChange={(newValue) => {
                onEdit?.({ value: newValue, consumedAt: editValue.consumedAt });
                setEditValue({ ...editValue, value: newValue });
              }}
              step={degreeSettings.COUNTER_STEP}
              min={degreeSettings.COUNTER_MIN}
              max={degreeSettings.COUNTER_MAX}
              degreeLabel={degreeSettings.LABEL}
            />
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
              className="shrink-0"
              asChild>
              <Link to="/">
                <ChevronRight className="size-10" />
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

import { PRODUCT_EXCLUDE_REASONS } from '@/entities/product';
import type { ExcludeProductDialogProps } from './exclude-product-dialog.types';
import { Button, toast, Separator } from '@/shared/ui/kit';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { useAddExcludedProductMutation } from '../../api';
import { Tableware } from '@/shared/assets/svg';
import { FeedbackDialog } from '@/shared/ui';
import { useActionDialog } from '@/shared/hooks';

export const ExcludeProductDialog = ({
  product,
  ...props
}: ExcludeProductDialogProps) => {
  const [reasonIndex, setReasonIndex] = useState<number | null>(null);

  const { isOpen, showResult, onOpenChange, onSuccess } = useActionDialog(() =>
    setReasonIndex(null)
  );

  const { mutateAsync: mutateAsyncAdd, isPending } =
    useAddExcludedProductMutation();

  const onSubmit = async () => {
    if (reasonIndex === null) return;
    try {
      await mutateAsyncAdd({ ...product, reason: reasonIndex });
      onSuccess();
    } catch (error) {
      toast.error('Ошибка удаления продукта');
    }
  };

  return (
    <FeedbackDialog
      {...props}
      open={isOpen}
      onOpenChange={onOpenChange}
      showResult={showResult}
      variant="destructive"
      trigger={
        <Button variant="destructive" className="w-full">
          Исключить из рациона
        </Button>
      }
      title={
        <>
          Вы действительно хотите{' '}
          <span className="text-destructive">заблокировать</span> этот продукт?
          <div className="text-muted mt-4 text-sm font-normal">
            Укажите причину
          </div>
        </>
      }
      description="Исключение продукта"
      successMessage="Продукт заблокирован"
      successIcon={<Tableware className="size-7" />}
      footer={
        <Button
          loading={isPending}
          disabled={reasonIndex === null || isPending}
          variant="destructive"
          className="w-full text-base"
          onClick={onSubmit}>
          Исключить из рациона
        </Button>
      }>
      {PRODUCT_EXCLUDE_REASONS.map((reason, index) => (
        <div key={reason}>
          {index !== 0 && <Separator className="bg-muted/10" />}
          <Button
            size="none"
            variant="ghost"
            onClick={() => setReasonIndex(index)}
            className="text-foreground flex w-full items-center justify-between gap-2 px-0 py-3 text-left text-base whitespace-normal">
            <span>{reason}</span>
            <span className="text-primary size-6 shrink-0">
              <Check
                className={cn('size-full opacity-0 transition-opacity', {
                  'opacity-100': reasonIndex === index,
                })}
              />
            </span>
          </Button>
        </div>
      ))}
    </FeedbackDialog>
  );
};

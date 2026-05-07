import { PRODUCT_EXCLUDE_REASONS } from '@/entities/product';
import type { ExcludeProductDialogProps } from './exclude-product-dialog.types';
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  toast,
  Separator,
} from '@/shared/ui/kit';
import { Check } from 'lucide-react';
import { useRef, useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { useAddExcludedProductMutation } from '../../api';
import { Tableware } from '@/shared/assets/svg';

export const ExcludeProductDialog = ({
  product,
  ...props
}: ExcludeProductDialogProps) => {
  const [reasonIndex, setReasonIndex] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);

  const { mutateAsync: mutateAsyncAdd, isPending } =
    useAddExcludedProductMutation();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onSubmit = async () => {
    if (reasonIndex === null) return;

    try {
      await mutateAsyncAdd({ ...product, reason: reasonIndex });
      setShowResult(true);
    } catch (error) {
      toast.error('Ошибка удаления продукта');
    }
  };

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);

    if (timerRef.current) clearTimeout(timerRef.current);

    if (!open) {
      timerRef.current = setTimeout(() => {
        setReasonIndex(null);
        setShowResult(false);
      }, 200);
    } else {
      setReasonIndex(null);
      setShowResult(false);
    }
  };

  return (
    <Dialog {...props} open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="destructive" className="w-full">
          Исключить из рациона
        </Button>
      </DialogTrigger>
      <DialogContent
        showCloseButton={!showResult}
        className={cn('bg-accent-background', {
          'bg-destructive': showResult,
        })}>
        {!showResult ? (
          <>
            <DialogHeader>
              <DialogTitle>
                Вы действительно хотите{' '}
                <span className="text-destructive">заблокировать</span> этот
                продукт?
              </DialogTitle>
              <div className="text-muted">Укажите причину</div>
            </DialogHeader>
            <DialogDescription className="sr-only">
              Исключение продукта
            </DialogDescription>
            <div className="max-h-[calc(100dvh-2rem-2rem-2rem-5rem-4.125rem)] min-w-0 overflow-y-auto pr-2">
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
                        className={cn(
                          'size-full opacity-0 transition-opacity',
                          {
                            'opacity-100': reasonIndex === index,
                          }
                        )}
                      />
                    </span>
                  </Button>
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button
                loading={isPending}
                disabled={reasonIndex === null || isPending}
                variant="destructive"
                className="w-full text-base"
                onClick={onSubmit}>
                Исключить из рациона
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogTitle className="sr-only">Продукт заблокирован</DialogTitle>
            <DialogDescription className="sr-only">
              Исключение продукта
            </DialogDescription>
            <div className="text-background flex flex-col items-center justify-center gap-2.5 py-7.5">
              <p className="text-base font-semibold">Продукт заблокирован</p>
              <Tableware className="size-7" />
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

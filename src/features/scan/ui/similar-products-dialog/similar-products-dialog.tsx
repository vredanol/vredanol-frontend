import type { ProductScanResult } from '@/entities/scan';
import { ProductCard } from '@/entities/product';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Button,
} from '@/shared/ui/kit';
import type { SimilarProductsDialogProps } from './similar-products-dialog.types';

export const SimilarProductsDialog = ({
  products,
  onClose,
  onRetry,
}: SimilarProductsDialogProps) => {
  const isOpen = products !== null && products.length > 0;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[80dvh] flex-col overflow-hidden">
        <DialogHeader>
          <DialogTitle>Похожие продукты</DialogTitle>
          <DialogDescription className="sr-only">
            Список похожих продуктов по фото
          </DialogDescription>
        </DialogHeader>
        <ul className="-mx-1 flex flex-col gap-3 overflow-y-auto px-1 pb-1">
          {products
            ?.filter((p): p is NonNullable<ProductScanResult> => p !== null)
            .map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
        </ul>
        <Button
          variant="black"
          onClick={onRetry}
          className="w-full shrink-0 text-base">
          Тут нет моего продукта
        </Button>
      </DialogContent>
    </Dialog>
  );
};

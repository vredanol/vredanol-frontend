import { cn } from '../../lib/utils';
import type { SearchInputProps } from './search-input.types';
import { Loader2, Search } from 'lucide-react';

export const SearchInput = ({
  className,
  onIconClick,
  wrapperClassName,
  filtersSlot,
  placeholder,
  loading,
  ...props
}: SearchInputProps) => {
  return (
    <div className={cn('relative', wrapperClassName)}>
      <input
        {...props}
        placeholder={placeholder || 'Поиск'}
        className={cn(
          'placeholder:text-muted bg-background w-full rounded-xl border-none py-3.5 pl-14 text-xl leading-[1.2] shadow-md outline-none',
          { 'pr-4': !filtersSlot },
          { 'pr-14': filtersSlot },
          className
        )}
      />
      <button
        className="text-primary absolute top-3.5 left-4 size-6"
        onClick={onIconClick}
        type="button">
        <Search className="size-full" />
      </button>
      <div className="text-primary absolute top-0 right-0 flex h-full w-14 items-center justify-center">
        {filtersSlot ||
          (loading && <Loader2 className="size-6 animate-spin" />)}
      </div>
    </div>
  );
};

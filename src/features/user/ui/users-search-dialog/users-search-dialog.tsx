import { UserCard, useSearchUsersQuery, UsersList } from '@/entities/user';
import { useDebounce } from '@/shared/hooks';
import { SearchInput } from '@/shared/ui';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTrigger,
  Button,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/kit';
import { Loader2, Plus } from 'lucide-react';
import { useState } from 'react';

export const UsersSearchDialog = () => {
  const [input, setInput] = useState('');

  const debouncedInput = useDebounce(input, 500);

  const {
    data: users,
    isLoading,
    isError,
    isFetching,
  } = useSearchUsersQuery({ name: debouncedInput });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="none"
          className="text-muted flex flex-col justify-center gap-2.5 hover:opacity-100!">
          <div className="bg-accent-background text-primary flex size-15 items-center justify-center rounded-full shadow-md">
            <Plus className="size-8" />
          </div>
          <span className="text-center text-xs font-semibold">
            Добавить
            <br />
            друга
          </span>
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-accent-background">
        <DialogHeader className="">
          <DialogTitle>Введите ID друга</DialogTitle>
          <SearchInput
            value={input}
            onChange={(e) => setInput(e.target.value)}
            filtersSlot={
              isFetching && <Loader2 className="size-6 animate-spin" />
            }
          />
        </DialogHeader>
        <DialogDescription className="sr-only">
          Список найденных пользователей
        </DialogDescription>
        <div className="h-[60vh] min-w-0 overflow-y-auto pr-2">
          <UsersList users={users} className="my-3" />
        </div>
      </DialogContent>
    </Dialog>
  );
};

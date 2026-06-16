import { LogOut } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { Button, toast } from '@/shared/ui/kit';
import { useLogoutMutation } from '../../api';
import type { LogoutButtonProps } from './logout-button.types';

export const LogoutButton = ({ className, ...props }: LogoutButtonProps) => {
  const { mutateAsync, isPending } = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await mutateAsync();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Ошибка при выходе');
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleLogout}
      className={cn(
        'text-muted top-safe-3 absolute right-4 left-auto',
        className
      )}
      loading={isPending}
      {...props}>
      <LogOut className="size-7" />
    </Button>
  );
};

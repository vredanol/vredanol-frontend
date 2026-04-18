import type { DefaultProps } from '@/shared/types';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './router';

export function QueryProvider({ children }: DefaultProps) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

import '@/shared/styles/index.css';
import { createRoot } from 'react-dom/client';
import { QueryProvider, RouterProvider } from '@/app/providers';
import { enableMocking } from '@/app/mocks';
import { Toaster } from './shared/ui/kit';

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <QueryProvider>
      <Toaster />
      <RouterProvider />
    </QueryProvider>
  );
});

import '@/shared/styles/index.css';
import { createRoot } from 'react-dom/client';
import { QueryProvider, RouterProvider } from '@/app/providers';
import { enableMocking } from '@/app/mocks';

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <QueryProvider>
      <RouterProvider />
    </QueryProvider>
  );
});

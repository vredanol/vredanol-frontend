import type { AuthViewProps } from './auth-view.types';
import { useAuthState } from '../../hooks';

export const AuthView = ({
  children,
  fallback = null,
  skeleton = null,
}: AuthViewProps) => {
  const { isAuth, isLoading } = useAuthState();

  if (isLoading) {
    return skeleton;
  }

  if (!isAuth) {
    return fallback;
  }

  return children;
};

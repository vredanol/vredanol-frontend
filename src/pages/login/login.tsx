import { AuthFooter, LoginForm } from '@/features/auth';
import { GeneralLayout } from '@/shared/ui';

export const Login = () => {
  return (
    <GeneralLayout
      className="relative"
      header={<h1 className="title">Вход</h1>}
      footer={<AuthFooter />}>
      <LoginForm />
    </GeneralLayout>
  );
};

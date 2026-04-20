import { GeneralLayout } from '@/shared/ui';
import { OauthLinks } from '@/features/auth';
import { LogoText } from '@/shared/assets/svg';
import { Button } from '@/shared/ui/kit';
import { Link } from '@tanstack/react-router';

export const Home = () => {
  return (
    <GeneralLayout
      footer={
        <div className="flex flex-col">
          <Button asChild variant="primary">
            <Link to="/register">Зарегистрироваться</Link>
          </Button>
          <Button asChild variant="outline" className="mt-5">
            <Link to="/login">Войти</Link>
          </Button>
          <OauthLinks className="mt-3" inverseTextColor />
        </div>
      }
      className="bg-[url('/images/bg.webp')] bg-cover bg-center bg-no-repeat">
      <div className="flex flex-1 flex-col items-center justify-center">
        <LogoText className="h-auto w-full" />
      </div>
    </GeneralLayout>
  );
};

import { FormProvider, useForm, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  type LoginInput,
  type LoginSchema,
  loginSchema,
  useLoginMutation,
} from '../../api';
import { RHFInput } from '@/shared/ui';
import { Button, toast } from '@/shared/ui/kit';
import { Link } from '@tanstack/react-router';
import { OauthLinks } from '../oauth-links/oauth-links';

export const LoginForm = () => {
  const methods = useForm<LoginInput>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: zodResolver(loginSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: true,
    shouldFocusError: true,
  });

  const { handleSubmit } = methods;
  const { mutateAsync, isPending } = useLoginMutation();

  const onSubmit = async (data: LoginSchema) => {
    try {
      await mutateAsync(data);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Ошибка при входе');
      }
    }
  };

  const onError = (errors: FieldErrors<LoginInput>) => {
    const errorMessages = Object.values(errors).map((error) => error.message);
    toast.error(errorMessages[0] || 'Ошибка валидации формы');
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit, onError)}>
        <div className="flex flex-col gap-4.5">
          <RHFInput<LoginInput>
            name="email"
            label="Почта"
            placeholder="Введите почту"
          />
          <div>
            <RHFInput<LoginInput>
              name="password"
              label="Пароль"
              type="password"
              placeholder="Введите пароль"
            />
            <div className="flex justify-end">
              <Button
                asChild
                variant="ghost"
                size="link"
                className="text-muted mt-2 underline">
                <Link to="/forgot-password">Забыли пароль?</Link>
              </Button>
            </div>
          </div>
        </div>
        <Button
          type="submit"
          variant="black"
          className="mt-11 w-full"
          loading={isPending}>
          Войти
        </Button>
      </form>
      <div className="mt-2 flex justify-center gap-1 text-sm">
        <span className="text-muted">Ещё нет аккаунта?</span>
        <Button asChild variant="ghost" size="link">
          <Link to="/register">Создать</Link>
        </Button>
      </div>
      <OauthLinks className="mt-5" />
    </FormProvider>
  );
};

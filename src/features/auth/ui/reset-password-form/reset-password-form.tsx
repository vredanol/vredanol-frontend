import { FormProvider, useForm, type FieldErrors } from 'react-hook-form';
import type { ResetPasswordFormProps } from './reset-password-form.types';
import { Button, toast } from '@/shared/ui/kit';
import { RHFInput } from '@/shared/ui';
import {
  type ResetPasswordRequest,
  resetPasswordSchema,
  usePasswordResetMutation,
} from '../../api';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';

export const ResetPasswordForm = () => {
  const methods = useForm<ResetPasswordRequest>({
    resolver: zodResolver(resetPasswordSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: false,
    shouldFocusError: true,
    defaultValues: {
      newPassword: '',
      confirmNewPassword: '',
    },
  });

  const { handleSubmit } = methods;

  const { mutateAsync: resetAsyncMutation, isPending } =
    usePasswordResetMutation();

  const navigate = useNavigate();

  const onFormSubmit = async (data: ResetPasswordRequest) => {
    try {
      await resetAsyncMutation(data);
      navigate({ to: '/profile' });
      toast.success('Пароль успешно изменен', { position: 'bottom' });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при отправке кода'
      );
    }
  };

  const onError = (errors: FieldErrors<ResetPasswordRequest>) => {
    const errorMessages = Object.values(errors).map((error) => error.message);
    toast.error(errorMessages[0] || 'Ошибка валидации формы');
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onFormSubmit, onError)}>
        <div className="flex flex-col gap-4.5">
          <RHFInput<ResetPasswordRequest>
            name="newPassword"
            type="password"
            label="Пароль"
            placeholder="Придумайте пароль"
          />
          <RHFInput<ResetPasswordRequest>
            name="confirmNewPassword"
            type="password"
            label="Пароль"
            placeholder="Повторите пароль"
          />
        </div>

        <Button
          variant="black"
          className="mt-10 w-full"
          type="submit"
          loading={isPending}>
          Подтвердить
        </Button>
      </form>
    </FormProvider>
  );
};

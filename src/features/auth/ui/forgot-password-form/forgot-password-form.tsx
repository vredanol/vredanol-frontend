import { FormProvider, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { forgotPasswordSchema, type ForgotPasswordRequest } from '../../api';
import { Button, toast } from '@/shared/ui/kit';
import { RHFInput } from '@/shared/ui';
import { useForgotPasswordMutation } from '../../api';
import type { ForgotPasswordFormProps } from './forgot-password-form.types';

export const ForgotPasswordForm = ({ onSubmit }: ForgotPasswordFormProps) => {
  const methods = useForm<ForgotPasswordRequest>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: false,
    shouldFocusError: true,
    defaultValues: {
      email: '',
    },
  });

  const { handleSubmit } = methods;

  const { mutateAsync, isPending } = useForgotPasswordMutation();

  const onFormSubmit = async (data: ForgotPasswordRequest) => {
    try {
      await mutateAsync(data);
      onSubmit(data.email);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при отправке кода'
      );
    }
  };

  const onError = (errors: FieldErrors<ForgotPasswordRequest>) => {
    const errorMessages = Object.values(errors).map((error) => error.message);
    toast.error(errorMessages[0] || 'Ошибка валидации формы');
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onFormSubmit, onError)}>
        <RHFInput
          name="email"
          label="Email"
          placeholder="Введите email для сброса пароля"
        />
        <Button
          className="mt-10 w-full"
          variant="black"
          type="submit"
          loading={isPending}>
          Отправить код
        </Button>
      </form>
    </FormProvider>
  );
};

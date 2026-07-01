import { FormProvider, useForm, type FieldErrors } from 'react-hook-form';
import type { PasswordVerifyCodeFormProps } from './password-verify-code-form.types';
import { Button, toast } from '@/shared/ui/kit';
import { RHFInputOTP } from '@/shared/ui';
import {
  passwordVerifyCodeSchema,
  usePasswordResendVerifyCodeMutation,
  usePasswordVerifyCodeMutation,
  type PasswordVerifyCodeRequest,
} from '../../api';
import { OTPTimer } from '../otp-timer';
import { OTP_LENGTH } from '../../const';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUserStore } from '@/entities/user';

export const PasswordVerifyCodeForm = ({
  onSubmit,
  isSendCodeError,
  onResend,
  email,
}: PasswordVerifyCodeFormProps) => {
  const { mutateAsync: resendAsyncMutation } =
    usePasswordResendVerifyCodeMutation();

  const user = useUserStore((state) => state.user);

  const methods = useForm<PasswordVerifyCodeRequest>({
    resolver: zodResolver(passwordVerifyCodeSchema),
    mode: 'onSubmit',
    criteriaMode: 'all',
    shouldUseNativeValidation: false,
    shouldUnregister: false,
    shouldFocusError: true,
    defaultValues: {
      otp: '',
    },
  });

  const { handleSubmit } = methods;

  const { mutateAsync: verifyAsyncMutation, isPending } =
    usePasswordVerifyCodeMutation();

  const onFormSubmit = async (data: PasswordVerifyCodeRequest) => {
    try {
      await verifyAsyncMutation(data);
      onSubmit();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при отправке кода'
      );
    }
  };

  const onError = (errors: FieldErrors<PasswordVerifyCodeRequest>) => {
    const errorMessages = Object.values(errors).map((error) => error.message);
    toast.error(errorMessages[0] || 'Ошибка валидации формы');
  };

  const handleResend = async () => {
    onResend?.();
    await resendAsyncMutation();
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onFormSubmit, onError)}>
        <p className="text-muted mb-3 text-center font-semibold">
          Код подтверждения был отправлен
          <br /> на Вашу почту {email || user?.email}
        </p>
        <RHFInputOTP<PasswordVerifyCodeRequest>
          name="otp"
          maxLength={OTP_LENGTH}
        />
        <div className="mt-3 flex justify-center">
          <OTPTimer
            resendMutation={handleResend}
            withoutCooldown={isSendCodeError}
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

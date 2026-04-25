import { BackButton, GeneralLayout } from '@/shared/ui';
import {
  AuthFooter,
  PasswordVerifyCodeForm,
  ResetPasswordForm,
  useForgotPasswordMutation,
} from '@/features/auth';
import { useSteps } from '@/shared/hooks';
import { CHANGE_PASSWORD_STEPS_COUNT } from './change-password.const';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { toast } from '@/shared/ui/kit';
import { useUserStore } from '@/entities/user';
import { useEffect } from 'react';

export const ChangePassword = () => {
  const navigate = useNavigate();

  const { step = 0 } = useSearch({
    from: '/_protected/profile/change-password',
  });

  const { nextStep, prevStep } = useSteps({
    current: step,
    max: CHANGE_PASSWORD_STEPS_COUNT,
    onChange: (newStep) => {
      navigate({
        to: '/profile/change-password',
        search: (prev) => ({ ...prev, step: newStep }),
        replace: true,
      });
    },
  });

  const user = useUserStore((store) => store.user);

  const {
    mutateAsync: sendCodeMutateAsync,
    isError: isSendCodeError,
    reset: resetForgotMutation,
  } = useForgotPasswordMutation();

  useEffect(() => {
    sendCode();
  }, [user, sendCodeMutateAsync, step]);

  const sendCode = async () => {
    if (step !== 0) return;

    try {
      if (!user) {
        throw new Error('Не удалось получить данные о пользователе');
      }
      await sendCodeMutateAsync({ email: user.email });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Ошибка при отправке кода'
      );
    }
  };

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title px-5">
            Смена
            <br />
            пароля
          </h1>
          <BackButton onClick={step !== 0 ? prevStep : undefined} />
        </>
      }
      footer={<AuthFooter />}>
      {step === 0 && (
        <PasswordVerifyCodeForm
          onSubmit={nextStep}
          isSendCodeError={isSendCodeError}
          onResend={resetForgotMutation}
        />
      )}
      {step === 1 && <ResetPasswordForm />}
    </GeneralLayout>
  );
};

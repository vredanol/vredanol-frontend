import { BackButton, GeneralLayout } from '@/shared/ui';
import {
  AuthFooter,
  ForgotPasswordForm,
  PasswordVerifyCodeForm,
  ResetPasswordForm,
} from '@/features/auth';
import { useSteps } from '@/shared/hooks';
import { FORGOT_PASSWORD_STEPS } from './forgot-password.const';
import { useNavigate, useSearch } from '@tanstack/react-router';

export const ForgotPassword = () => {
  const { step = 0 } = useSearch({ from: '/_auth/login/forgot-password' });

  const navigate = useNavigate();

  const { nextStep, prevStep } = useSteps({
    current: step,
    max: FORGOT_PASSWORD_STEPS.length - 1,
    onChange: (newStep) => {
      navigate({
        to: '/login/forgot-password',
        search: (prev) => ({ ...prev, step: newStep }),
        replace: true,
      });
    },
  });

  const { title } = FORGOT_PASSWORD_STEPS[step];

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title px-5">{title}</h1>
          <BackButton onClick={step !== 0 ? prevStep : undefined} />
        </>
      }
      footer={<AuthFooter />}>
      {step === 0 && <ForgotPasswordForm onSubmit={nextStep} />}
      {step === 1 && <PasswordVerifyCodeForm onSubmit={nextStep} />}
      {step === 2 && <ResetPasswordForm />}
    </GeneralLayout>
  );
};

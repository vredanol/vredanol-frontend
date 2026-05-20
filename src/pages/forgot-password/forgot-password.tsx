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
import { useState } from 'react';

export const ForgotPassword = () => {
  const { step = 0 } = useSearch({ from: '/_auth/login/forgot-password' });
  const [email, setEmail] = useState<string>('');

  const navigate = useNavigate();

  const { nextStep } = useSteps({
    current: step,
    max: FORGOT_PASSWORD_STEPS.length - 1,
    onChange: (newStep) => {
      navigate({
        to: '/login/forgot-password',
        search: (prev) => ({ ...prev, step: newStep }),
      });
    },
  });

  const { title } = FORGOT_PASSWORD_STEPS[step];

  return (
    <GeneralLayout
      header={
        <>
          <h1 className="title px-7">{title}</h1>
          <BackButton />
        </>
      }
      footer={<AuthFooter />}>
      {step === 0 && (
        <ForgotPasswordForm
          onSubmit={(email) => {
            setEmail(email);
            nextStep();
          }}
        />
      )}
      {step === 1 && (
        <PasswordVerifyCodeForm onSubmit={nextStep} email={email} />
      )}
      {step === 2 && <ResetPasswordForm />}
    </GeneralLayout>
  );
};

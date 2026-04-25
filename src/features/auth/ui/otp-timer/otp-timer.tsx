import { useEffect, useState } from 'react';
import type { OTPTimerProps } from './otp-timer.types';
import { Button, toast } from '@/shared/ui/kit';
import { OTP_RESEND_FREQUENCY } from '../../const';
import { cn } from '@/shared/lib/utils';

export const OTPTimer = ({
  resendMutation,
  withoutCooldown,
}: OTPTimerProps) => {
  const [timer, setTimer] = useState(OTP_RESEND_FREQUENCY);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setIsResendDisabled(false);
    }
  }, [timer]);

  const handleResend = async () => {
    setTimer(OTP_RESEND_FREQUENCY);
    setIsResendDisabled(true);

    try {
      await resendMutation();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Ошибка при входе');
      setTimer(0);
      setIsResendDisabled(false);
    }
  };

  const isDisabled = isResendDisabled && !withoutCooldown;

  return (
    <Button
      variant="ghost"
      size="link"
      className={cn('text-base font-medium', {
        'text-foreground': isDisabled,
      })}
      onClick={handleResend}
      disabled={isDisabled}>
      {isDisabled
        ? `Отправить код повторно через ${timer} сек`
        : 'Отправить код повторно'}
    </Button>
  );
};

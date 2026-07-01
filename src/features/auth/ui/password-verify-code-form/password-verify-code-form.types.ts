export type PasswordVerifyCodeFormProps = {
  onSubmit: () => void;
  isSendCodeError?: boolean;
  onResend?: () => void;
  email?: string;
};

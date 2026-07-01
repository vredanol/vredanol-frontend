export type OTPTimerProps = {
  resendMutation: () => Promise<unknown>;
  withoutCooldown?: boolean;
};

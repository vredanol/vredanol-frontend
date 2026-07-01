export const useSteps = ({
  current,
  max,
  onChange,
}: {
  current: number;
  max: number;
  onChange: (newStep: number) => void;
}) => {
  const safeStep = Math.max(0, Math.min(current, max));

  const setStep = (value: number | ((prev: number) => number)) => {
    const nextValue = typeof value === 'function' ? value(safeStep) : value;
    onChange(Math.max(0, Math.min(nextValue, max)));
  };

  return {
    step: safeStep,
    setStep,
    nextStep: () => setStep((prev) => prev + 1),
    prevStep: () => setStep((prev) => prev - 1),
    isLastStep: safeStep === max,
  };
};

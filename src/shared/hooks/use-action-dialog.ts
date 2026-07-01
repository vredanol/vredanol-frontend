import { useState, useRef, useCallback, useEffect } from 'react';

export const useActionDialog = (onClose?: () => void) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const onOpenChange = useCallback(
    (open: boolean) => {
      setIsOpen(open);
      if (timerRef.current) clearTimeout(timerRef.current);

      if (!open) {
        timerRef.current = setTimeout(() => {
          setShowResult(false);
          onClose?.();
        }, 200);
      } else {
        setShowResult(false);
        onClose?.();
      }
    },
    [onClose]
  );

  const onSuccess = useCallback(() => {
    setShowResult(true);
  }, []);

  return { isOpen, showResult, onOpenChange, onSuccess };
};

import { useState } from 'react';
import { Camera } from '@capacitor/camera';
import { toast } from '@/shared/ui/kit';

export const usePhotoPicker = ({
  onSuccess,
  onBeforeStart,
}: {
  onSuccess: (file: File) => void;
  onBeforeStart?: () => void;
}) => {
  const [fileLoading, setFileLoading] = useState(false);

  const startPickFile = async () => {
    if (fileLoading) return;
    try {
      onBeforeStart?.();

      const result = await Camera.takePhoto({
        quality: 90,
        editable: 'external',
        includeMetadata: true,
      });

      if (!result.webPath) return;

      setFileLoading(true);
      const response = await fetch(result.webPath);
      const blob = await response.blob();

      const extension = blob.type.split('/')[1] || 'jpg';

      const file = new File([blob], `photo_${Date.now()}.${extension}`, {
        type: blob.type,
      });

      onSuccess(file);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Выбор отменен или произошла ошибка'
      );
    } finally {
      setFileLoading(false);
    }
  };

  return { startPickFile, fileLoading };
};

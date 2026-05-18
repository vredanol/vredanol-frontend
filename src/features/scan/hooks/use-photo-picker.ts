import { useState } from 'react';
import { Camera } from '@capacitor/camera';

export const usePhotoPicker = ({
  onSuccess,
  onBeforeStart,
  onError,
}: {
  onSuccess: (file: File) => void;
  onBeforeStart?: () => void;
  onError?: () => void;
}) => {
  const [fileLoading, setFileLoading] = useState(false);

  const startPickFile = async () => {
    if (fileLoading) return;
    try {
      onBeforeStart?.();

      const result = await Camera.takePhoto({
        quality: 90,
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
    } catch {
      onError?.();
    } finally {
      setFileLoading(false);
    }
  };

  return { startPickFile, fileLoading };
};

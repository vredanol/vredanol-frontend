import { useEffect } from 'react';
import { OAUTH_SCHEME } from '../../const';
import type { OauthBridgeProps } from './oauth-bridge.types';

export const OauthBridge = ({ nativePath, code }: OauthBridgeProps) => {
  useEffect(() => {
    if (code) {
      window.location.href = `${OAUTH_SCHEME}://${nativePath}?code=${code}`;
    }
  }, [code, nativePath]);

  return null;
};

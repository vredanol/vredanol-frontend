import { cn } from '@/shared/lib/utils';
import { OAUTH_LINKS } from './oauth-links.const';
import type { OauthLinksProps } from './oauth-links.types';
import { Separator } from '@/shared/ui/kit';
import type { OauthType } from '../../types';
import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';
import { SITE_URL } from '@/shared/const';

export const OauthLinks = ({ inverseTextColor, ...props }: OauthLinksProps) => {
  console.log('ENV', import.meta.env.VITE_YA_OAUTH_URL);

  const oauthLogin = async (_type: OauthType) => {
    const baseOauthURL = import.meta.env.VITE_YA_OAUTH_URL;

    const redirectUri = encodeURIComponent(`${SITE_URL}/ya-oauth`);
    const oauthUrl = `${baseOauthURL}&redirect_uri=${redirectUri}`;

    if (Capacitor.isNativePlatform()) {
      await Browser.open({ url: oauthUrl });
    } else {
      window.location.href = oauthUrl;
    }
  };

  const textSeparator = (
    <Separator
      className={cn(
        'bg-foreground flex-1',
        inverseTextColor && 'bg-background'
      )}
    />
  );

  return (
    <div {...props}>
      <div className="flex items-center gap-2">
        {textSeparator}
        <span
          className={cn(
            'text-foreground leading-normal',
            inverseTextColor && 'text-background'
          )}>
          Войти с помощью
        </span>
        {textSeparator}
      </div>
      <ul className="mt-3 flex justify-center gap-2">
        {OAUTH_LINKS.map(({ label, iconSrc, type }) => (
          <li key={label}>
            <button
              onClick={() => oauthLogin(type)}
              className="size-10 rounded-full"
              aria-label={label}>
              <img src={iconSrc} alt={label} className="size-full" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

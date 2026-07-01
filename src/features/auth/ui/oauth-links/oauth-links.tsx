import { cn } from '@/shared/lib/utils';
import { OAUTH_LINKS, OAUTH_URLS } from './oauth-links.const';
import type { OauthLinksProps } from './oauth-links.types';
import { Separator } from '@/shared/ui/kit';
import type { OauthType } from '../../types';
import { openOauthUrl } from '../../lib';

export const OauthLinks = ({ inverseTextColor, ...props }: OauthLinksProps) => {
  const oauthLogin = (type: OauthType) => openOauthUrl(OAUTH_URLS[type]);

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

import { OAUTH_LINKS } from './oauth-links.const';
import type { OauthLinksProps } from './oauth-links.types';
import { Separator } from '@/shared/ui/kit';

export const OauthLinks = ({ ...props }: OauthLinksProps) => {
  return (
    <div {...props}>
      <div className="flex items-center gap-2">
        <Separator className="bg-background flex-1" />
        <span className="text-background leading-normal">Войти с помощью</span>
        <Separator className="bg-background flex-1" />
      </div>
      <ul className="mt-3 flex justify-center gap-2">
        {OAUTH_LINKS.map(({ label, iconSrc }) => (
          <li key={label}>
            <button
              type="button"
              className="size-10 rounded-full"
              aria-label={label}
              onClick={() => {}}>
              <img src={iconSrc} alt={label} className="size-full" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

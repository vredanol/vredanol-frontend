import { cn } from '@/shared/lib/utils';
import { OAUTH_LINKS } from './oauth-links.const';
import type { OauthLinksProps } from './oauth-links.types';
import { Separator } from '@/shared/ui/kit';

export const OauthLinks = ({ inverseTextColor, ...props }: OauthLinksProps) => {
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

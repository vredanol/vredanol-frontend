import { NavBarCutout, Scan } from '@/shared/assets/svg';
import type { NavBarProps } from './nav-bar.types';
import { Button } from '@/shared/ui/kit';
import { Link, useLocation } from '@tanstack/react-router';
import { Clock, User, History } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

const NAV_ITEMS = [
  {
    title: 'Профиль',
    icon: <User />,
    href: '/profile',
  },
  {
    title: 'Аналитика',
    icon: <Clock />,
    href: '/analytics',
  },
  {
    title: 'История',
    icon: <History />,
    href: '/history',
  },
] as const;

export const NavBar = ({ className, ...props }: NavBarProps) => {
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <nav {...props} className={cn('flex h-20.5 gap-3', className)}>
      <Button
        asChild
        variant="primary"
        size="icon-xxl"
        aria-selected={isActive('/scan')}
        aria-label={'Сканирование'}
        className={cn('shadow-md', {
          'bg-background text-primary': isActive('/scan'),
        })}>
        <Link to="/scan">
          <Scan className="size-11" />
        </Link>
      </Button>

      <div className="bg-background relative h-full grow rounded-r-full drop-shadow-md">
        <NavBarCutout className="absolute top-0 -left-4.5" />
        <ul className="flex h-full w-full flex-1 grow items-center justify-between gap-2 pr-6 pl-2">
          {NAV_ITEMS.map(({ title, href, icon }) => (
            <li key={title} className="relative h-full">
              <Link
                aria-selected={isActive(href)}
                aria-label={title}
                to={href}
                className={cn(
                  'text-primary flex h-full flex-col items-center justify-center gap-1.5 rounded-full transition-colors',
                  {
                    'hover:text-primary/85': !isActive(href),
                  }
                )}>
                {icon}
                <span className="text-sm font-semibold max-[352px]:hidden">
                  {title}
                </span>
              </Link>
              <div
                className={cn(
                  'bg-primary absolute top-0 left-1/2 h-0.5 w-10 -translate-x-1/2 rounded-b-full',
                  {
                    hidden: !isActive(href),
                  }
                )}
              />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

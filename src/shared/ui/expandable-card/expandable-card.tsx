import { useState, useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { ExpandableCardProps } from './expandable-card.types';

export const ExpandableCard = ({
  title,
  description,
  className,
  icon,
  ...props
}: ExpandableCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();

  const toggle = () => setIsExpanded((prev) => !prev);

  return (
    <div
      className={cn(
        'card cursor-pointer gap-0 px-7 transition-all duration-300',
        className
      )}
      onClick={toggle}
      aria-expanded={isExpanded}
      aria-controls={contentId}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
      {...props}>
      <div className="flex items-center justify-between gap-4">
        <h3 className="flex min-w-0 items-center gap-2 text-lg font-semibold">
          {icon && <span className="shrink-0">{icon}</span>}
          {title && <span className="truncate">{title}</span>}
        </h3>
        <ChevronDown
          className={cn(
            'text-primary size-7 shrink-0 transition-transform duration-300',
            isExpanded && 'rotate-180'
          )}
        />
      </div>
      <div
        id={contentId}
        className={cn(
          'grid transition-all duration-300 ease-in-out',
          isExpanded
            ? 'mt-5 grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        )}>
        <div className="overflow-hidden">
          <p className="text-muted text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};

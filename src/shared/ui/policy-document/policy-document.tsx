import { cn } from '../../lib/utils';
import type { PolicyItem } from '../../types';
import type { PolicyDocumentProps } from './policy-document.types';

export const PolicyList = ({ items }: { items: PolicyItem[] }) => (
  <ul className="max-desktop:text-xs flex flex-col gap-2 px-2">
    {items.map((i, idx) =>
      typeof i === 'string' ? (
        <li key={idx}>{i}</li>
      ) : (
        <li key={idx}>
          {i.item}
          {i.items && <PolicyList items={i.items} />}
        </li>
      )
    )}
  </ul>
);

export const PolicyDocument = ({
  title,
  items,
  className = '',
  ...props
}: PolicyDocumentProps) => {
  return (
    <div {...props} className={cn('', className)}>
      {title && <h1 className="mb-2 text-center text-xl">{title}</h1>}
      <PolicyList items={items} />
    </div>
  );
};

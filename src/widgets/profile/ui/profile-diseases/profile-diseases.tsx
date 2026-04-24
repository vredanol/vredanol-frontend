import { DISEASES } from '@/shared/const';
import { Skeleton } from '@/shared/ui/kit';
import type { ProfileDiseasesProps } from './profile-diseases.types';

export const ProfileDiseases = ({
  className,
  diseases,
}: ProfileDiseasesProps) => {
  if (diseases && diseases.length === 0) return null;

  return (
    <section className={className}>
      <h2 className="text-xl font-semibold">Список заболеваний</h2>

      <ul className="mt-4 flex flex-wrap gap-1">
        {diseases
          ? diseases.map((disease, index) => (
              <li
                key={index}
                className="bg-background rounded-md px-3 py-2 text-center font-medium whitespace-nowrap shadow-md">
                {DISEASES[disease]}
              </li>
            ))
          : [120, 80, 150, 100].map((width, index) => (
              <Skeleton
                key={index}
                className="h-10 rounded-md"
                style={{ width }}
              />
            ))}
      </ul>
    </section>
  );
};

import { DISEASES } from '@/shared/const';
import { Skeleton } from '@/shared/ui/kit';
import type { ProfileDiseasesProps } from './profile-diseases.types';
import { List } from '@/shared/ui';

const SKELETONS_WIDTHS = [120, 80, 150, 100];

export const ProfileDiseases = ({
  className,
  diseases,
}: ProfileDiseasesProps) => {
  if (diseases && diseases.length === 0) return null;

  return (
    <section className={className}>
      <h2 className="text-xl font-semibold">Список заболеваний</h2>

      <List
        className="mt-4 flex-row flex-wrap gap-1"
        items={diseases}
        skeletonCount={4}
        keyExtractor={(value) => value}
        renderSkeleton={(index) => (
          <Skeleton
            className="h-10 rounded-md"
            style={{ width: SKELETONS_WIDTHS[index] }}
          />
        )}
        renderItem={(disease) => (
          <div className="bg-background rounded-md px-3 py-2 text-center font-medium whitespace-nowrap shadow-md">
            {DISEASES[disease]}
          </div>
        )}
      />
    </section>
  );
};

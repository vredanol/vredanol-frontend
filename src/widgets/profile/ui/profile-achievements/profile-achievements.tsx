import { Skeleton } from '@/shared/ui/kit';
import { NoData } from '@/shared/ui';
import type { ProfileAchievementsProps } from './profile-achievements.types';

const ACHIEVEMENTS = [
  {
    title: 'Test1 sadasdsaddsadsa ads dasa sdas dasads a',
    description: 'Test1',
  },
  {
    title: 'Test1 ',
    description:
      'Test1dasdsadsdsaads asd  dasda sa sdas da dsads ads ad sdas das a s',
  },
] as const;

export const ProfileAchievements = ({
  className,
  achievements,
}: ProfileAchievementsProps) => {
  return (
    <section className={className}>
      <h2 className="text-xl font-semibold">Список достижений</h2>

      {achievements && achievements.length === 0 ? (
        <NoData description="Достижений пока нет" />
      ) : (
        <ul className="mt-4 flex flex-col gap-4">
          {achievements
            ? achievements.map(({ id, recieveDate }, index) => {
                const { title, description } = ACHIEVEMENTS[id];
                const date = new Date(recieveDate).toLocaleDateString();

                return (
                  <li
                    key={index}
                    className="bg-background rounded-md p-4 shadow-md">
                    <div className="flex min-w-0 justify-between gap-2">
                      <h3 className="truncate text-lg font-semibold whitespace-nowrap">
                        {title}
                      </h3>
                      <span className="shrink-0 text-[10px]">{date}</span>
                    </div>
                    <p className="mt-1">{description}</p>
                  </li>
                );
              })
            : Array.from({ length: 2 }).map((_, index) => (
                <Skeleton key={index} className="h-16 rounded-md" />
              ))}
        </ul>
      )}
    </section>
  );
};

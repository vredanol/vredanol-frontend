import type { UserAchievement } from '@/entities/user';

export interface ProfileAchievementsProps {
  achievements?: UserAchievement[];
  className?: string;
}

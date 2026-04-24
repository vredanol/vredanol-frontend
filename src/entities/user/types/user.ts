export type User = {
  id: number;
  nickname: string;
  email: string;
  birthdate: string;
  avatar: number;
  diseases: number[];
  height: number;
  weight: number;
  caloriesNorm: number;
  gender: 'male' | 'female';
  activityLevel: number;
  achievements: UserAchievement[];
};

export type UserAchievement = {
  id: number;
  recieveDate: string;
};

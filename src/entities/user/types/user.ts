export type User = {
  id: number;
  nickname: string;
  email: string;
  birthdate: string;
  diseases: number[];
  excludedProducts: { id: string; reason: number }[];
  height: number;
  weight: number;
  caloriesNorm: number;
  gender: 'male' | 'female';
  activityLevel: number;
  achievements: number[];
};

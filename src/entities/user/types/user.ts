export type User = {
  id: number;
  nickname: string;
  email: string;
  birthdate: string;
  diseases: string[];
  height: number;
  weight: number;
  caloriesNorm: number;
  gender: 'male' | 'female';
  activityLevel: number;
  achievements: number[];
};

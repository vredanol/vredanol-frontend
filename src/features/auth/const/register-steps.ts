import type { RegisterSchema } from '../api';
import {
  RegisterActivityStep,
  RegisterExcludedProductsStep,
  RegisterMainStep,
} from '../ui/register-steps';

type Step = {
  key: 'MAIN' | 'ACTIVITY' | 'EXCLUDE_PRODUCTS';
  order: number;
  title: string;
  description: string;
  fields: (keyof RegisterSchema)[];
};

export const REGISTER_STEPS: Step[] = [
  {
    key: 'MAIN',
    title: 'Регистрация',
    description: '',
    order: 0,
    fields: [
      'nickname',
      'email',
      'birthdate',
      'password',
      'gender',
      'avatar',
      'diseases',
      'height',
      'weight',
      'policy',
    ],
  },
  {
    key: 'ACTIVITY',
    title: 'Какой ваш уровень активности?',
    description: '',
    order: 1,
    fields: ['activityLevel'],
  },
  {
    key: 'EXCLUDE_PRODUCTS',
    title: 'Какие продукты вы исключили?',
    description: '',
    order: 2,
    fields: ['excludedProducts'],
  },
] as const;

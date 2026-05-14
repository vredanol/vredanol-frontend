import { type HistoryProduct } from '@/features/history';

export const calculateNutritionSum = (history: HistoryProduct[]) => {
  return history.reduce(
    (acc, product) => {
      acc.calories += product.calories;
      acc.proteins += product.proteins;
      acc.fats += product.fats;
      acc.carbohydrates += product.carbohydrates;
      return acc;
    },
    {
      calories: 0,
      proteins: 0,
      fats: 0,
      carbohydrates: 0,
    }
  );
};

export const calculateAverageMetrics = (history?: HistoryProduct[]) => {
  if (!history) return null;

  const sum = history.reduce(
    (acc, product) => {
      acc.calories += product.calories;
      acc.hazardRate += product.hazardRate;
      return acc;
    },
    {
      calories: 0,
      hazardRate: 0,
    }
  );
  const safeDivider = Math.max(history.length, 1);

  return {
    calories: sum.calories / safeDivider,
    hazardRate: sum.hazardRate / safeDivider,
  };
};

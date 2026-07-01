import { type HistoryProduct } from '@/features/history';
import type { GroupedByDate } from '@/shared/lib/utils';

const getValueMultiplier = (unit: HistoryProduct['unit']) =>
  unit === 'quantity' ? 1 : 0.01; // 0.01 for gram, ml

export const calculateNutritionSum = (history: HistoryProduct[]) => {
  const nutrition = history.reduce(
    (acc, product) => {
      const multiplier = product.value * getValueMultiplier(product.unit);

      acc.calories += product.calories * multiplier;
      acc.proteins += product.proteins * multiplier;
      acc.fats += product.fats * multiplier;
      acc.carbohydrates += product.carbohydrates * multiplier;
      return acc;
    },
    {
      calories: 0,
      proteins: 0,
      fats: 0,
      carbohydrates: 0,
    }
  );
  return {
    calories: +nutrition.calories.toFixed(1),
    proteins: +nutrition.proteins.toFixed(1),
    fats: +nutrition.fats.toFixed(1),
    carbohydrates: +nutrition.carbohydrates.toFixed(1),
  };
};

export const calculateAverageHazardRate = (history?: HistoryProduct[]) => {
  if (!history) return null;

  const sum = history.reduce((acc, { hazardRate }) => acc + hazardRate, 0);
  const safeDivider = Math.max(history.length, 1);

  return sum / safeDivider;
};

export const calculateItemsCalories = (items: HistoryProduct[]) => {
  return items.reduce((acc, { value, calories, unit }) => {
    const valueMultiplier = unit === 'quantity' ? 1 : 0.01; // 0.01 for gram, ml
    acc += calories * value * valueMultiplier;
    return acc;
  }, 0);
};

export const calculateAverageCalories = (
  groupsList?: GroupedByDate<HistoryProduct>[]
) => {
  if (!groupsList) return null;

  const sum = groupsList.reduce(
    (acc, group) => acc + calculateItemsCalories(group.items),
    0
  );

  const safeDivider = Math.max(groupsList.length, 1);

  return sum / safeDivider;
};

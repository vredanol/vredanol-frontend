import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const hasValue = (val: string) => /.+/.test(val);

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      pt: [{ 'pt-safe': [hasValue] }],
      pb: [{ 'pb-safe': [hasValue] }],
      mt: [{ 'mt-safe': [hasValue] }],
      mb: [{ 'mb-safe': [hasValue] }],

      top: [{ 'top-safe': [hasValue] }],
      bottom: [{ 'bottom-safe': [hasValue] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}

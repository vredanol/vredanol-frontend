import type { Vitamin } from '@/entities/product';

export type GetAnalyticsParams = {
  from?: string;
  to?: string;
};
export type GetAnalyticsResponse = {
  vitamins: Vitamin[];
  summary: {
    title: string;
    description: string;
  }[];
};

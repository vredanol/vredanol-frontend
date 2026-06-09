export type PolicyItem =
  | {
      item: string;
      items?: PolicyItem[];
    }
  | string;

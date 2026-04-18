export type JoinStrings<
  T extends readonly string[],
  TSeparator extends string,
> = T extends readonly [infer F, ...infer R extends readonly string[]]
  ? F extends string
    ? `${F}${TSeparator}${JoinStrings<R, TSeparator>}`
    : ''
  : '';

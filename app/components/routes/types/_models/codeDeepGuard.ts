export const codes = {
	types: `
export type DeepGuard<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepGuard<T[K]>
  : T[K];
};`,
	siteMeta: `export const buildSiteMeta = (props?: DeepGuard<MetaProps>) => {
  return buildMeta({ ...props ?? {}, globData, pageData })
};`
} as const;

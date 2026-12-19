export const PAGE_SIZES = [10, 20, 50] as const;
export const DEFAULT_PAGE_SIZE = PAGE_SIZES[0];

/** A page size from the URL, or the default when it's missing or not one we offer. */
export const parsePageSize = (value: unknown) =>
  PAGE_SIZES.find((size) => String(size) === value) ?? DEFAULT_PAGE_SIZE;

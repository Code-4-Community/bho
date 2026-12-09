// Query key factory for entry queries. Versions nest under the entry key so
// invalidating entryKeys.detail(date) also invalidates that day's versions.
export const entryKeys = {
  all: ['entries'] as const,
  detail: (date: string) => [...entryKeys.all, date] as const,
  versions: (date: string) => [...entryKeys.detail(date), 'versions'] as const,
};

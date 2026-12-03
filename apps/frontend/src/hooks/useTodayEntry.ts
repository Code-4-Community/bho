import { useQuery } from '@tanstack/react-query';
import { getEntry } from '@api/entries';

export const entryQueryKey = (date: string) => ['entries', date] as const;

// Loads the entry for `date` (today, from the page). entry is null when the
// day has nothing submitted, and undefined until the first load finishes.
export function useTodayEntry(date: string) {
  const query = useQuery({
    queryKey: entryQueryKey(date),
    queryFn: () => getEntry(date),
  });

  return {
    entry: query.data,
    summary: query.data?.summary,
    hourly: query.data?.hourly ?? [],
    scheduled: query.data?.scheduled ?? [],
    currentImport: query.data?.currentImport,
    hasEntry: query.data != null,
    status: query.status,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}

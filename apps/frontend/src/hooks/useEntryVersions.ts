import { useQuery } from '@tanstack/react-query';
import { getEntryVersions } from '@api/entries';
import { entryQueryKey } from './useTodayEntry';

export const entryVersionsQueryKey = (date: string) =>
  [...entryQueryKey(date), 'versions'] as const;

// Loads the version history (Edit Log) for `date`, newest first.
export function useEntryVersions(date: string) {
  const query = useQuery({
    queryKey: entryVersionsQueryKey(date),
    queryFn: () => getEntryVersions(date),
  });

  const versions = query.data?.versions ?? [];
  return {
    versions,
    currentVersion: versions.find((version) => version.isCurrent),
    status: query.status,
    isFetching: query.isFetching,
    error: query.error,
    refetch: query.refetch,
  };
}

import { useQuery } from '@tanstack/react-query';
import { getEntryVersions } from '@api/entries';
import { entryKeys } from './entryKeys';

// Loads the version history (Edit Log) for `date`, newest first.
export function useEntryVersions(date: string) {
  const query = useQuery({
    queryKey: entryKeys.versions(date),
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

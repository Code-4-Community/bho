import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { getEntryVersions } from '@api/entries';
import { mockEntryVersions } from '@api/mocks/entries';
import { createQueryClient } from '@api/queryClient';
import { useEntryVersions } from './useEntryVersions';

vi.mock('@api/entries');

const date = '2026-10-31';

const renderEntryVersions = () => {
  const client = createQueryClient();
  client.setDefaultOptions({ queries: { retry: false } });
  return renderHook(() => useEntryVersions(date), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
};

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(getEntryVersions).mockResolvedValue(mockEntryVersions);
});

describe('useEntryVersions', () => {
  it('is pending with no versions, then returns them with the current one', async () => {
    const { result } = renderEntryVersions();
    expect(result.current.status).toBe('pending');
    expect(result.current.versions).toEqual([]);

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(getEntryVersions).toHaveBeenCalledWith(date);
    expect(result.current.versions).toEqual(mockEntryVersions.versions);
    expect(result.current.currentVersion).toEqual(
      mockEntryVersions.versions[0],
    );
  });

  it('has no current version when the day has none', async () => {
    vi.mocked(getEntryVersions).mockResolvedValue({ date, versions: [] });
    const { result } = renderEntryVersions();

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.versions).toEqual([]);
    expect(result.current.currentVersion).toBeUndefined();
  });

  it('returns the error when the load fails, and refetch recovers', async () => {
    vi.mocked(getEntryVersions).mockRejectedValueOnce(
      new Error('Network Error'),
    );
    const { result } = renderEntryVersions();

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error?.message).toBe('Network Error');

    await act(() => result.current.refetch());
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.versions).toEqual(mockEntryVersions.versions);
  });
});

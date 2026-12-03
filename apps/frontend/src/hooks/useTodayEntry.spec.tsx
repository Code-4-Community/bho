import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { getEntry } from '@api/entries';
import { mockEntry } from '@api/mocks/entries';
import { createQueryClient } from '@api/queryClient';
import { useTodayEntry } from './useTodayEntry';

vi.mock('@api/entries');

const date = '2026-10-31';

const renderTodayEntry = () => {
  const client = createQueryClient();
  client.setDefaultOptions({ queries: { retry: false } });
  return renderHook(() => useTodayEntry(date), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
};

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(getEntry).mockResolvedValue(mockEntry);
});

describe('useTodayEntry', () => {
  it('is pending, then returns the entry for the date', async () => {
    const { result } = renderTodayEntry();
    expect(result.current.status).toBe('pending');
    expect(result.current.hasEntry).toBe(false);

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(getEntry).toHaveBeenCalledWith(date);
    expect(result.current).toMatchObject({
      entry: mockEntry,
      summary: mockEntry.summary,
      hourly: mockEntry.hourly,
      scheduled: mockEntry.scheduled,
      currentImport: mockEntry.currentImport,
      hasEntry: true,
      error: null,
    });
  });

  it('reports no entry when the day has nothing submitted', async () => {
    vi.mocked(getEntry).mockResolvedValue(null);
    const { result } = renderTodayEntry();

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current).toMatchObject({
      entry: null,
      hasEntry: false,
      hourly: [],
      scheduled: [],
    });
  });

  it('returns the error when the load fails, and refetch recovers', async () => {
    vi.mocked(getEntry).mockRejectedValueOnce(new Error('Network Error'));
    const { result } = renderTodayEntry();

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error?.message).toBe('Network Error');

    await act(() => result.current.refetch());
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.entry).toEqual(mockEntry);
    expect(getEntry).toHaveBeenCalledTimes(2);
  });
});

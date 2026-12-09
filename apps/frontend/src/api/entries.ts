import { mockEntry, mockEntryVersions } from '@api/mocks/entries';
import type { Entry, EntryVersionList } from '@api/types';

// Stubs that return mock data. They will call GET /entries/{date} and
// GET /entries/{date}/versions once the frontend is wired to the API.

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// The day's summary, hourly and scheduled rows and current import.
// null when the day has no entry (the API's 404).
export async function getEntry(date: string): Promise<Entry | null> {
  await wait(300);
  return {
    ...mockEntry,
    date,
    summary: { ...mockEntry.summary, date },
    hourly: mockEntry.hourly.map((row) => ({ ...row, date })),
    scheduled: mockEntry.scheduled.map((row) => ({ ...row, date })),
  };
}

// Every import that wrote the day, newest first, with the current one marked.
// versions is empty when the day has no entry (the API's 404).
export async function getEntryVersions(
  date: string,
): Promise<EntryVersionList> {
  await wait(300);
  return { ...mockEntryVersions, date };
}

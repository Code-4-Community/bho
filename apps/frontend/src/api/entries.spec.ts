import { getEntry, getEntryVersions } from '@api/entries';
import { mockEntry, mockEntryVersions } from '@api/mocks/entries';

describe('entries API stubs', () => {
  it('getEntry returns the mock entry for the requested date', async () => {
    const entry = await getEntry('2026-12-02');
    expect(entry).toMatchObject({
      date: '2026-12-02',
      summary: { ...mockEntry.summary, date: '2026-12-02' },
      currentImport: mockEntry.currentImport,
    });
    expect(entry?.hourly.every((row) => row.date === '2026-12-02')).toBe(true);
    expect(entry?.scheduled.every((row) => row.date === '2026-12-02')).toBe(
      true,
    );
  });

  it('getEntryVersions returns the mock versions for the requested date', async () => {
    await expect(getEntryVersions('2026-12-02')).resolves.toEqual({
      date: '2026-12-02',
      versions: mockEntryVersions.versions,
    });
  });
});

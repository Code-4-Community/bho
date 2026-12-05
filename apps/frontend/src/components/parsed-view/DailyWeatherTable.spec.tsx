import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../../test/render';
import {
  DailyWeatherTable,
  HIGH_TEMP,
  LOW_TEMP,
  temperatureStyle,
} from './DailyWeatherTable';
import {
  MOCK_CHANGES,
  MOCK_DAY,
  MOCK_FILE_NAME,
  MOCK_FLAGGED_DAY,
  MOCK_FLAGS,
} from './mock-data';

// The tabs set their state just after mounting, so let that settle
const renderTable = (props: Partial<Parameters<typeof DailyWeatherTable>[0]>) =>
  act(async () => {
    renderWithProviders(
      <DailyWeatherTable day={MOCK_DAY} fileName={MOCK_FILE_NAME} {...props} />,
    );
  });

const hourlyTable = () =>
  screen.getByRole('table', { name: 'hourly observations' });

// The cells of the hourly row for this hour label, e.g. "06-07"
const hourlyRow = (label: string) =>
  within(hourlyTable()).getByText(label).closest('tr') as HTMLElement;

describe('DailyWeatherTable', () => {
  it('shows the hourly table first, one row per hour', async () => {
    await renderTable({});

    const table = hourlyTable();
    expect(within(table).getByText('00-01')).toBeTruthy();
    expect(within(table).getByText('23-24')).toBeTruthy();
    expect(
      within(table).getAllByRole('img', { name: 'No flagged values' }),
    ).toHaveLength(24);
    expect(screen.getByText(MOCK_FILE_NAME)).toBeTruthy();
  });

  it('shows - for empty values', async () => {
    await renderTable({});

    // 00-01 has a temperature, wind and humidity, and nothing else
    const cells = within(hourlyRow('00-01'))
      .getAllByRole('cell')
      .map((cell) => cell.textContent);
    expect(cells.slice(0, 12)).toEqual([
      '00-01',
      '68',
      '-',
      'SW',
      '13',
      '-',
      '84',
      '-',
      '-',
      '-',
      '-',
      '',
    ]);
  });

  it('shows the sums and averages under the hourly table', async () => {
    await renderTable({});

    const footer = hourlyTable().querySelector('tfoot') as HTMLElement;
    const rows = within(footer)
      .getAllByRole('row')
      .map((row) => row.textContent);
    // 24 hours at 13 mph
    expect(rows).toEqual([
      'Sum312660',
      'Average79.2513.0914',
      'Misc.Prevailing SW72%',
    ]);
  });

  it('only counts the hours with wind readings', async () => {
    const wind: [string | null, number | null][] = [
      ['N', 10],
      ['N', 20],
      ['SW', null],
    ];
    const day = {
      ...MOCK_DAY,
      hourly: MOCK_DAY.hourly.map((row) => {
        const [windDir, windSpeedMph] = wind[row.hour] ?? [null, null];
        return { ...row, windDir, windSpeedMph };
      }),
    };
    await renderTable({ day });

    const footer = hourlyTable().querySelector('tfoot') as HTMLElement;
    const windCells = within(footer)
      .getAllByRole('row')
      .map((row) => row.children[3].textContent);
    expect(windCells).toEqual(['30', '15.0', 'Prevailing N']);
  });

  it('marks flagged cells, their rows and their tabs', async () => {
    await renderTable({ day: MOCK_FLAGGED_DAY, flags: MOCK_FLAGS });

    const row = hourlyRow('06-07');
    const cell = within(row).getByText('720').closest('td') as HTMLElement;
    expect(cell.dataset.state).toBe('flagged');
    expect(cell.title).toBe('720°F is outside the expected range');
    expect(
      within(cell).getByRole('img', {
        name: 'Flagged: 720°F is outside the expected range',
      }),
    ).toBeTruthy();
    expect(
      within(row).getByRole('img', { name: 'Has flagged values' }),
    ).toBeTruthy();
    // Both tabs have a flag
    expect(
      within(screen.getByRole('tablist')).getAllByRole('img', {
        name: 'Has flagged values',
      }),
    ).toHaveLength(2);
  });

  it('only marks the rows with flags', async () => {
    await renderTable({ day: MOCK_FLAGGED_DAY, flags: MOCK_FLAGS });

    expect(
      within(hourlyTable()).getAllByRole('img', { name: 'Has flagged values' }),
    ).toHaveLength(2);
    expect(
      within(hourlyRow('05-06')).getByRole('img', {
        name: 'No flagged values',
      }),
    ).toBeTruthy();
  });

  it('shows the old and new value of a changed cell', async () => {
    await renderTable({ changes: MOCK_CHANGES });

    const cell = within(hourlyRow('09-10'))
      .getByLabelText('was 60')
      .closest('td') as HTMLElement;
    expect(cell.dataset.state).toBe('changed');
    expect(within(cell).getByText('60').tagName).toBe('S');
    expect(within(cell).getByText('66')).toBeTruthy();
  });

  it('switches to the scheduled table', async () => {
    await renderTable({
      day: MOCK_FLAGGED_DAY,
      flags: MOCK_FLAGS,
      changes: MOCK_CHANGES,
    });

    await userEvent.click(screen.getByRole('tab', { name: /Scheduled/ }));

    const table = screen.getByRole('table', { name: 'scheduled observations' });
    expect(within(table).getByText('Pressure (inHg)')).toBeTruthy();
    const rows = within(table).getAllByRole('row').slice(2);
    expect(rows.map((row) => row.firstElementChild?.textContent)).toEqual([
      '07:00',
      '08:00',
      '10:00',
      '13:00',
      '19:00',
    ]);
    const flagged = within(rows[0]).getByText('100').closest('td');
    expect(flagged?.dataset.state).toBe('flagged');
    expect(within(rows[2]).getByLabelText('was 83.9')).toBeTruthy();
    expect(
      screen.getByRole('tab', { name: /Hourly/ }).getAttribute('aria-selected'),
    ).toBe('false');
  });
});

describe('temperatureStyle', () => {
  const style = temperatureStyle(MOCK_DAY.hourly, []);

  it('colors the low blue and the high orange', () => {
    expect(style(68)).toMatchObject({ color: LOW_TEMP, barColor: LOW_TEMP });
    expect(style(95)).toMatchObject({ color: HIGH_TEMP, barColor: HIGH_TEMP });
    expect(style(80).color).toBeUndefined();
  });

  it('sizes bars from 14px at the low to 60px at the high', () => {
    expect(style(68)?.barWidth).toBe(14);
    expect(style(95)?.barWidth).toBe(60);
    expect(style(81.5)?.barWidth).toBe(37);
  });

  it('leaves flagged temperatures out of the low and high', () => {
    const flagged = temperatureStyle(MOCK_FLAGGED_DAY.hourly, MOCK_FLAGS);

    expect(flagged(95)).toMatchObject({ color: HIGH_TEMP, barWidth: 60 });
    expect(flagged(720)).toMatchObject({ barColor: HIGH_TEMP, barWidth: 60 });
  });

  it('draws no bars when there are no temperatures', () => {
    const rows = MOCK_DAY.hourly.map((row) => ({ ...row, tempF: null }));

    expect(temperatureStyle(rows, [])(70)).toBeNull();
  });
});

import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/render';
import { MOCK_DAY } from './mock-data';
import { Stats } from './Stats';
import type { ParsedDay } from './types';

// The caption under the stat with this label
const captionOf = (label: string) =>
  screen.getByText(label).parentElement?.lastElementChild?.textContent;

describe('Stats', () => {
  it('shows the high and low with the hour each was reached', () => {
    renderWithProviders(<Stats day={MOCK_DAY} />);

    expect(screen.getByText('95°F')).toBeTruthy();
    expect(captionOf('HIGH')).toBe('14-15');
    expect(screen.getByText('68°F')).toBeTruthy();
    expect(captionOf('LOW')).toBe('00-01');
  });

  it('shows sunrise, sunset and precipitation', () => {
    renderWithProviders(<Stats day={MOCK_DAY} />);

    expect(screen.getByText('04:11')).toBeTruthy();
    expect(screen.getByText('19:25')).toBeTruthy();
    expect(screen.getByText('0.00 in')).toBeTruthy();
    expect(captionOf('PRECIPITATION')).toBe('daily total');
  });

  it('shows T for trace precipitation', () => {
    const day = {
      ...MOCK_DAY,
      daily: { ...MOCK_DAY.daily, precipIn: null, precipTrace: true },
    };
    renderWithProviders(<Stats day={day} />);

    expect(screen.getByText('T')).toBeTruthy();
  });

  it('shows - for missing values', () => {
    const day: ParsedDay = {
      ...MOCK_DAY,
      daily: {
        ...MOCK_DAY.daily,
        maxTempF: null,
        minTempF: null,
        sunrise: null,
        sunset: null,
        precipIn: null,
      },
    };
    renderWithProviders(<Stats day={day} />);

    // value and caption for the high and low, value for the other three
    expect(screen.getAllByText('-')).toHaveLength(7);
  });
});

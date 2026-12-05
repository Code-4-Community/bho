// A parsed day for the /parsed-view test page and the tests, with the values
// from the Figma.
import type {
  CellChange,
  CellFlag,
  HourlyObservation,
  ParsedDay,
  ScheduledObservation,
} from './types';

const DATE = '2026-10-20';

const TEMPS = [
  68, 69, 70, 69, 69, 70, 72, 74, 79, 84, 88, 89, 91, 93, 95, 92, 90, 87, 83,
  81, 80, 79, 79, 78,
];
const SUNSHINE: Record<number, number> = { 4: 0, 5: 36, 6: 6, 7: 0, 9: 48 };
const HUMIDITY: Record<number, number> = { 0: 84, 6: 80, 7: 81, 9: 66, 12: 54 };
const SKY: Record<number, number> = { 6: 6, 9: 1, 12: 5 };
const VISIBILITY: Record<number, string> = { 6: '0', 9: '30', 12: '30' };
const MOUNTAINS: Record<number, string> = { 7: '1@1.5', 10: '1@1', 13: '1@1' };

const hourly = (hour: number): HourlyObservation => ({
  date: DATE,
  hour,
  tempF: TEMPS[hour],
  precipIn: null,
  precipTrace: false,
  windDir: 'SW',
  windSpeedMph: 13,
  sunshineMin: hour >= 10 && hour <= 18 ? 60 : SUNSHINE[hour] ?? null,
  skyCover: SKY[hour] ?? null,
  visibilityMi: VISIBILITY[hour] ?? null,
  presentWeather: hour in SKY ? '0' : null,
  humidityPct: HUMIDITY[hour] ?? null,
  mountainVis: MOUNTAINS[hour] ?? null,
  remarks: null,
});

const scheduled = (
  obsTime: string,
  values: Partial<ScheduledObservation>,
): ScheduledObservation => ({
  date: DATE,
  obsTime,
  stationPressureIn: null,
  attachedThermC: null,
  observedBarometerMb: null,
  pressureCorrectionMb: null,
  dryBulbF: null,
  wetBulbF: null,
  dewpointF: null,
  humidityPct: null,
  maxTempF: null,
  minTempF: null,
  precipIn: null,
  precipTrace: false,
  snowfallIn: null,
  snowDepthIn: null,
  vaporPressureMb: null,
  ...values,
});

export const MOCK_FILE_NAME = 'October 2026.csv';

export const MOCK_DAY: ParsedDay = {
  daily: {
    date: DATE,
    maxTempF: 95,
    minTempF: 68,
    avgTempF: '79.25',
    normalTempF: null,
    precipIn: '0.00',
    precipTrace: false,
    snowfallIn: null,
    snowDepthIn: null,
    sunshineMin: 660,
    sunshinePossibleMin: 914,
    sunshinePct: 72,
    fastestMileMph: null,
    fastestMileDir: null,
    fastestMileTime: null,
    peakGustKts: null,
    peakGustDir: null,
    peakGustTime: null,
    avgStationPressureMb: null,
    sunrise: '04:11',
    sunset: '19:25',
    observerInitials: null,
    remarks: null,
  },
  hourly: Array.from({ length: 24 }, (_, hour) => hourly(hour)),
  scheduled: [
    scheduled('07:00', {
      stationPressureIn: '29.285',
      dryBulbF: '72.2',
      wetBulbF: '67.9',
      dewpointF: 66,
      humidityPct: 80,
      vaporPressureMb: '21.8',
      maxTempF: 88,
      minTempF: 68,
      snowfallIn: '0.0',
      snowDepthIn: '0',
    }),
    scheduled('08:00', {
      dryBulbF: '74.1',
      wetBulbF: '70.0',
      dewpointF: 68,
      humidityPct: 81,
    }),
    scheduled('10:00', {
      dryBulbF: '84.2',
      wetBulbF: '75.1',
      dewpointF: 72,
      humidityPct: 66,
    }),
    scheduled('13:00', {
      dryBulbF: '90.8',
      wetBulbF: '76.9',
      dewpointF: 72,
      humidityPct: 54,
    }),
    scheduled('19:00', {
      stationPressureIn: '29.285',
      dryBulbF: '83',
      dewpointF: 75,
      humidityPct: 76,
      vaporPressureMb: '29.6',
    }),
  ],
};

// The same day with three bad values, as in the Figma
export const MOCK_FLAGGED_DAY: ParsedDay = {
  ...MOCK_DAY,
  hourly: MOCK_DAY.hourly.map((row) => {
    if (row.hour === 4) return { ...row, windDir: 'EW' };
    if (row.hour === 6) return { ...row, tempF: 720 };
    return row;
  }),
  scheduled: MOCK_DAY.scheduled.map((row) =>
    row.obsTime === '07:00' ? { ...row, snowfallIn: '100' } : row,
  ),
};

export const MOCK_FLAGS: CellFlag[] = [
  {
    table: 'hourly',
    key: '4',
    field: 'windDir',
    reason: 'EW is not a compass direction',
  },
  {
    table: 'hourly',
    key: '6',
    field: 'tempF',
    reason: '720°F is outside the expected range',
  },
  {
    table: 'scheduled',
    key: '07:00',
    field: 'snowfallIn',
    reason: '100 in of snowfall is outside the expected range',
  },
];

// What MOCK_DAY changes when this day is already saved with other values
export const MOCK_CHANGES: CellChange[] = [
  { table: 'hourly', key: '9', field: 'humidityPct', old: 60, new: 66 },
  { table: 'hourly', key: '13', field: 'tempF', old: 92, new: 93 },
  {
    table: 'scheduled',
    key: '10:00',
    field: 'dryBulbF',
    old: '83.9',
    new: '84.2',
  },
];

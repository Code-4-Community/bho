// The parsed view shows a day as the daily parser returns it, so it uses the
// parser's types. Only types are imported, so nothing from the lib is bundled.
export type {
  DailyObservation,
  HourlyObservation,
  ParsedDay,
  ScheduledObservation,
} from '@bho/weather-parsing';

export type ObservationTable = 'hourly' | 'scheduled';

// A cell is found by its table, its row and its column. `key` is the row's
// hour as a string for hourly rows ("6"), and its obsTime for scheduled rows
// ("07:00"), the same keys the upload diff (BHO-33) uses.
export interface CellRef {
  table: ObservationTable;
  key: string;
  field: string;
}

// A value staff need to fix in the sheet, e.g. a 720°F temperature.
export interface CellFlag extends CellRef {
  reason: string;
}

// A value the upload would change.
export interface CellChange extends CellRef {
  old: unknown;
  new: unknown;
}

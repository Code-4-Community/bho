// Response types for the functions in src/api/ live here, so that hooks,
// components and mock data all share one definition.

export interface EntryListItem {
  date: string;
  status: 'Missing' | 'Submitted' | 'Flagged' | 'Corrected';
  lastUploadedBy: string | null;
  lastModifiedAt: string | null;
  fileName: string | null;
  importId: number | null;
  correctedCount?: number;
}

export type PipelineSource =
  | 'WeatherLink'
  | 'APRSWxNet'
  | 'Weather Underground';

export interface ErrorLogEntry {
  id: number;
  occurredAt: string;
  source: PipelineSource;
  description: string;
  retryCount: number;
  outcome: 'succeeded' | 'retrying' | 'failed';
}

export type UploadKind = 'daily' | 'historical';

export interface UploadUrl {
  uploadUrl: string;
  s3Key: string;
  expiresAt: string;
}

export interface RowError {
  row?: number;
  column?: string;
  reason: string;
}

export interface ImportChange {
  date: string;
  table: 'daily' | 'hourly' | 'scheduled';
  key: string;
  type: 'added' | 'removed' | 'changed';
  field?: string;
  old?: unknown;
  new?: unknown;
}

export type ImportPreview =
  | { kind: UploadKind; fileHash: string; errors: RowError[] }
  | {
      kind: UploadKind;
      fileHash: string;
      summary: { added: number; changed: number; unchanged: number };
      changes: ImportChange[];
      truncated: boolean;
    };

// Postgres numeric columns arrive as strings to keep their precision
type Numeric = string;

// GET /entries/{date}: the day's daily_observations row
export interface DailySummary {
  stationId: number;
  date: string;
  maxTempF: number | null;
  minTempF: number | null;
  avgTempF: Numeric | null;
  normalTempF: number | null;
  precipIn: Numeric | null;
  precipTrace: boolean;
  snowfallIn: Numeric | null;
  snowDepthIn: Numeric | null;
  sunshineMin: number | null;
  sunshinePossibleMin: number | null;
  sunshinePct: number | null;
  fastestMileMph: number | null;
  fastestMileDir: string | null;
  fastestMileTime: string | null;
  peakGustKts: number | null;
  peakGustDir: string | null;
  peakGustTime: string | null;
  avgStationPressureMb: Numeric | null;
  sunrise: string | null;
  sunset: string | null;
  observerInitials: string | null;
  remarks: string | null;
  importId: number;
}

// One hourly_observations row
export interface HourlyObservation {
  stationId: number;
  date: string;
  hour: number;
  tempF: number | null;
  precipIn: Numeric | null;
  precipTrace: boolean;
  windDir: string | null;
  windSpeedMph: number | null;
  sunshineMin: number | null;
  skyCover: number | null;
  visibilityMi: Numeric | null;
  presentWeather: string | null;
  humidityPct: number | null;
  mountainVis: string | null;
  remarks: string | null;
}

// One scheduled_observations row
export interface ScheduledObservation {
  stationId: number;
  date: string;
  obsTime: string;
  stationPressureIn: Numeric | null;
  attachedThermC: Numeric | null;
  observedBarometerMb: Numeric | null;
  pressureCorrectionMb: Numeric | null;
  dryBulbF: Numeric | null;
  wetBulbF: Numeric | null;
  dewpointF: number | null;
  humidityPct: number | null;
  maxTempF: number | null;
  minTempF: number | null;
  precipIn: Numeric | null;
  precipTrace: boolean;
  snowfallIn: Numeric | null;
  snowDepthIn: Numeric | null;
  vaporPressureMb: Numeric | null;
}

// An import, as shown on an entry
export interface EntryImport {
  id: number;
  fileName: string;
  status: 'succeeded' | 'failed';
  uploadedAt: string;
  uploadedBy: { id: number; name: string };
}

export interface Entry {
  date: string;
  summary: DailySummary;
  hourly: HourlyObservation[];
  scheduled: ScheduledObservation[];
  currentImport: EntryImport;
}

export interface EntryVersion extends EntryImport {
  // Whether this import last wrote the day
  isCurrent: boolean;
}

// GET /entries/{date}/versions: newest first
export interface EntryVersionList {
  date: string;
  versions: EntryVersion[];
}

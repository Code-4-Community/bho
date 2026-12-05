import { Box, Flex, Table, Tabs, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import {
  bodyCellProps,
  DataCell,
  formatValue,
  headerCellProps,
  hourLabel,
  StatusCell,
  TABLE_TEXT,
  TempBar,
} from './cells';
import { CircleAlertIcon } from './icons';
import type {
  CellChange,
  CellFlag,
  HourlyObservation,
  ObservationTable,
  ParsedDay,
  ScheduledObservation,
} from './types';

interface Column<Row> {
  label: string;
  field: keyof Row & string;
  value?: (row: Row) => unknown;
}

interface ColumnGroup<Row> {
  label: string;
  columns: Column<Row>[];
}

const HOURLY_COLUMNS: ColumnGroup<HourlyObservation>[] = [
  { label: 'TEMP', columns: [{ label: '°F', field: 'tempF' }] },
  {
    label: 'PRECIP',
    columns: [
      {
        label: 'inches',
        field: 'precipIn',
        value: (row) => (row.precipTrace ? 'T' : row.precipIn),
      },
    ],
  },
  {
    label: 'WIND',
    columns: [
      { label: 'Dir.', field: 'windDir' },
      { label: 'mph', field: 'windSpeedMph' },
    ],
  },
  { label: 'SUNSHINE', columns: [{ label: 'min', field: 'sunshineMin' }] },
  { label: 'HUMIDITY', columns: [{ label: '%', field: 'humidityPct' }] },
  {
    label: 'SKY + WEATHER',
    columns: [
      { label: 'Cover (0-8)', field: 'skyCover' },
      { label: 'Wx', field: 'presentWeather' },
    ],
  },
  {
    label: 'VISIBILITY',
    columns: [
      { label: 'Lowest (mi)', field: 'visibilityMi' },
      { label: 'Mountains', field: 'mountainVis' },
    ],
  },
];

const SCHEDULED_COLUMNS: ColumnGroup<ScheduledObservation>[] = [
  {
    label: 'STATION',
    columns: [{ label: 'Pressure (inHg)', field: 'stationPressureIn' }],
  },
  {
    label: 'THERMOMETER',
    columns: [
      { label: 'Dry bulb', field: 'dryBulbF' },
      { label: 'Wet bulb', field: 'wetBulbF' },
    ],
  },
  {
    label: 'MOISTURE',
    columns: [
      { label: 'Dewpoint', field: 'dewpointF' },
      { label: 'Rel. hum. (%)', field: 'humidityPct' },
      { label: 'Vapor pressure', field: 'vaporPressureMb' },
    ],
  },
  {
    label: 'TEMPERATURE',
    columns: [
      { label: 'Max', field: 'maxTempF' },
      { label: 'Min', field: 'minTempF' },
    ],
  },
  {
    label: 'SNOW (07 EST)',
    columns: [
      { label: 'Fall (in)', field: 'snowfallIn' },
      { label: 'Depth (in)', field: 'snowDepthIn' },
    ],
  },
];

// Plain hex in Figma, not variables
export const LOW_TEMP = '#00A5F1';
export const HIGH_TEMP = '#F14C00';
// Bar widths in Figma: 14px for the day's low, 60px for its high
const MIN_BAR = 14;
const MAX_BAR = 60;

const findCell = <T extends { table: string; key: string; field: string }>(
  cells: T[],
  table: ObservationTable,
  key: string,
  field: string,
) => cells.find((c) => c.table === table && c.key === key && c.field === field);

// The day's low is blue and its high orange, and each temperature has a bar
// sized between them. Flagged temperatures are left out of the low and high,
// so a 720°F typo doesn't squash every other bar.
export const temperatureStyle = (
  rows: HourlyObservation[],
  flags: CellFlag[],
) => {
  const temps = rows
    .filter(
      ({ hour, tempF }) =>
        tempF !== null && !findCell(flags, 'hourly', String(hour), 'tempF'),
    )
    .map(({ tempF }) => tempF as number);
  const low = Math.min(...temps);
  const high = Math.max(...temps);

  return (tempF: number) => {
    if (temps.length === 0) return null;
    const share = high === low ? 1 : (tempF - low) / (high - low);
    let barColor = TABLE_TEXT;
    if (tempF <= low) barColor = LOW_TEMP;
    if (tempF >= high) barColor = HIGH_TEMP;
    return {
      barWidth: MIN_BAR + Math.min(Math.max(share, 0), 1) * (MAX_BAR - MIN_BAR),
      barColor,
      color: tempF === low ? LOW_TEMP : tempF === high ? HIGH_TEMP : undefined,
      bg: tempF === low ? 'var(--blue-50)' : undefined,
    };
  };
};

const temperatureCell = (rows: HourlyObservation[], flags: CellFlag[]) => {
  const style = temperatureStyle(rows, flags);
  return (tempF: unknown) => {
    const s = typeof tempF === 'number' ? style(tempF) : null;
    if (!s) return {};
    const { barWidth, barColor, color, bg } = s;
    return {
      color,
      bg,
      children: <TempBar width={barWidth} color={barColor} />,
    };
  };
};

// The most common value; the first one seen wins a tie
const mode = (values: string[]) => {
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  let best: string | null = null;
  let bestCount = 0;
  for (const [v, n] of counts) {
    if (n > bestCount) {
      best = v;
      bestCount = n;
    }
  }
  return best;
};

const FooterCell = ({
  children,
  colSpan,
  first,
  align,
}: {
  children?: ReactNode;
  colSpan?: number;
  first: boolean;
  align?: 'right';
}) => (
  <Table.Cell
    {...bodyCellProps}
    colSpan={colSpan}
    textAlign={align}
    borderTop={first ? '2px solid var(--color-bg-table-header)' : undefined}
  >
    {children}
  </Table.Cell>
);

// Sum, Average and Misc. rows under the hourly table. Wind is summed from the
// hours; the rest comes from the day's summary. Figma puts the possible
// sunshine minutes in the Average row and the percent in Misc.
const HourlyFooter = ({ day }: { day: ParsedDay }) => {
  const speeds = day.hourly
    .map((row) => row.windSpeedMph)
    .filter((v): v is number => v !== null);
  const windSum = speeds.reduce((a, b) => a + b, 0);
  const windAvg = speeds.length ? (windSum / speeds.length).toFixed(1) : null;
  const prevailing = mode(
    day.hourly.map((row) => row.windDir).filter((v): v is string => !!v),
  );
  const { avgTempF, sunshineMin, sunshinePossibleMin, sunshinePct } = day.daily;

  const rows: [string, ReactNode, ReactNode, ReactNode][] = [
    ['Sum', null, speeds.length ? windSum : '-', formatValue(sunshineMin)],
    [
      'Average',
      formatValue(avgTempF),
      formatValue(windAvg),
      formatValue(sunshinePossibleMin),
    ],
    [
      'Misc.',
      null,
      <>
        <Text as="span" fontWeight="var(--font-weight-regular)">
          Prevailing{' '}
        </Text>
        {formatValue(prevailing)}
      </>,
      sunshinePct === null ? '-' : `${sunshinePct}%`,
    ],
  ];

  return (
    <Table.Footer>
      {rows.map(([label, temp, wind, sunshine], i) => (
        <Table.Row key={label}>
          <FooterCell first={i === 0}>{label}</FooterCell>
          <FooterCell first={i === 0}>{temp}</FooterCell>
          <FooterCell first={i === 0} />
          <FooterCell first={i === 0} colSpan={2} align="right">
            {wind}
          </FooterCell>
          <FooterCell first={i === 0}>{sunshine}</FooterCell>
          {/* humidity, sky + weather, visibility and status */}
          {Array.from({ length: 6 }, (_, j) => (
            <FooterCell key={j} first={i === 0} />
          ))}
        </Table.Row>
      ))}
    </Table.Footer>
  );
};

interface ObservationGridProps<Row> {
  table: ObservationTable;
  rows: Row[];
  groups: ColumnGroup<Row>[];
  rowKey: (row: Row) => string;
  timeLabel: (row: Row) => string;
  flags: CellFlag[];
  changes: CellChange[];
  cellExtras?: (
    field: string,
    value: unknown,
  ) => {
    color?: string;
    bg?: string;
    children?: ReactNode;
  };
  footer?: ReactNode;
}

const ObservationGrid = <Row,>({
  table,
  rows,
  groups,
  rowKey,
  timeLabel,
  flags,
  changes,
  cellExtras,
  footer,
}: ObservationGridProps<Row>) => (
  <Table.Root
    aria-label={`${table} observations`}
    css={{ borderCollapse: 'collapse' }}
  >
    <Table.Header>
      <Table.Row bg="var(--color-bg-table-header)">
        <Table.ColumnHeader {...headerCellProps}>TIME</Table.ColumnHeader>
        {groups.map((group) => (
          <Table.ColumnHeader
            key={group.label}
            {...headerCellProps}
            colSpan={group.columns.length}
          >
            {group.label}
          </Table.ColumnHeader>
        ))}
        <Table.ColumnHeader
          {...headerCellProps}
          rowSpan={2}
          textAlign="center"
          fontWeight="var(--font-weight-bold)"
        >
          STATUS
        </Table.ColumnHeader>
      </Table.Row>
      <Table.Row bg="var(--deep-blue-300)">
        <Table.ColumnHeader {...headerCellProps}>(EST)</Table.ColumnHeader>
        {groups.flatMap((group) =>
          group.columns.map((column) => (
            <Table.ColumnHeader key={column.field} {...headerCellProps}>
              {column.label}
            </Table.ColumnHeader>
          )),
        )}
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {rows.map((row) => {
        const key = rowKey(row);
        return (
          <Table.Row key={key}>
            <Table.Cell {...bodyCellProps}>{timeLabel(row)}</Table.Cell>
            {groups.flatMap((group) =>
              group.columns.map(({ field, value }) => {
                const change = findCell(changes, table, key, field);
                const shown = change
                  ? change.new
                  : value
                  ? value(row)
                  : row[field];
                return (
                  <DataCell
                    key={field}
                    value={shown}
                    flag={findCell(flags, table, key, field)}
                    change={change}
                    {...cellExtras?.(field, shown)}
                  />
                );
              }),
            )}
            <StatusCell
              flagged={flags.some((f) => f.table === table && f.key === key)}
            />
          </Table.Row>
        );
      })}
    </Table.Body>
    {footer}
  </Table.Root>
);

const TabTrigger = ({
  value,
  label,
  flagged,
}: {
  value: ObservationTable;
  label: string;
  flagged: boolean;
}) => (
  <Tabs.Trigger
    value={value}
    h="44px"
    px="var(--space-4)"
    gap="var(--space-2)"
    color={TABLE_TEXT}
    fontFamily="var(--font-body)"
    fontSize="var(--font-size-body-md)"
    fontWeight="var(--font-weight-regular)"
    borderRight="1px solid var(--color-border)"
    _first={{ borderTopLeftRadius: 'var(--radius-md)' }}
    _selected={{
      bg: 'var(--color-bg-page)',
      fontWeight: 'var(--font-weight-bold)',
      textDecoration: 'underline',
    }}
  >
    {label}
    {flagged && <CircleAlertIcon size={18} label="Has flagged values" />}
  </Tabs.Trigger>
);

export interface DailyWeatherTableProps {
  day: ParsedDay;
  fileName: string;
  flags?: CellFlag[];
  changes?: CellChange[];
}

// The Daily Weather Data component: a day's hourly and scheduled readings,
// one tab each, with flagged and changed cells marked.
export const DailyWeatherTable = ({
  day,
  fileName,
  flags = [],
  changes = [],
}: DailyWeatherTableProps) => {
  const hasFlags = (table: ObservationTable) =>
    flags.some((f) => f.table === table);
  const tempCell = temperatureCell(day.hourly, flags);

  return (
    <Box
      bg="var(--color-bg-card)"
      border="1px solid var(--color-border)"
      borderRadius="var(--radius-md)"
      overflow="hidden"
    >
      <Tabs.Root defaultValue="hourly" variant="plain">
        <Flex
          align="center"
          justify="space-between"
          borderBottom="1px solid var(--color-border)"
        >
          <Tabs.List gap={0}>
            <TabTrigger
              value="hourly"
              label="Hourly"
              flagged={hasFlags('hourly')}
            />
            <TabTrigger
              value="scheduled"
              label="Scheduled"
              flagged={hasFlags('scheduled')}
            />
          </Tabs.List>
          <Text
            px="var(--space-3)"
            color={TABLE_TEXT}
            fontSize="var(--font-size-body-sm)"
            textDecoration="underline"
          >
            {fileName}
          </Text>
        </Flex>
        <Tabs.Content value="hourly" p={0} overflowX="auto">
          <ObservationGrid
            table="hourly"
            rows={day.hourly}
            groups={HOURLY_COLUMNS}
            rowKey={(row) => String(row.hour)}
            timeLabel={(row) => hourLabel(row.hour)}
            flags={flags}
            changes={changes}
            cellExtras={(field, value) =>
              field === 'tempF' ? tempCell(value) : {}
            }
            footer={<HourlyFooter day={day} />}
          />
        </Tabs.Content>
        <Tabs.Content value="scheduled" p={0} overflowX="auto">
          <ObservationGrid
            table="scheduled"
            rows={day.scheduled}
            groups={SCHEDULED_COLUMNS}
            rowKey={(row) => row.obsTime}
            timeLabel={(row) => row.obsTime}
            flags={flags}
            changes={changes}
          />
        </Tabs.Content>
      </Tabs.Root>
    </Box>
  );
};

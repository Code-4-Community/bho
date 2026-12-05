import { Box, Flex, Table, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import { CircleAlertIcon, CircleCheckIcon } from './icons';
import type { CellChange, CellFlag } from './types';

// Table text is Deep Blue/400 in Figma, which has no semantic token
export const TABLE_TEXT = 'var(--deep-blue-400)';

const pad = (n: number) => String(n).padStart(2, '0');

// Hour 6 is the 06:00-07:00 row, shown as "06-07"
export const hourLabel = (hour: number) => `${pad(hour)}-${pad(hour + 1)}`;

// Empty values show as "-", like the sheet
export const formatValue = (value: unknown): string =>
  value === null || value === undefined || value === '' ? '-' : String(value);

export const headerCellProps = {
  h: '44px',
  px: 'var(--space-3)',
  py: 0,
  color: 'var(--color-text-inverse)',
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--font-size-body-sm)',
  fontWeight: 'var(--font-weight-regular)',
  borderRight: '0.6px solid var(--color-border)',
  borderBottom: 'none',
  whiteSpace: 'nowrap',
} as const;

export const bodyCellProps = {
  h: '48px',
  p: 'var(--space-3)',
  bg: 'var(--color-bg-card)',
  color: TABLE_TEXT,
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--font-size-body-sm)',
  fontWeight: 'var(--font-weight-bold)',
  border: '0.3px solid var(--deep-blue-200)',
  whiteSpace: 'nowrap',
} as const;

const FlagDot = ({ reason }: { reason: string }) => (
  <Box
    as="span"
    role="img"
    aria-label={`Flagged: ${reason}`}
    flexShrink={0}
    w="7px"
    h="7px"
    borderRadius="full"
    bg="var(--color-warning)"
  />
);

// Figma has no design for a changed cell, so it follows the flagged cell with
// the info colors: the old value struck through, then the new one.
const DiffValue = ({ change }: { change: CellChange }) => (
  <Flex as="span" align="center" gap="var(--space-1)">
    <Text
      as="s"
      aria-label={`was ${formatValue(change.old)}`}
      color="var(--color-text-muted)"
      fontWeight="var(--font-weight-regular)"
    >
      {formatValue(change.old)}
    </Text>
    <Text as="span" aria-hidden color="var(--color-text-muted)">
      →
    </Text>
    <Text as="span">{formatValue(change.new)}</Text>
  </Flex>
);

interface DataCellProps {
  value: unknown;
  flag?: CellFlag;
  change?: CellChange;
  // For the day's high and low temperature
  color?: string;
  bg?: string;
  // Shown under the value, e.g. the temperature bar
  children?: ReactNode;
}

// A flagged cell has a mustard border and dot; its reason is the tooltip. A
// changed cell shows the old and the new value. A cell can be both.
export const DataCell = ({
  value,
  flag,
  change,
  color,
  bg,
  children,
}: DataCellProps) => {
  let state: 'flagged' | 'changed' | undefined;
  if (flag) state = 'flagged';
  else if (change) state = 'changed';

  return (
    <Table.Cell
      {...bodyCellProps}
      bg={
        state === 'flagged'
          ? 'var(--mustard-100)'
          : state === 'changed'
          ? 'var(--color-info-bg)'
          : bg ?? bodyCellProps.bg
      }
      boxShadow={
        state === 'flagged'
          ? 'inset 0 0 0 3px var(--color-warning)'
          : state === 'changed'
          ? 'inset 0 0 0 3px var(--color-info)'
          : undefined
      }
      title={flag?.reason}
      data-state={state}
    >
      <Flex align="center" gap="var(--space-2)">
        {change ? (
          <DiffValue change={change} />
        ) : (
          <Text as="span" color={color}>
            {formatValue(value)}
          </Text>
        )}
        {flag && <FlagDot reason={flag.reason} />}
      </Flex>
      {children}
    </Table.Cell>
  );
};

export const TempBar = ({ width, color }: { width: number; color: string }) => (
  <Box
    data-testid="temp-bar"
    mt="6px"
    h="4px"
    w={`${width}px`}
    borderRadius="full"
    bg={color}
  />
);

export const StatusCell = ({ flagged }: { flagged: boolean }) => (
  <Table.Cell {...bodyCellProps}>
    <Flex justify="center">
      {flagged ? (
        <CircleAlertIcon label="Has flagged values" />
      ) : (
        <CircleCheckIcon label="No flagged values" />
      )}
    </Flex>
  </Table.Cell>
);

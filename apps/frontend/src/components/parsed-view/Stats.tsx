import { Box, Flex, Text } from '@chakra-ui/react';
import { formatValue, hourLabel } from './cells';
import type { ParsedDay } from './types';

// The high is plain hex in Figma; the low is Blue/500
const HIGH_COLOR = '#FA4F00';
const LOW_COLOR = 'var(--blue-500)';

const Stat = ({
  label,
  value,
  caption,
  color = 'var(--color-text)',
}: {
  label: string;
  value: string;
  caption: string;
  color?: string;
}) => (
  <Box>
    <Text
      color="var(--color-text-muted)"
      fontFamily="var(--font-body)"
      fontSize="var(--font-size-body-sm)"
      fontWeight="var(--font-weight-bold)"
      lineHeight="var(--line-height)"
    >
      {label}
    </Text>
    <Text
      my="var(--space-2)"
      color={color}
      fontFamily="var(--font-heading)"
      fontSize="var(--font-size-h1)"
      fontWeight="var(--font-weight-bold)"
      lineHeight="var(--line-height)"
      whiteSpace="nowrap"
    >
      {value}
    </Text>
    <Text
      color="var(--color-text-muted)"
      fontFamily="var(--font-body)"
      fontSize="15px"
      lineHeight="var(--line-height)"
    >
      {caption}
    </Text>
  </Box>
);

// The hour the temperature was first reached, e.g. "14-15"
const hourOf = (day: ParsedDay, tempF: number | null) => {
  const row = day.hourly.find((r) => tempF !== null && r.tempF === tempF);
  return row ? hourLabel(row.hour) : '-';
};

const degrees = (tempF: number | null) => (tempF === null ? '-' : `${tempF}°F`);

// The day's high, low, sunrise, sunset and precipitation
export const Stats = ({ day }: { day: ParsedDay }) => {
  const { maxTempF, minTempF, sunrise, sunset, precipIn, precipTrace } =
    day.daily;

  return (
    <Flex columnGap="80px" rowGap="var(--space-6)" wrap="wrap">
      <Stat
        label="HIGH"
        value={degrees(maxTempF)}
        caption={hourOf(day, maxTempF)}
        color={HIGH_COLOR}
      />
      <Stat
        label="LOW"
        value={degrees(minTempF)}
        caption={hourOf(day, minTempF)}
        color={LOW_COLOR}
      />
      <Stat label="SUNRISE" value={formatValue(sunrise)} caption="EST" />
      <Stat label="SUNSET" value={formatValue(sunset)} caption="EST" />
      <Stat
        label="PRECIPITATION"
        value={precipTrace ? 'T' : precipIn === null ? '-' : `${precipIn} in`}
        caption="daily total"
      />
    </Flex>
  );
};

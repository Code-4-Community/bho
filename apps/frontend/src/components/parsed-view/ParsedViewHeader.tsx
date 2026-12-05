import { Badge, Box, Button, Flex, Heading, Text } from '@chakra-ui/react';
import { parseDate } from '@utils/date';
import { CircleAlertIcon, CircleCheckIcon, UploadIcon } from './icons';

// "2026-10-20" -> "October 20, 2026"
const formatLongDate = (date: string) =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(parseDate(date));

const buttonProps = {
  h: '40px',
  px: 'var(--space-4)',
  gap: 'var(--space-2)',
  borderRadius: 'var(--radius-sm)',
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--font-size-body-sm)',
} as const;

export interface ParsedViewHeaderProps {
  // The day shown, 'YYYY-MM-DD'
  date: string;
  // Number of flagged values. Any flag means the file has to be fixed and
  // re-uploaded, so Submit is replaced by Re-Upload.
  flaggedCount: number;
  onCancel: () => void;
  onSubmit: () => void;
  onReupload: () => void;
}

export const ParsedViewHeader = ({
  date,
  flaggedCount,
  onCancel,
  onSubmit,
  onReupload,
}: ParsedViewHeaderProps) => {
  const flagged = flaggedCount > 0;

  return (
    <Flex
      as="header"
      bg="var(--color-bg-page)"
      borderRadius="var(--radius-md)"
      pt="var(--space-10)"
      pr="15px"
      pb="18px"
      pl="var(--space-5)"
      justify="space-between"
      align="flex-end"
      gap="var(--space-5)"
    >
      <Box>
        <Flex align="center" gap="var(--space-3)" mb="var(--space-5)">
          <Heading
            as="h1"
            m={0}
            color="black"
            fontFamily="var(--font-heading)"
            fontSize="var(--font-size-h1)"
            fontWeight="var(--font-weight-bold)"
            lineHeight="var(--line-height)"
          >
            Parsed View
          </Heading>
          {flagged ? (
            <Badge
              px="var(--space-2)"
              borderRadius="var(--radius-pill)"
              border="1px solid var(--color-warning)"
              bg="var(--color-warning-bg)"
              color="var(--color-warning)"
              fontFamily="var(--font-body)"
              fontSize="14px"
              fontWeight="var(--font-weight-bold)"
              lineHeight="var(--line-height)"
            >
              Flagged
            </Badge>
          ) : (
            <CircleCheckIcon size={22} label="No flagged values" />
          )}
        </Flex>
        <Text
          color="black"
          fontFamily="var(--font-body)"
          fontSize="var(--font-size-body-lg)"
          fontWeight="var(--font-weight-bold)"
          lineHeight="var(--line-height)"
        >
          {formatLongDate(date)}
        </Text>
        {flagged && (
          <Flex
            align="center"
            gap="var(--space-2)"
            mt="var(--space-2)"
            color="black"
            fontFamily="var(--font-body)"
            fontSize="var(--font-size-body-md)"
          >
            Rejected Values
            <CircleAlertIcon size={18} />
            <span data-testid="flagged-count">{flaggedCount}</span>
          </Flex>
        )}
        <Text
          mt="var(--space-2)"
          color="var(--color-text-muted)"
          fontFamily="var(--font-body)"
          fontSize="14px"
          fontWeight="500"
          lineHeight="20px"
        >
          Values can’t be edited here. Edit the cells in the original sheet,
          export, and re-upload.
        </Text>
      </Box>
      <Flex gap="14px" flexShrink={0}>
        <Button
          {...buttonProps}
          variant="outline"
          bg="var(--color-bg-card)"
          border="1.5px solid var(--color-border)"
          color="var(--color-text)"
          onClick={onCancel}
        >
          Cancel
        </Button>
        {flagged ? (
          <Button
            {...buttonProps}
            bg="var(--color-primary)"
            color="var(--color-text-inverse)"
            onClick={onReupload}
          >
            <UploadIcon size={18} />
            Re-Upload
          </Button>
        ) : (
          <Button
            {...buttonProps}
            bg="var(--color-primary)"
            color="var(--color-text-inverse)"
            onClick={onSubmit}
          >
            Submit
          </Button>
        )}
      </Flex>
    </Flex>
  );
};

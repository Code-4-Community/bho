// Test page for the parsed view components with mock data. Only routed in dev.
import { Button, Flex } from '@chakra-ui/react';
import { useState } from 'react';
import { DailyWeatherTable } from '@components/parsed-view/DailyWeatherTable';
import { ParsedViewHeader } from '@components/parsed-view/ParsedViewHeader';
import { Stats } from '@components/parsed-view/Stats';
import {
  MOCK_CHANGES,
  MOCK_DAY,
  MOCK_FILE_NAME,
  MOCK_FLAGGED_DAY,
  MOCK_FLAGS,
} from '@components/parsed-view/mock-data';

const SCENARIOS = {
  'No changes': { day: MOCK_DAY, flags: [], changes: [] },
  'With changes': { day: MOCK_DAY, flags: [], changes: MOCK_CHANGES },
  Flagged: { day: MOCK_FLAGGED_DAY, flags: MOCK_FLAGS, changes: [] },
};

type Scenario = keyof typeof SCENARIOS;

const noop = () => undefined;

const ParsedViewPreview: React.FC = () => {
  const [scenario, setScenario] = useState<Scenario>('Flagged');
  const { day, flags, changes } = SCENARIOS[scenario];

  return (
    <main
      style={{
        padding: 'var(--space-8)',
        display: 'grid',
        gap: 'var(--space-6)',
        background: 'var(--color-bg-card)',
      }}
    >
      <Flex gap="var(--space-2)">
        {(Object.keys(SCENARIOS) as Scenario[]).map((name) => (
          <Button
            key={name}
            size="sm"
            variant={name === scenario ? 'solid' : 'outline'}
            onClick={() => setScenario(name)}
          >
            {name}
          </Button>
        ))}
      </Flex>
      <ParsedViewHeader
        date={day.daily.date}
        flaggedCount={flags.length}
        onCancel={noop}
        onSubmit={noop}
        onReupload={noop}
      />
      <Stats day={day} />
      <DailyWeatherTable
        day={day}
        fileName={MOCK_FILE_NAME}
        flags={flags}
        changes={changes}
      />
    </main>
  );
};

export default ParsedViewPreview;

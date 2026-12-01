import { Box } from '@chakra-ui/react';

/** Placeholder for pages that aren't built yet. */
const Placeholder: React.FC<{ title: string }> = ({ title }) => {
  return (
    <Box p="var(--space-6)">
      <h1>{title}</h1>
    </Box>
  );
};

export default Placeholder;

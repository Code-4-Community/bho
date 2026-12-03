import { Box, Flex } from '@chakra-ui/react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../assets/logo_name.png';
import { bodyMedium } from '../typography';

export interface NavItem {
  label: string;
  to: string;
}

/** Top-level pages, in header order. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/' },
  { label: 'Today’s Entry', to: '/today' },
  { label: 'Past Entries', to: '/entries' },
  { label: 'Historical Import', to: '/historical' },
  { label: 'Pipeline Status', to: '/pipeline' },
];

/**
 * Header
 *
 * App-wide top bar from the Figma Hi-Fis: logo (links home), the main nav links and
 * a placeholder avatar.
 *
 * Nav links are react-router `NavLink`s, so the current page gets `aria-current="page"`.
 * Active: sea green with an underline.
 * Hover: sea green, no underline.
 */
export const Header: React.FC = () => {
  return (
    <Flex
      as="header"
      align="center"
      gap="60px"
      px="var(--space-6)"
      py="var(--space-3)"
      bg="var(--color-bg-card)"
    >
      <Link to="/">
        <img
          src={logo}
          alt="Blue Hill Observatory and Science Center"
          style={{ height: 68, width: 'auto', display: 'block' }}
        />
      </Link>

      <Box as="nav" aria-label="Main">
        <Flex as="ul" listStyleType="none" m="0" p="0" gap="48px">
          {NAV_ITEMS.map(({ label, to }) => (
            <li key={to}>
              <Box
                asChild
                {...bodyMedium}
                display="inline-block"
                pb="6px"
                fontWeight="var(--font-weight-bold)"
                color="var(--color-text)"
                textDecoration="none"
                whiteSpace="nowrap"
                borderBottom="2px solid transparent"
                _hover={{ color: 'var(--color-primary)' }}
                _currentPage={{
                  color: 'var(--color-primary)',
                  borderBottomColor: 'var(--color-primary)',
                }}
              >
                {/* `end` only on Dashboard: every path starts with "/", so
                    without it Dashboard would be active on every page. The
                    others stay active on their sub-pages. */}
                <NavLink to={to} end={to === '/'}>
                  {label}
                </NavLink>
              </Box>
            </li>
          ))}
        </Flex>
      </Box>

      {/* Placeholder until there is a user menu. Decorative, so hidden. */}
      <Box
        aria-hidden="true"
        data-testid="header-avatar"
        ml="auto"
        boxSize="64px"
        flexShrink={0}
        borderRadius="full"
        bg="#d9d9d9"
      />
    </Flex>
  );
};

export default Header;

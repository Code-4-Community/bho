import type { ButtonProps, TextProps } from '@chakra-ui/react';

// Shared Chakra style props for the upload components. Every value is a CSS
// variable from styles/tokens.css (#68), so there is no second theme.

export const H2 = {
  fontFamily: 'var(--font-heading)',
  fontSize: 'var(--font-size-h2)',
  fontWeight: 'var(--font-weight-bold)',
  lineHeight: 'var(--line-height)',
} satisfies TextProps;

export const H3 = {
  ...H2,
  fontSize: 'var(--font-size-h3)',
} satisfies TextProps;

/** Figma "Body Medium", 18px. */
export const BODY_MD = {
  fontFamily: 'var(--font-body)',
  fontSize: 'var(--font-size-body-md)',
  fontWeight: 'var(--font-weight-regular)',
  lineHeight: 'var(--line-height)',
} satisfies TextProps;

/** Figma "Body Small", 16px. */
export const BODY_SM = {
  ...BODY_MD,
  fontSize: 'var(--font-size-body-sm)',
} satisfies TextProps;

/** The 28 x 22 borderless × button used in the headers and file row. */
export const closeButtonProps = {
  variant: 'plain',
  w: '28px',
  h: '22px',
  minW: 0,
  p: 0,
  color: 'var(--color-text)',
} satisfies ButtonProps;

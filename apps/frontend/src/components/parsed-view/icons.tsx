// Icons from the Figma (circle-check, circle-alert and upload), drawn inline
// so no icon package is needed.

interface IconProps {
  size?: number;
  label?: string;
}

const iconProps = ({ size = 20, label }: IconProps) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  role: label ? 'img' : undefined,
  'aria-label': label,
  'aria-hidden': label ? undefined : true,
});

export const CircleCheckIcon = (props: IconProps) => (
  <svg {...iconProps(props)} stroke="var(--color-success)">
    <circle cx="12" cy="12" r="10" fill="var(--color-success-bg)" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const CircleAlertIcon = (props: IconProps) => (
  <svg {...iconProps(props)} stroke="var(--color-warning)">
    <circle cx="12" cy="12" r="10" fill="var(--color-warning-bg)" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </svg>
);

export const UploadIcon = (props: IconProps) => (
  <svg {...iconProps(props)} stroke="currentColor">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m17 8-5-5-5 5" />
    <path d="M12 3v12" />
  </svg>
);

import type { SVGProps } from 'react';

// Custom icons from the Figma Icons frame (upload 163:9880, CSV 167:9918)
// that Lucide has no match for; use lucide-react for everything else. Colors
// come from `currentColor` / tokens so the parent can recolor them. All icons
// are decorative by default; put an aria-label on the wrapping button instead.

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'>;

/**
 * Upload arrow in a filled circle. The circle takes `currentColor`
 * (`--deep-blue-600` idle, `--blue-500` while dragging); the arrow is white.
 * Figma sets the whole group to 80% opacity.
 */
export const UploadCircleIcon: React.FC<IconProps> = (props) => (
  <svg
    width="40.5"
    height="40.5"
    viewBox="0 0 40.5 40.5"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <g opacity="0.8">
      <rect width="40.5" height="40.5" rx="20.25" fill="currentColor" />
      {/* 16.5px arrow centered in the 40.5px circle, as in the dropzone. */}
      <path
        transform="translate(12 12)"
        d="M15.75 10.75V14.0833C15.75 14.5254 15.5744 14.9493 15.2618 15.2618C14.9493 15.5744 14.5254 15.75 14.0833 15.75H2.41667C1.97464 15.75 1.55072 15.5744 1.23816 15.2618C0.925595 14.9493 0.75 14.5254 0.75 14.0833V10.75M4.08333 4.91667L8.25 0.75L12.4167 4.91667M8.25 0.75V10.75"
        stroke="var(--color-text-inverse)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

/** CSV file glyph. Figma draws it in black; it follows `currentColor`. */
export const CsvFileIcon: React.FC<IconProps> = (props) => (
  <svg
    width="21.25"
    height="22.12"
    viewBox="0 0 21.2508 22.1151"
    fill="none"
    aria-hidden="true"
    {...props}
  >
    <path
      opacity="0.2"
      d="M2.53061 11.9901V4.72007C2.53061 2.85007 2.53061 1.92007 3.10061 1.33007C3.68061 0.750071 4.62061 0.730071 6.48061 0.720071L8.68061 0.690071C9.96061 0.690071 10.6006 0.670071 11.0806 0.950071C11.3726 1.11973 11.6168 1.36054 11.7906 1.65007C12.0706 2.13007 12.0706 2.77007 12.0706 4.05007C12.0706 5.33007 12.0706 5.97007 12.3506 6.44007C12.5216 6.72838 12.7623 6.96908 13.0506 7.14007C13.5206 7.42007 14.1606 7.42007 15.4406 7.42007C16.7106 7.42007 17.3406 7.42007 17.8206 7.70007C18.1089 7.87106 18.3496 8.11176 18.5206 8.40007C18.8006 8.87007 18.8006 9.50007 18.8006 10.7801V12.0101L2.53061 11.9901Z"
      fill="currentColor"
    />
    <path
      d="M2.53061 11.9401V6.74009C2.53061 3.92009 2.53061 2.51009 3.40061 1.63009C4.28061 0.750092 5.70061 0.750092 8.53061 0.750092H10.3706C11.5906 0.750092 12.2106 0.750092 12.7606 0.980092C13.3106 1.20009 13.7406 1.64009 14.6106 2.50009L15.8306 3.72009L16.9906 4.85009C17.8906 5.72009 18.3306 6.15009 18.5606 6.71009C18.8006 7.27009 18.8006 7.90009 18.8006 9.15009V11.9401"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.8806 1.26007V3.67007C11.8806 5.56007 11.8706 6.50007 12.4606 7.09007C13.0406 7.68007 13.9906 7.68007 15.8706 7.68007H18.2906M15.5206 14.8001L18.0206 21.3601M20.5006 14.8001L18.0106 21.3601M5.62062 15.0301C5.10991 14.7699 4.54098 14.6451 3.96827 14.6677C3.39555 14.6902 2.8382 14.8593 2.34951 15.1588C1.86082 15.4583 1.45715 15.8782 1.1771 16.3783C0.897056 16.8783 0.75 17.4419 0.75 18.0151C0.75 18.5882 0.897056 19.1518 1.1771 19.6519C1.45715 20.152 1.86082 20.5718 2.34951 20.8713C2.8382 21.1708 3.39555 21.3399 3.96827 21.3625C4.54098 21.385 5.10991 21.2602 5.62062 21.0001M13.0906 15.5401C12.4446 14.9847 11.6225 14.6764 10.7706 14.6701C9.66062 14.6701 8.45062 15.2301 8.45062 16.4101C8.45062 18.9501 13.0906 16.9301 13.0906 19.5101C13.0906 20.7101 11.9006 21.3601 10.7706 21.3601C9.63062 21.3601 8.87062 21.0401 8.35062 20.3301"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

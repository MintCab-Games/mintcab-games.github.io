import type { SVGProps } from "react";

/** One icon family: 24-unit grid, rounded 2.5 strokes (STYLE_GUIDE 9.3). */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 24, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const PlayIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M7.5 5.2Q7.5 3.6 8.9 4.4L19 10.6Q20.3 11.4 19 12.2L8.9 19.4Q7.5 20.3 7.5 18.6Z" fill="currentColor" />
  </Svg>
);

export const RestartIcon = (p: IconProps) => (
  <Svg {...p} strokeWidth={3}>
    <path d="M19.2 13.4A7.4 7.4 0 1 1 15.7 6" />
    <path d="M13.4 3.6L16.4 6.1L13.9 9" />
  </Svg>
);

/** The game's bump pill icon: a little car with impact marks. */
export const BumpIcon = (p: IconProps) => (
  <Svg {...p} strokeWidth={0}>
    <path
      d="M3 14.2Q3 11.8 5.3 11.3L6.6 8.6Q7.3 7.3 8.8 7.3H12.3Q13.8 7.3 14.5 8.6L15.8 11.3Q17.6 11.8 17.6 14.2V15.4Q17.6 16.3 16.7 16.3H15.9A2.1 2.1 0 0 1 11.7 16.3H8.9A2.1 2.1 0 0 1 4.7 16.3H3.9Q3 16.3 3 15.4Z"
      fill="currentColor"
    />
    <path d="M19.4 9.6L21.6 8.4M19.6 12.6H22M19.4 15.6L21.6 16.8" stroke="currentColor" strokeWidth={2.2} />
  </Svg>
);

export const ClockIcon = (p: IconProps) => (
  <Svg {...p}>
    <circle cx={12} cy={12} r={8.2} />
    <path d="M12 7.6V12.3L15.1 14.2" />
  </Svg>
);

export const ArrowIcon = (p: IconProps) => (
  <Svg {...p} strokeWidth={3}>
    <path d="M5 12H18.5M13.5 6.8L18.8 12L13.5 17.2" />
  </Svg>
);

export const BulbIcon = (p: IconProps) => (
  <Svg {...p} strokeWidth={0}>
    <path d="M12 2.8A6.9 6.9 0 0 0 7.8 15.2V16.4H16.2V15.2A6.9 6.9 0 0 0 12 2.8Z" fill="#FFF8EC" />
    <rect x={8.4} y={17.4} width={7.2} height={3.6} rx={1.4} fill="currentColor" />
  </Svg>
);

export const OfflineIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2.8 9.4A13.5 13.5 0 0 1 7.6 6.6M10.6 5.9A13.5 13.5 0 0 1 21.2 9.4" />
    <path d="M6.2 12.9A8.4 8.4 0 0 1 9.3 11.1M13.6 10.7A8.4 8.4 0 0 1 17.8 12.9" />
    <path d="M9.6 16.3A3.6 3.6 0 0 1 14.4 16.3" />
    <path d="M4 3.6L20 20.4" />
  </Svg>
);

export const MapIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3.5 6.4L8.8 4.3L15.2 6.6L20.5 4.6V17.6L15.2 19.7L8.8 17.4L3.5 19.4Z" />
    <path d="M8.8 4.3V17.4M15.2 6.6V19.7" />
  </Svg>
);

export function StarIcon({ filled, ...p }: IconProps & { filled: boolean }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...p}>
      <path
        d="M24 5.5L29.4 16.6L41.6 18.3L32.7 26.9L34.9 39L24 33.2L13.1 39L15.3 26.9L6.4 18.3L18.6 16.6Z"
        fill={filled ? "#FFC21A" : "#D5D9E0"}
        stroke={filled ? "#D98B00" : "#BCC2CC"}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {filled && <circle cx={19.5} cy={20.5} r={2.6} fill="#fff" opacity={0.6} />}
    </svg>
  );
}

export const MailIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x={3} y={5.5} width={18} height={13} rx={3} />
    <path d="M4.5 7.5L12 13L19.5 7.5" />
  </Svg>
);

/** The game's settings gear: a chunky six-tooth cog. */
export const GearIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M8.70 6.28L10.07 5.69L10.05 2.81L13.95 2.81L13.93 5.69L15.30 6.28L16.50 7.17L18.99 5.71L20.94 9.10L18.43 10.52L18.60 12.00L18.43 13.48L20.94 14.90L18.99 18.29L16.50 16.83L15.30 17.72L13.93 18.31L13.95 21.19L10.05 21.19L10.07 18.31L8.70 17.72L7.50 16.83L5.01 18.29L3.06 14.90L5.57 13.48L5.40 12.00L5.57 10.52L3.06 9.10L5.01 5.71L7.50 7.17Z" />
    <circle cx={12} cy={12} r={2.6} />
  </Svg>
);

export const DownloadIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 4V14.5" />
    <path d="M7.5 10.5L12 15L16.5 10.5" />
    <path d="M5 19.5H19" />
  </Svg>
);

/** A warning mark for "Heads up" notes: an exclamation point, drawn to sit inside a round badge. */
export const AlertIcon = (p: IconProps) => (
  <Svg {...p} strokeWidth={3}>
    <path d="M12 6V13" />
    <circle cx={12} cy={18} r={0.6} fill="currentColor" />
  </Svg>
);

export const HomeIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M4 11L12 4L20 11V19A1.5 1.5 0 0 1 18.5 20.5H5.5A1.5 1.5 0 0 1 4 19Z" />
    <path d="M10 20.5V15.5H14V20.5" />
  </Svg>
);

/** No tracking: an eye with a slash. */
export const EyeOffIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 12Q7 5.5 12 5.5Q17 5.5 21 12Q17 18.5 12 18.5Q7 18.5 3 12Z" />
    <circle cx={12} cy={12} r={2.6} />
    <path d="M4.5 4.5L19.5 19.5" />
  </Svg>
);

export const PhoneIcon = (p: IconProps) => (
  <Svg {...p}>
    <rect x={6.5} y={2.8} width={11} height={18.4} rx={2.8} />
    <path d="M10.8 17.6H13.2" />
  </Svg>
);

/** The hint bulb as a line drawing, for light grounds (BulbIcon is the filled one for the gold hint button). */
export const BulbLineIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 3A6.4 6.4 0 0 0 8.4 14.7V16H15.6V14.7A6.4 6.4 0 0 0 12 3Z" />
    <path d="M9.4 19.8H14.6" />
  </Svg>
);

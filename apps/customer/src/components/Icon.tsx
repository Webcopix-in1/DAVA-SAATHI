import type { SVGProps } from 'react';
import { asset } from '../utils';

export type IconName =
  | 'home'
  | 'requests'
  | 'nearby'
  | 'help'
  | 'search'
  | 'phone'
  | 'map'
  | 'arrowLeft'
  | 'chevronRight'
  | 'user'
  | 'bell'
  | 'globe'
  | 'shield'
  | 'reset'
  | 'logout'
  | 'close'
  | 'plus'
  | 'minus'
  | 'send'
  | 'image'
  | 'camera'
  | 'copy'
  | 'check'
  | 'clock'
  | 'edit'
  | 'trash'
  | 'info'
  | 'pill'
  | 'prescription'
  | 'star'
  | 'qr'
  | 'chat'
  | 'sparkle'
  | 'scanDoc'
  | 'volume'
  | 'receipt'
  | 'lock';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

const paths: Record<IconName, JSX.Element> = {
  home: (
    <>
      <path d="M3.5 10.5 12 3.8l8.5 6.7" />
      <path d="M5.5 9.6v9.2a1.2 1.2 0 0 0 1.2 1.2h3.1v-5.4h4.4V20h3.1a1.2 1.2 0 0 0 1.2-1.2V9.6" />
    </>
  ),
  requests: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="3" />
      <path d="M9 9h6M9 13h6M9 17h3.5" />
    </>
  ),
  nearby: (
    <>
      <path d="M12 21s6.5-5.3 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15.7 12 21 12 21Z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.3a2.6 2.6 0 1 1 4.4 2c-.9.7-1.6 1.2-1.6 2.4" />
      <circle cx="12" cy="17" r=".6" fill="currentColor" stroke="none" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  phone: (
    <path d="M6.2 3.8h2.6l1.5 4.2-2 1.5a12.4 12.4 0 0 0 6.2 6.2l1.5-2 4.2 1.5v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.2 6a2 2 0 0 1 2-2.2Z" />
  ),
  map: (
    <>
      <path d="M3.5 6.6 9 4.5l6 2.1 5.5-2.1v12.9L15 19.5l-6-2.1-5.5 2.1V6.6Z" />
      <path d="M9 4.5v12.9M15 6.6v12.9" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
  chevronRight: <path d="m9 5 7 7-7 7" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  bell: (
    <>
      <path d="M6 17.5V11a6 6 0 1 1 12 0v6.5l1.5 1.5h-15L6 17.5Z" />
      <path d="M10 21h4" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 19 6v5.6c0 4.2-2.9 7.7-7 8.9-4.1-1.2-7-4.7-7-8.9V6l7-2.5Z" />
      <path d="m9 12 2.1 2.1L15.2 10" />
    </>
  ),
  reset: (
    <>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4" />
      <path d="M4.2 4.5v4.2H8.4" />
    </>
  ),
  logout: (
    <>
      <path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10" />
      <path d="M14.5 8 19 12l-4.5 4M19 12H9" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  send: (
    <>
      <path d="M21 3.5 10 14.5" />
      <path d="M21 3.5 14.4 21l-4.4-6.5L3.5 10 21 3.5Z" />
    </>
  ),
  image: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m4.5 17 4.6-4.2 3.7 3.2 2.7-2.3 4 3.4" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8.5h3l1.5-2h7L17 8.5h3a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17v-7A1.5 1.5 0 0 1 4 8.5Z" />
      <circle cx="12" cy="13.2" r="3.2" />
    </>
  ),
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
    </>
  ),
  check: <path d="m5 12.5 4.4 4.4L19 6.8" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.4 2" />
    </>
  ),
  edit: (
    <>
      <path d="M4 20h4.2L19 9.2a2 2 0 0 0 0-2.8l-1.4-1.4a2 2 0 0 0-2.8 0L4 15.8V20Z" />
      <path d="m13.8 6 4.2 4.2" />
    </>
  ),
  trash: (
    <>
      <path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4l.8-12" />
      <path d="M10 11v5M14 11v5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <circle cx="12" cy="8" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
  pill: (
    <>
      <rect x="3.8" y="8" width="16.4" height="8" rx="4" transform="rotate(-40 12 12)" />
      <path d="m9.2 8.4 6.4 7.2" />
    </>
  ),
  prescription: (
    <>
      <path d="M7 3.5h7.5L19 8v12.5H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" />
      <path d="M14 3.5V8h4.5M8.5 12.5h6M8.5 16h4" />
    </>
  ),
  star: <path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 4Z" />,
  qr: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1.4" />
      <rect x="14" y="4" width="6" height="6" rx="1.4" />
      <rect x="4" y="14" width="6" height="6" rx="1.4" />
      <path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM14 20h1.5M20 14v1.5" />
    </>
  ),
  chat: (
    <>
      <path d="M4.5 5.5h15a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H11l-4.5 3.5v-3.5H4.5A1.5 1.5 0 0 1 3 15V7a1.5 1.5 0 0 1 1.5-1.5Z" />
      <path d="M8 10.5h8M8 13.5h5" />
    </>
  ),
  sparkle: <path d="M12 3.5c.6 4.7 3.3 7.4 8 8-4.7.6-7.4 3.3-8 8-.6-4.7-3.3-7.4-8-8 4.7-.6 7.4-3.3 8-8Z" />,
  scanDoc: (
    <>
      <path d="M8 3.5h6l3.5 3.5V9" />
      <path d="M8 3.5H6.5A1.5 1.5 0 0 0 5 5v3" />
      <path d="M19 12v6.5a1.5 1.5 0 0 1-1.5 1.5H14" />
      <path d="M10 20H6.5A1.5 1.5 0 0 1 5 18.5V16" />
      <path d="M9 10h5M9 13.5h3.5M14 3.5V7h3.5" />
    </>
  ),
  volume: (
    <>
      <path d="M5 9.5h3l4-3.5v12l-4-3.5H5v-5Z" />
      <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3.5h12v17l-2.4-1.6L13.2 20l-2.4-1.6L8.4 20 6 18.4V3.5Z" />
      <path d="M9 8h6M9 11.5h6M9 15h3.5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
};

export function Icon({ name, size = 22, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <img
      src={asset('icons/logo.svg')}
      width={size}
      height={size}
      alt=""
      className="logo-mark"
      aria-hidden="true"
    />
  );
}

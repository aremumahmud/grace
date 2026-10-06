// Single reusable SVG icon component. All icons share one stroke style,
// matching the original site's line-icon aesthetic.

const PATHS = {
  shield: <><path d="M12 3l7 3v6c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  person: <><circle cx="12" cy="8" r="3.4" /><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" /></>,
  heart: <path d="M12 20s-6.5-4-6.5-8.6A3.4 3.4 0 0112 9.6a3.4 3.4 0 016.5 1.8C18.5 16 12 20 12 20z" />,
  utensils: <><path d="M5 3v8a2.5 2.5 0 005 0V3" /><path d="M7.5 3v8" /><path d="M17 3c-1.5 1.5-2 3.5-2 5.5 0 1.6.8 2.5 2 2.5V3z" /><path d="M17 11v10" /><path d="M7.5 11v10" /></>,
  home: <><path d="M4 21V10l8-6 8 6v11" /><path d="M9.5 21v-6h5v6" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 19c0-3.2 2.7-5.2 6-5.2s6 2 6 5.2" /><circle cx="17.5" cy="9" r="2.4" /><path d="M16 14.2c2.9.2 5 2.2 5 4.8" /></>,
  pill: <><rect x="3" y="9" width="18" height="6" rx="3" /><path d="M12 9v6" /></>,
  clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5h6V7H9z" /><path d="M9 11h6M9 15h4" /></>,
  brain: <><path d="M9 4a3 3 0 00-3 3 3 3 0 00-1 5.6A3 3 0 007 18a3 3 0 005 1.4V4.6A3 3 0 009 4z" /><path d="M15 4a3 3 0 013 3 3 3 0 011 5.6A3 3 0 0117 18a3 3 0 01-5 1.4" /></>,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 12.2l2.4 2.4 4.6-4.9" /></>,
  phone: <path d="M4.5 5.2c0 8.6 5.7 14.3 14.3 14.3l1.9-2.9-3.9-1.9-1.9 1.9c-2.9-1-5.7-3.8-6.7-6.7l1.9-1.9L8.2 4z" />,
  medal: <><circle cx="12" cy="15" r="5.2" /><path d="M8.4 10.4L6 3h12l-2.4 7.4" /><path d="M12 12.6l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2L9.1 14.8l2-.3z" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 1.8" /></>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" /><circle cx="12" cy="10" r="2.6" /></>,
  hands: <path d="M12 20.4S3.8 15 3.8 9.5A4.3 4.3 0 0112 7.4a4.3 4.3 0 018.2 2.1C20.2 15 12 20.4 12 20.4z" />,
  arrow: <path d="M5 12h13M13 6.5l5.5 5.5L13 17.5" />,
  refresh: <><path d="M4 9V8a3 3 0 013-3h10l-2.5-2.5" /><path d="M20 15v1a3 3 0 01-3 3H7l2.5 2.5" /></>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M2.5 9.5h19" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  book: <><path d="M12 4l9 4.5-9 4.5-9-4.5z" /><path d="M6.5 10.5V16c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 7l8 6 8-6" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  close: <><path d="M6 6l12 12M18 6L6 18" /></>,
  chevron: <path d="M6 9l6 6 6-6" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
  quote: <path d="M9.5 7C6.5 8 5 10.3 5 13.8V17h4.3v-4.2H7.6c0-2 .9-3.3 2.8-3.9zM18.5 7c-3 1-4.5 3.3-4.5 6.8V17h4.3v-4.2h-1.7c0-2 .9-3.3 2.8-3.9z" />,
  star: <path d="M12 3.2l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16l-5.1 2.6 1.1-5.6-4.2-3.9 5.7-.7z" />,
};

export default function Icon({ name, size = 20, className = '', ...rest }) {
  const path = PATHS[name] || PATHS.check;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {path}
    </svg>
  );
}

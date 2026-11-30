// Small line icons used across the site (24x24 viewBox, stroke = currentColor).

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

type SizeProps = { size?: number; width?: number };

export const SearchIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" {...base} strokeWidth="1.8">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

export const UserIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" {...base} strokeWidth="1.8">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
  </svg>
);

export const BagIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" {...base} strokeWidth="1.8">
    <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const PlusIcon = ({ size = 20, width = 2 }: SizeProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={width}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const CloseIcon = ({ size = 20, width = 2 }: SizeProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={width}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const CheckIcon = ({ size = 20, width = 2.2 }: SizeProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={width}>
    <path d="M5 12l5 5 9-10" />
  </svg>
);

export const WarnIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...base} strokeWidth="2" style={{ flex: "none", marginTop: 1 }}>
    <path d="M12 3l10 18H2z" />
    <path d="M12 10v5M12 18h.01" />
  </svg>
);

export const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...base} strokeWidth="2">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const TruckIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth="1.8">
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);

export const PencilIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth="1.8">
    <path d="M4 20l4-1 11-11-3-3L5 16z" />
  </svg>
);

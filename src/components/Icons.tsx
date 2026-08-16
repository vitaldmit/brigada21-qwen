type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Фирменный знак — каска на графитовой плашке */
export function LogoMark({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#212327" />
      <path
        d="M10.5 25.5a9.5 9.5 0 0 1 19 0"
        fill="none"
        stroke="#e45a12"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M20 14.5v11" stroke="#e45a12" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M7.5 25.5h25"
        fill="none"
        stroke="#f1f0ea"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M13 31.5h14" stroke="#6b6e74" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HouseIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M3.5 11.5 12 4l8.5 7.5" />
      <path d="M5.8 9.8v9.7h12.4V9.8" />
      <path d="M10 19.5v-4.8h4v4.8" />
      <path d="M12 4V2.2" />
    </svg>
  );
}

export function FoundationIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M8 12V6.5h8V12" />
      <rect x="4" y="12" width="16" height="4.5" />
      <path d="M3 20.2l2.4-2.4M8 20.2l2.4-2.4M13 20.2l2.4-2.4M18 20.2l2.4-2.4" />
    </svg>
  );
}

export function BlockIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <rect x="3.5" y="7.5" width="17" height="9" rx="1" />
      <circle cx="9" cy="12" r="1.2" />
      <circle cx="15" cy="12" r="1.2" />
      <path d="M3.5 19.8h17" strokeDasharray="2.5 2.2" />
    </svg>
  );
}

export function BrickIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="14" />
      <path d="M3.5 9.7h17M3.5 14.3h17M12 5v4.7M7.5 9.7v4.6M16.5 9.7v4.6M12 14.3V19" />
    </svg>
  );
}

export function RoofIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M3.5 13 12 5.5 20.5 13" />
      <path d="M6 11v8.5h12V11" />
      <path d="M12 7.6v11.9" />
      <path d="M6 15.2h12" strokeDasharray="2.4 2.2" />
    </svg>
  );
}

export function FinishIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <rect x="3.5" y="4.5" width="13" height="5.5" rx="1.5" />
      <path d="M16.5 7.2H20v5h-9.4v3.3" />
      <rect x="9" y="15.5" width="3.2" height="5" rx="1" />
    </svg>
  );
}

export function ExtensionIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M4 19.5V9.7l5.5-4.4 5.5 4.4v9.8" />
      <path d="M4 19.5h16.5" />
      <path d="M15 13h5.5v6.5" strokeDasharray="2.5 2.2" />
      <path d="M15 13l2.75-2.2L20.5 13" strokeDasharray="2.5 2.2" />
      <path d="M8 19.5v-4h3v4" />
    </svg>
  );
}

export function KeyIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <circle cx="8" cy="8.3" r="4.1" />
      <circle cx="8" cy="8.3" r="1.2" />
      <path d="M11 11.4 19.6 20M16.2 16.6l2.1-2.1M13.6 14l2.1-2.1" />
    </svg>
  );
}

export function PhoneIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M6.9 3.6c.6 0 1.1.4 1.3 1l.9 2.6c.2.5.05 1.1-.35 1.5L7.4 9.9a12.8 12.8 0 0 0 6.7 6.7l1.2-1.35c.4-.4 1-.55 1.5-.35l2.6.9c.6.2 1 .7 1 1.3v2.2c0 .9-.7 1.6-1.6 1.5C10.6 20.2 3.8 13.4 3.2 5.2c-.1-.9.6-1.6 1.5-1.6h2.2z" />
    </svg>
  );
}

export function MailIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="m4.5 7.2 7.5 5.8 7.5-5.8" />
    </svg>
  );
}

export function TelegramIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="m3.5 11.2 17-6.7L14 21l-3.4-6.2L3.5 11.2z" />
      <path d="M20.5 4.5 10.6 14.8" />
    </svg>
  );
}

export function MaxIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M4 5.5h16V16h-7.8L7.5 19.8V16H4z" />
      <path d="M8.3 13.2V8.6l3.7 3.4 3.7-3.4v4.6" />
    </svg>
  );
}

export function MenuIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M4 8.2h16M4 15.8h10" />
    </svg>
  );
}

export function CloseIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <path d="M4 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.2" />
    </svg>
  );
}

export function GlobeIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5c2.7 2.6 4 5.5 4 8.5s-1.3 5.9-4 8.5c-2.7-2.6-4-5.5-4-8.5s1.3-5.9 4-8.5z" />
    </svg>
  );
}

export function RulerIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      <rect x="2.5" y="9" width="19" height="6.5" rx="1" />
      <path d="M6.3 9v2.6M10.1 9v4M13.9 9v2.6M17.7 9v4" />
    </svg>
  );
}

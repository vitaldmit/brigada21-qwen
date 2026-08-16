import type { ReactNode } from "react";
import { SITE, hasMax, hasTelegram } from "../config/site";
import { useToast } from "./Toast";
import { ArrowRightIcon, MailIcon, MaxIcon, PhoneIcon, TelegramIcon } from "./Icons";

/* ---------- Заголовок секции ---------- */

type SectionHeadProps = {
  no: string;
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
};

export function SectionHead({ no, kicker, title, lead, dark = false }: SectionHeadProps) {
  return (
    <div className="max-w-2xl">
      <p
        className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.28em] ${
          dark ? "text-sheet/55" : "text-muted"
        }`}
      >
        <span className="inline-block h-2.5 w-2.5 bg-accent" aria-hidden="true" />
        {no} / {kicker}
      </p>
      <h2
        className={`mt-4 font-display text-[clamp(1.9rem,4.6vw,3.1rem)] font-semibold uppercase leading-[1.04] tracking-tight ${
          dark ? "text-sheet" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-sheet/65" : "text-ink-soft"}`}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/* ---------- Угловые метки «чертёжного листа» ---------- */

export function SheetCorners({ className = "" }: { className?: string }) {
  const corner = "pointer-events-none absolute z-10 h-4 w-4 border-accent";
  return (
    <span aria-hidden="true" className={className}>
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />
    </span>
  );
}

/* ---------- Кнопки ---------- */

type CallBtnProps = {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
  withIcon?: boolean;
};

export function CallBtn({ size = "md", label = "Позвонить", className = "", withIcon = true }: CallBtnProps) {
  const sizes = {
    sm: "min-h-[44px] px-4 text-sm gap-2",
    md: "min-h-[52px] px-6 text-[15px] gap-2.5",
    lg: "min-h-[56px] px-7 text-base gap-3",
  }[size];
  return (
    <a
      href={SITE.phoneHref}
      className={`inline-flex items-center justify-center bg-accent font-bold tracking-wide text-sheet transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-deep hover:shadow-[6px_6px_0_0_rgba(33,35,39,0.9)] active:translate-y-0 active:shadow-none ${sizes} ${className}`}
    >
      {withIcon ? <PhoneIcon className="h-[1.15em] w-[1.15em] shrink-0" /> : null}
      {label}
    </a>
  );
}

type GhostBtnProps = {
  href: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  external?: boolean;
};

export function GhostBtn({ href, children, dark = false, className = "", external = false }: GhostBtnProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 px-5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
        dark
          ? "border border-coal-line bg-coal-2 text-sheet hover:border-accent hover:text-accent"
          : "border border-ink/25 bg-sheet text-ink hover:border-accent hover:text-accent-deep"
      } ${className}`}
    >
      {children}
    </a>
  );
}

export function EmailBtn({ dark = false, className = "", label = "Email" }: { dark?: boolean; className?: string; label?: string }) {
  return (
    <GhostBtn href={`mailto:${SITE.email}`} dark={dark} className={className}>
      <MailIcon className="h-5 w-5 shrink-0" />
      {label}
    </GhostBtn>
  );
}

/* ---------- Кнопки Telegram и MAX ---------- */

type MessengerKind = "telegram" | "max";

type MessengerButtonProps = {
  kind: MessengerKind;
  variant?: "ghost" | "dark" | "icon-dark";
  className?: string;
};

/**
 * Кнопка мессенджера. Если ссылка задана в src/config/site.ts — ведёт на неё.
 * Пока ссылки нет, честно сообщает об этом (без выдуманных адресов).
 */
export function MessengerButton({ kind, variant = "ghost", className = "" }: MessengerButtonProps) {
  const { show } = useToast();
  const isTelegram = kind === "telegram";
  const label = isTelegram ? "Telegram" : "MAX";
  const url = isTelegram ? SITE.telegramUrl : SITE.maxUrl;
  const ready = isTelegram ? hasTelegram : hasMax;
  const Icon = isTelegram ? TelegramIcon : MaxIcon;

  const styles = {
    ghost: "border border-ink/25 bg-sheet text-ink hover:border-accent hover:text-accent-deep",
    dark: "border border-coal-line bg-coal-2 text-sheet hover:border-accent hover:text-accent",
    "icon-dark": "border border-coal-line bg-coal-2 text-sheet hover:border-accent hover:text-accent",
  }[variant];

  const iconOnly = variant === "icon-dark";

  if (!ready) {
    return (
      <button
        type="button"
        onClick={() =>
          show(
            isTelegram
              ? "Ссылка на Telegram скоро появится. Пока удобнее позвонить или написать на почту."
              : "Ссылка на MAX скоро появится. Пока удобнее позвонить или написать на почту.",
          )
        }
        aria-label={`${label} — ссылка скоро появится`}
        className={`inline-flex items-center justify-center gap-2.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${styles} ${
          iconOnly ? "h-12 w-12 shrink-0" : "min-h-[52px] px-5 text-[15px]"
        } ${className}`}
      >
        <Icon className="h-5 w-5 shrink-0" />
        {iconOnly ? null : (
          <span className="flex items-center gap-2">
            {label}
            <span className="blink inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </span>
        )}
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex items-center justify-center gap-2.5 font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${styles} ${
        iconOnly ? "h-12 w-12 shrink-0" : "min-h-[52px] px-5 text-[15px]"
      } ${className}`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      {iconOnly ? null : label}
    </a>
  );
}

/* ---------- Строка «прямая связь» ---------- */

export function DirectLine({ dark = false }: { dark?: boolean }) {
  return (
    <p className={`font-mono text-[13px] leading-relaxed ${dark ? "text-sheet/55" : "text-muted"}`}>
      Прямая связь — без форм и заявок:{" "}
      <a
        href={`mailto:${SITE.email}`}
        className={`inline-flex items-center gap-1 font-medium underline decoration-accent decoration-2 underline-offset-4 transition-colors ${
          dark ? "text-sheet hover:text-accent" : "text-ink hover:text-accent-deep"
        }`}
      >
        {SITE.email}
        <ArrowRightIcon className="h-3.5 w-3.5" />
      </a>
    </p>
  );
}

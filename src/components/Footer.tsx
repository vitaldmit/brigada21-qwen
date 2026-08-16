import { SITE } from "../config/site";
import { LogoMark, PhoneIcon } from "./Icons";
import { CallBtn, MessengerButton } from "./Shared";

const MENU = [
  { href: "#top", label: "Главная" },
  { href: "#services", label: "Услуги" },
  { href: "#works", label: "Работы" },
  { href: "#about", label: "О нас" },
  { href: "#contacts", label: "Контакты" },
];

const SERVICES_SHORT = [
  "Строительство домов",
  "Фундаментные работы",
  "Кладка газобетона",
  "Кирпичная кладка",
  "Кровельные работы",
  "Ремонт и отделка",
  "Пристройки",
  "Строительство под ключ",
];

export default function Footer() {
  return (
    <footer className="bg-coal text-sheet">
      <div className="u-hazard h-2 w-full" aria-hidden="true" />
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.65fr_0.85fr_1.05fr] lg:gap-12">
        {/* Бренд */}
        <div>
          <a href="#top" className="flex items-center gap-3" aria-label="Строительная бригада — наверх">
            <LogoMark className="h-11 w-11 shrink-0" />
            <span>
              <span className="block font-display text-lg font-semibold uppercase leading-tight tracking-wide">
                Строительная бригада
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-sheet/50">
                {SITE.domain}
              </span>
            </span>
          </a>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-sheet/55">
            Строительство, ремонт и отделка домов. Фундаменты, кладка, кровля, пристройки и работы
            под ключ.
          </p>
        </div>

        {/* Меню */}
        <nav aria-label="Меню в подвале">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-sheet/45">
            Меню
          </h2>
          <ul className="mt-4 space-y-2.5">
            {MENU.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-sheet/80 transition-colors hover:text-accent"
                >
                  <span className="h-1 w-1 rotate-45 bg-accent" aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Услуги */}
        <nav aria-label="Услуги в подвале">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-sheet/45">
            Услуги
          </h2>
          <ul className="mt-4 space-y-2.5">
            {SERVICES_SHORT.map((item) => (
              <li key={item}>
                <a
                  href="#services"
                  className="text-sm text-sheet/60 transition-colors hover:text-accent"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Контакты */}
        <div>
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-sheet/45">
            Контакты
          </h2>
          <a
            href={SITE.phoneHref}
            className="mt-4 inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight transition-colors hover:text-accent"
          >
            <PhoneIcon className="h-5 w-5 text-accent" />
            {SITE.phoneDisplay}
          </a>
          <p className="mt-2">
            <a
              href={`mailto:${SITE.email}`}
              className="font-mono text-sm text-sheet/65 underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              {SITE.email}
            </a>
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <CallBtn size="sm" />
            <MessengerButton kind="telegram" variant="dark" className="min-h-[44px] px-4 text-sm" />
            <MessengerButton kind="max" variant="dark" className="min-h-[44px] px-4 text-sm" />
          </div>
        </div>
      </div>

      <div className="border-t border-coal-3">
        <div className="wrap flex flex-col items-start justify-between gap-2 py-5 font-mono text-xs text-sheet/45 sm:flex-row sm:items-center">
          <p>© 2026 Строительная бригада</p>
          <p>
            {SITE.domain} — строительство и ремонт домов ·{" "}
            <a href={SITE.phoneHref} className="transition-colors hover:text-accent">
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

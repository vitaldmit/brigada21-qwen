import { useEffect, useState } from "react";
import { SITE } from "../config/site";
import { CloseIcon, LogoMark, MenuIcon, PhoneIcon } from "./Icons";
import { CallBtn, MessengerButton } from "./Shared";

const NAV = [
  { id: "top", label: "Главная" },
  { id: "services", label: "Услуги" },
  { id: "works", label: "Работы" },
  { id: "about", label: "О нас" },
  { id: "contacts", label: "Контакты" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Подсветка активного раздела при прокрутке.
     Детерминированный расчёт: активной считается последняя секция
     (в порядке следования на странице), чей верх поднялся выше
     «якорной линии» под шапкой. Порядок пунктов меню и порядок секций
     на странице отличаются, поэтому секции сортируются по фактической
     позиции в документе. */
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const anchor = scrollY + 130; // линия чуть ниже фиксированной шапки

      const sections = NAV.map((item) => {
        const el = document.getElementById(item.id);
        return el
          ? { id: item.id, top: el.getBoundingClientRect().top + scrollY }
          : null;
      }).filter((x): x is { id: string; top: number } => Boolean(x));

      sections.sort((a, b) => a.top - b.top);

      let current = NAV[0].id;
      for (const section of sections) {
        if (section.top <= anchor) current = section.id;
      }
      // В самом низу страницы (футер) закрепляем нижнюю секцию
      const doc = document.documentElement;
      if (scrollY + window.innerHeight >= doc.scrollHeight - 4 && sections.length > 0) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "border-line bg-paper/95 shadow-[0_10px_30px_rgba(33,35,39,0.08)]" : "border-transparent bg-paper"
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-3 lg:h-20">
        {/* Логотип */}
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Строительная бригада — на главную">
          <LogoMark className="h-10 w-10 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-display text-[17px] font-semibold uppercase leading-tight tracking-wide text-ink">
              Строительная бригада
            </span>
            <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
              {SITE.domain}
            </span>
          </span>
        </a>

        {/* Навигация (desktop) */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основное меню">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative px-3 py-2 text-sm font-semibold transition-colors ${
                active === item.id ? "text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-0.5 h-0.5 bg-accent transition-transform duration-300 ${
                  active === item.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Контакты (desktop) */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phoneHref}
            className="font-mono text-[15px] font-bold tracking-tight text-ink transition-colors hover:text-accent-deep"
          >
            {SITE.phoneDisplay}
          </a>
          <CallBtn size="sm" />
        </div>

        {/* Мобильные кнопки */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={SITE.phoneHref}
            aria-label={`Позвонить: ${SITE.phoneDisplay}`}
            className="grid h-11 w-11 place-items-center border border-ink/20 bg-sheet text-ink transition-colors hover:border-accent hover:text-accent-deep"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center border border-ink/20 bg-sheet text-ink transition-colors hover:border-accent hover:text-accent-deep"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      <div
        className={`overflow-hidden border-line bg-paper transition-[max-height] duration-300 ease-out lg:hidden ${
          open ? "max-h-[560px] border-t" : "max-h-0"
        }`}
      >
        <nav className="wrap flex flex-col py-2" aria-label="Мобильное меню">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between border-b border-line/70 py-3.5 font-display text-lg font-medium uppercase tracking-wide transition-colors ${
                active === item.id ? "text-accent-deep" : "text-ink"
              }`}
            >
              {item.label}
              <span className="h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden="true" />
            </a>
          ))}
          <div className="flex flex-col gap-2.5 py-4">
            <CallBtn className="w-full" />
            <div className="grid grid-cols-2 gap-2.5">
              <MessengerButton kind="telegram" className="w-full" />
              <MessengerButton kind="max" className="w-full" />
            </div>
            <a
              href={`mailto:${SITE.email}`}
              className="text-center font-mono text-sm font-medium text-muted underline decoration-accent decoration-2 underline-offset-4"
            >
              {SITE.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

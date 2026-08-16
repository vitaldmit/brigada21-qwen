import type { CSSProperties } from "react";
import { IMAGES, SITE } from "../config/site";
import Reveal from "./Reveal";
import { CheckIcon } from "./Icons";
import { CallBtn, DirectLine, MessengerButton, SheetCorners } from "./Shared";

const HERO_LINES = [
  { text: "Строительство", d: 80 },
  { text: "и ремонт домов", d: 220 },
];

const SPEC = [
  "Фундаментные работы",
  "Кладка: газобетон и кирпич",
  "Кровельные работы",
  "Ремонт и отделка",
];

export default function Hero() {
  return (
    <section id="top" className="u-grid relative scroll-mt-20 overflow-hidden">
      <div className="wrap grid items-stretch gap-10 pb-14 pt-[104px] lg:grid-cols-[1.04fr_0.96fr] lg:gap-14 lg:pb-20 lg:pt-[136px]">
        {/* Левая колонка */}
        <div className="flex flex-col justify-center">
          <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-muted">
            <span className="inline-block h-2.5 w-2.5 bg-accent" aria-hidden="true" />
            {SITE.domain} · строительные работы
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.35rem,9vw,5.1rem)] font-semibold uppercase leading-[1.02] tracking-tight text-ink">
            {HERO_LINES.map((line) => (
              <span key={line.text} className="mask-line" style={{ "--d": `${line.d}ms` } as React.CSSProperties}>
                <span>
                  {line.text === "и ремонт домов" ? (
                    <>
                      и ремонт <span className="text-accent">домов</span>
                    </>
                  ) : (
                    line.text
                  )}
                </span>
              </span>
            ))}
          </h1>

          <Reveal delay={250}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              Фундаменты, кладка, кровля, отделка, пристройки и строительство под ключ.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CallBtn size="lg" />
              <MessengerButton kind="telegram" />
              <MessengerButton kind="max" />
            </div>
          </Reveal>

          <Reveal delay={460}>
            <div className="mt-8">
              <DirectLine />
            </div>
          </Reveal>
        </div>

        {/* Правая колонка — фото объекта */}
        <Reveal delay={180} className="relative">
          <div className="relative h-full min-h-[300px] overflow-hidden border border-line bg-coal-2 sm:min-h-[360px]">
            <img
              src={IMAGES.hero}
              alt="Дом из газобетона на этапе строительства: стены, леса и кровельные балки"
              className="kenburns absolute inset-0 h-full w-full object-cover"
              width={1600}
              height={1000}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-tr from-coal/70 via-coal/10 to-transparent"
            />

            {/* Карточка «направления в работе» */}
            <div className="absolute bottom-4 left-4 right-4 border-l-4 border-accent bg-coal/95 p-5 text-sheet sm:right-auto sm:w-[320px]">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-sheet/55">
                Наряд № 21 — направления
              </p>
              <ul className="mt-3 space-y-2">
                {SPEC.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-semibold">
                    <span className="grid h-5 w-5 shrink-0 place-items-center bg-accent text-sheet">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="u-hazard mt-4 h-1.5 w-full" aria-hidden="true" />
            </div>

            <SheetCorners />
          </div>

          {/* Подпись под фото */}
          <p className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>Объект: частный дом</span>
            <span className="text-accent-deep">лист 01</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

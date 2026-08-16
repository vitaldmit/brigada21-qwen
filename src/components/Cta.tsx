import { SITE } from "../config/site";
import Reveal from "./Reveal";
import { CallBtn, EmailBtn, MessengerButton } from "./Shared";

export default function Cta() {
  return (
    <section className="relative overflow-hidden bg-coal text-sheet" aria-label="Приглашение к звонку">
      <div className="u-hazard h-3 w-full" aria-hidden="true" />

      <div className="u-grid-dark relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-10 select-none font-display text-[11rem] font-bold leading-none text-sheet/[0.045] sm:text-[15rem]"
        >
          21
        </span>

        <div className="wrap grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <Reveal>
            <div>
              <p className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-sheet/55">
                <span className="inline-block h-2.5 w-2.5 bg-accent" aria-hidden="true" />
                прямой контакт
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,5.2vw,3.4rem)] font-semibold uppercase leading-[1.04] tracking-tight">
                Планируете строительство <span className="text-accent">или ремонт?</span>
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-sheet/65">
                Позвоните и расскажите, какие работы необходимо выполнить.
              </p>
              <a
                href={SITE.phoneHref}
                className="mt-7 inline-block font-display text-3xl font-semibold tracking-tight text-sheet transition-colors hover:text-accent sm:text-4xl"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="flex flex-col gap-3">
              <CallBtn size="lg" label="Позвонить" className="w-full" />
              <div className="grid grid-cols-2 gap-3">
                <MessengerButton kind="telegram" variant="dark" className="w-full" />
                <MessengerButton kind="max" variant="dark" className="w-full" />
              </div>
              <EmailBtn dark label={SITE.email} className="w-full" />
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-sheet/40">
                без форм — только прямая связь
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="u-hazard h-3 w-full" aria-hidden="true" />
    </section>
  );
}

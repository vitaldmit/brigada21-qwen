import { SITE } from "../config/site";
import Reveal from "./Reveal";
import { CallBtn, DirectLine, MessengerButton, SectionHead, SheetCorners } from "./Shared";
import { GlobeIcon, MailIcon, PhoneIcon } from "./Icons";

export default function Contacts() {
  return (
    <section id="contacts" className="u-grid scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHead
              no="05"
              kicker="контакты"
              title={
                <>
                  Свяжитесь <span className="text-accent">удобным способом</span>
                </>
              }
              lead="Телефон — самый быстрый способ обсудить задачу. Также можно написать на почту или в мессенджер."
            />
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-9 grid grid-cols-2 gap-3">
              <MessengerButton kind="telegram" />
              <MessengerButton kind="max" />
            </div>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9">
              <DirectLine />
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="relative border border-line bg-coal p-6 text-sheet sm:p-9">
            <SheetCorners />
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-sheet/50">
              Прямые контакты — {SITE.domain}
            </p>

            <div className="mt-6 divide-y divide-coal-3">
              {/* Телефон */}
              <div className="flex flex-col gap-3 py-5 first:pt-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-coal-line text-accent">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-sheet/50">Телефон</p>
                    <a
                      href={SITE.phoneHref}
                      className="block truncate font-display text-2xl font-semibold tracking-tight transition-colors hover:text-accent sm:text-[1.7rem]"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </div>
                <CallBtn size="sm" className="shrink-0" />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-coal-line text-accent">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-sheet/50">Email</p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="block truncate font-display text-xl font-semibold tracking-tight transition-colors hover:text-accent sm:text-2xl"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-coal-line bg-coal-2 px-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  Написать
                </a>
              </div>

              {/* Сайт */}
              <div className="flex flex-col gap-3 py-5 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center border border-coal-line text-accent">
                    <GlobeIcon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-sheet/50">Сайт</p>
                    <a
                      href={SITE.domainUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block truncate font-display text-xl font-semibold tracking-tight transition-colors hover:text-accent sm:text-2xl"
                    >
                      {SITE.domain}
                    </a>
                  </div>
                </div>
                <span className="inline-flex min-h-[44px] shrink-0 items-center justify-center border border-dashed border-coal-line px-4 font-mono text-[11px] uppercase tracking-[0.18em] text-sheet/50">
                  вы уже здесь
                </span>
              </div>
            </div>

            <div className="u-hazard mt-7 h-1.5 w-full" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

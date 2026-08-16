import type { ComponentType } from "react";
import { IMAGES, SITE } from "../config/site";
import Reveal from "./Reveal";
import { SectionHead } from "./Shared";
import {
  ArrowRightIcon,
  BlockIcon,
  BrickIcon,
  ExtensionIcon,
  FinishIcon,
  FoundationIcon,
  HouseIcon,
  KeyIcon,
  RoofIcon,
} from "./Icons";

type Service = {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
};

const SERVICES: Service[] = [
  {
    icon: FoundationIcon,
    title: "Фундаментные работы",
    text: "Устройство и подготовка оснований для частных домов, пристроек и других строительных объектов.",
  },
  {
    icon: BlockIcon,
    title: "Кладка газобетона",
    text: "Возведение стен и перегородок из газобетонных блоков.",
  },
  {
    icon: BrickIcon,
    title: "Кирпичная кладка",
    text: "Кладка кирпичных стен, перегородок и других конструкций.",
  },
  {
    icon: RoofIcon,
    title: "Кровельные работы",
    text: "Монтаж и ремонт кровельных конструкций и покрытий.",
  },
  {
    icon: FinishIcon,
    title: "Ремонт и отделка",
    text: "Выполнение строительных, ремонтных и отделочных работ.",
  },
  {
    icon: ExtensionIcon,
    title: "Пристройки",
    text: "Строительство пристроек к существующим домам и другим зданиям.",
  },
];

function ServiceCard({ service, index, delay }: { service: Service; index: number; delay: number }) {
  const Icon = service.icon;
  return (
    <Reveal delay={delay} className="h-full">
      <article className="card-lift group relative flex h-full flex-col border border-line bg-sheet p-6 sm:p-7">
        <span
          aria-hidden="true"
          className="absolute right-0 top-0 h-0 w-0 border-l-[26px] border-t-[26px] border-l-transparent border-t-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-xs font-bold tracking-[0.2em] text-muted">
            {String(index).padStart(2, "0")}
          </span>
          <span className="grid h-12 w-12 shrink-0 place-items-center border border-line text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-sheet">
            <Icon className="h-6 w-6" />
          </span>
        </div>
        <h3 className="mt-5 font-display text-[1.35rem] font-medium uppercase leading-snug tracking-wide text-ink">
          {service.title}
        </h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{service.text}</p>
        <a
          href={SITE.phoneHref}
          className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent-deep"
        >
          Обсудить работу
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </article>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              no="01"
              kicker="наши услуги"
              title={
                <>
                  Что мы строим <span className="text-accent">и делаем</span>
                </>
              }
              lead="Восемь основных направлений — от отдельного вида работ до комплекса под ключ."
            />
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-3 border border-ink/25 bg-sheet px-5 py-3.5 font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-deep lg:inline-flex"
            >
              Обсудить строительство
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Главная карточка — Строительство домов */}
          <Reveal className="h-full md:col-span-2">
            <article className="card-lift group relative flex h-full flex-col overflow-hidden border border-line bg-sheet sm:flex-row">
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 z-10 h-0 w-0 border-l-[26px] border-t-[26px] border-l-transparent border-t-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-muted">01</span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center border border-line text-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-sheet">
                    <HouseIcon className="h-6 w-6" />
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.6rem] font-medium uppercase leading-snug tracking-wide text-ink sm:text-[1.8rem]">
                  Строительство домов
                </h3>
                <p className="mt-3 max-w-md flex-1 text-[15px] leading-relaxed text-muted">
                  Строительство частных домов с выполнением основных строительных работ — от основания
                  до готового объекта.
                </p>
                <a
                  href={SITE.phoneHref}
                  className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent-deep"
                >
                  Обсудить строительство
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
              <div className="relative min-h-[200px] overflow-hidden border-t border-line sm:min-h-0 sm:w-[42%] sm:border-l sm:border-t-0">
                <img
                  src={IMAGES.dom}
                  alt="Готовый частный дом с тёплым фасадом и двускатной кровлей"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={800}
                />
              </div>
            </article>
          </Reveal>

          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i + 2} delay={(i % 3) * 80} />
          ))}

          {/* Тёмная карточка — Под ключ */}
          <Reveal className="h-full md:col-span-2">
            <article className="card-lift card-lift-dark group relative flex h-full flex-col border border-coal-3 bg-coal p-6 text-sheet sm:p-8">
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 h-0 w-0 border-l-[26px] border-t-[26px] border-l-transparent border-t-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs font-bold tracking-[0.2em] text-sheet/50">08</span>
                <span className="grid h-12 w-12 shrink-0 place-items-center border border-coal-line text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-sheet">
                  <KeyIcon className="h-6 w-6" />
                </span>
              </div>
              <h3 className="mt-5 font-display text-[1.6rem] font-medium uppercase leading-snug tracking-wide sm:text-[1.8rem]">
                Строительство под ключ
              </h3>
              <p className="mt-3 max-w-lg flex-1 text-[15px] leading-relaxed text-sheet/60">
                Комплексное выполнение строительных работ в рамках одного проекта — фундамент, стены,
                кровля и отделка связаны в единый процесс.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {["Фундамент", "Стены", "Кровля", "Отделка"].map((chip) => (
                  <li
                    key={chip}
                    className="border border-coal-line px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-sheet/70 transition-colors duration-300 group-hover:border-accent/60"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

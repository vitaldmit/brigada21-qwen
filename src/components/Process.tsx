import { IMAGES } from "../config/site";
import Reveal from "./Reveal";
import { SectionHead, SheetCorners } from "./Shared";
import { ArrowRightIcon, RulerIcon } from "./Icons";

const CHAIN = ["Фундамент", "Стены", "Кровля", "Отделка", "Готовый объект"];

const STAGES = [
  {
    title: "Фундамент",
    text: "Устройство и подготовка оснований для частных домов, пристроек и других строительных объектов.",
  },
  {
    title: "Стены",
    text: "Кладка из газобетонных блоков и кирпича — несущие стены и перегородки.",
  },
  {
    title: "Кровля",
    text: "Монтаж и ремонт кровельных конструкций и покрытий.",
  },
  {
    title: "Отделка",
    text: "Строительные, ремонтные и отделочные работы на объекте.",
  },
  {
    title: "Готовый объект",
    text: "Результат — завершённый этап или весь комплекс работ в рамках одного проекта.",
  },
];

export default function Process() {
  return (
    <section id="process" className="u-grid-dark scroll-mt-20 bg-coal py-16 text-sheet sm:py-20 lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        {/* Липкая левая колонка */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHead
              dark
              no="02"
              kicker="что можем сделать"
              title={
                <>
                  От фундамента — <span className="text-accent">до готового объекта</span>
                </>
              }
              lead="Бригада выполняет как отдельные виды работ, так и комплекс работ по строительству. Каждый следующий этап опирается на предыдущий."
            />
          </Reveal>

          <Reveal delay={150}>
            <div className="relative mt-10 max-w-sm border border-coal-3 bg-coal-2">
              <div className="overflow-hidden">
                <img
                  src={IMAGES.process}
                  alt="Каменщик в сигнальном жилете ведёт кладку стены из газобетонных блоков"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                  width={900}
                  height={1150}
                />
              </div>
              <p className="flex items-center justify-between px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-sheet/55">
                <span>Кладка газобетона</span>
                <span className="text-accent">этап 02</span>
              </p>
              <SheetCorners />
            </div>
          </Reveal>
        </div>

        {/* Цепочка этапов */}
        <div>
          {/* Фундамент → Стены → Кровля → Отделка → Готовый объект */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="Последовательность этапов">
              {CHAIN.map((step, i) => (
                <span key={step} className="flex items-center gap-2">
                  <span className="border border-coal-line bg-coal-2 px-3 py-1.5 font-display text-sm font-medium uppercase tracking-[0.12em] text-sheet">
                    {step}
                  </span>
                  {i < CHAIN.length - 1 ? <ArrowRightIcon className="h-4 w-4 text-accent" /> : null}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-10">
            {STAGES.map((stage, i) => (
              <Reveal key={stage.title} delay={i * 90}>
                <div
                  className={`relative border-l-2 pb-9 pl-7 sm:pl-9 ${
                    i === STAGES.length - 1 ? "border-accent pb-0" : "border-coal-3"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-1.5 h-3 w-3 rotate-45 bg-accent"
                  />
                  <p className="font-mono text-xs font-bold tracking-[0.24em] text-accent">
                    {String(i + 1).padStart(2, "0")} / 05
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium uppercase tracking-wide text-sheet sm:text-[1.65rem]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-sheet/60">{stage.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <div className="mt-10 flex items-start gap-4 border border-coal-3 bg-coal-2 p-5">
              <RulerIcon className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
              <p className="text-[15px] leading-relaxed text-sheet/70">
                Состав работ согласуется под задачу: можно заказать один этап, несколько этапов — или
                весь комплекс работ по строительству.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

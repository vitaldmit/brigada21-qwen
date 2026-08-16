import type { ComponentType } from "react";
import Reveal from "./Reveal";
import { SectionHead } from "./Shared";
import {
  CheckIcon,
  ExtensionIcon,
  FoundationIcon,
  HouseIcon,
  KeyIcon,
  RulerIcon,
} from "./Icons";

type Reason = {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
};

const REASONS: Reason[] = [
  {
    icon: HouseIcon,
    title: "Широкий спектр работ",
    text: "Фундамент, стены, кровля, отделка и пристройки — в одном месте.",
  },
  {
    icon: RulerIcon,
    title: "Отдельные этапы",
    text: "Можно заказать один вид работ — например, кладку или кровлю.",
  },
  {
    icon: FoundationIcon,
    title: "Основные конструкции",
    text: "Работаем с фундаментом, стенами, кровлей и отделкой.",
  },
  {
    icon: KeyIcon,
    title: "Комплексный подход",
    text: "Несколько этапов или всё строительство — в рамках одного проекта.",
  },
  {
    icon: ExtensionIcon,
    title: "Строительство пристроек",
    text: "Пристройки к существующим домам и другим зданиям.",
  },
  {
    icon: CheckIcon,
    title: "Работы под ключ",
    text: "Комплексное выполнение работ — от основания до готового объекта.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHead
              no="04"
              kicker="почему обращаются к нам"
              title={
                <>
                  Основательно <span className="text-accent">и по делу</span>
                </>
              }
              lead="Без громких обещаний — только то, что бригада действительно делает на объектах: от одного этапа до комплекса работ."
            />
          </Reveal>

          <Reveal delay={160}>
            <blockquote className="mt-10 border-l-4 border-accent bg-sheet p-6 shadow-[8px_8px_0_0_rgba(33,35,39,0.08)]">
              <p className="font-display text-xl font-medium uppercase leading-snug tracking-wide text-ink sm:text-2xl">
                «Отдельный этап или весь комплекс — состав работ согласуется под задачу.»
              </p>
              <footer className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                — принцип работы бригады
              </footer>
            </blockquote>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={(i % 2) * 90 + Math.floor(i / 2) * 40} className="h-full">
                <article className="card-lift group flex h-full flex-col border border-line bg-sheet p-5 sm:p-6">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center bg-accent text-sheet transition-transform duration-300 group-hover:-translate-y-0.5">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-extrabold leading-snug text-ink">{reason.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{reason.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

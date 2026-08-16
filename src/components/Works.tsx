import { IMAGES, SITE } from "../config/site";
import Reveal from "./Reveal";
import { SectionHead, CallBtn } from "./Shared";

type Work = {
  img: string;
  title: string;
  alt: string;
  text: string;
  span?: string;
  w: number;
  h: number;
};

const WORKS: Work[] = [
  {
    img: IMAGES.dom,
    title: "Дома",
    alt: "Готовый частный дом с тёплым фасадом и двускатной кровлей",
    text: "Строительство частных домов — от основания до готового объекта.",
    span: "sm:col-span-2 lg:col-span-2",
    w: 1200,
    h: 800,
  },
  {
    img: IMAGES.foundation,
    title: "Фундаменты",
    alt: "Ленточный фундамент с опалубкой и арматурным каркасом",
    text: "Устройство и подготовка оснований для домов и пристроек.",
    w: 1000,
    h: 750,
  },
  {
    img: IMAGES.gasbeton,
    title: "Газобетон",
    alt: "Кладка стены из газобетонных блоков с использованием клея",
    text: "Стены и перегородки из газобетонных блоков.",
    w: 1000,
    h: 750,
  },
  {
    img: IMAGES.brick,
    title: "Кирпич",
    alt: "Кладка кирпичной стены с аккуратными растворными швами",
    text: "Кирпичные стены, перегородки и другие конструкции.",
    w: 1000,
    h: 750,
  },
  {
    img: IMAGES.roof,
    title: "Кровля",
    alt: "Монтаж листов металлической кровли на скатной крыше",
    text: "Монтаж и ремонт кровельных конструкций и покрытий.",
    w: 1000,
    h: 750,
  },
  {
    img: IMAGES.otdelka,
    title: "Отделка",
    alt: "Выравнивание стены штукатуркой внутри дома при отделочных работах",
    text: "Строительные, ремонтные и отделочные работы.",
    span: "lg:col-span-2",
    w: 1000,
    h: 750,
  },
  {
    img: IMAGES.pristroika,
    title: "Пристройки",
    alt: "Пристройка из газобетона к существующему частному дому",
    text: "Пристройки к существующим домам и другим зданиям.",
    span: "lg:col-span-2",
    w: 1000,
    h: 750,
  },
];

export default function Works() {
  return (
    <section id="works" className="u-grid-dark scroll-mt-20 bg-coal py-16 text-sheet sm:py-20 lg:py-24">
      <div className="wrap">
        <Reveal>
          <SectionHead
            dark
            no="04"
            kicker="виды работ"
            title={
              <>
                Что мы делаем <span className="text-accent">на объектах</span>
              </>
            }
            lead="Каждое направление — отдельный вид работ, который можно заказать отдельно или в составе комплекса."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKS.map((work, i) => (
            <Reveal key={work.title} delay={(i % 3) * 80} className={work.span ?? ""}>
              <article className="card-lift card-lift-dark group h-full overflow-hidden border border-coal-3 bg-coal-2">
                <div className="relative overflow-hidden">
                  <span className="absolute left-3 top-3 z-10 bg-coal/85 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-sheet/85 transition-colors duration-300 group-hover:bg-accent group-hover:text-sheet">
                    {String(i + 1).padStart(2, "0")} / {work.title}
                  </span>
                  <img
                    src={work.img}
                    alt={work.alt}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    loading="lazy"
                    decoding="async"
                    width={work.w}
                    height={work.h}
                  />
                </div>
                <div className="border-t border-coal-3 p-4 sm:p-5">
                  <h3 className="font-display text-lg font-medium uppercase tracking-wide text-sheet">
                    {work.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-sheet/55">{work.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 border border-coal-3 bg-coal-2 p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="font-display text-xl font-medium uppercase tracking-wide text-sheet sm:text-2xl">
                Не нашли свой вид работ?
              </p>
              <p className="mt-1.5 text-sheet/60">
                Позвоните — расскажем, какие работы можем взять на себя на вашем объекте.
              </p>
            </div>
            <CallBtn className="shrink-0" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

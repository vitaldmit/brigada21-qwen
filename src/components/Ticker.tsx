const ITEMS = [
  "Фундаменты",
  "Газобетон",
  "Кирпичная кладка",
  "Кровля",
  "Ремонт и отделка",
  "Пристройки",
  "Строительство домов",
  "Под ключ",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-sm font-medium uppercase tracking-[0.18em] text-sheet/85">
            {item}
          </span>
          <span className="h-2 w-2 rotate-45 bg-accent" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

/** Бегущая строка направлений работ. */
export default function Ticker() {
  return (
    <div className="ticker overflow-hidden border-y-2 border-coal-3 bg-coal py-3.5" aria-label="Направления работ">
      <div className="ticker-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

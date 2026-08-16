import { CallBtn, MessengerButton } from "./Shared";

/** Плавающая панель быстрого звонка на смартфонах. */
export default function MobileCallBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-coal-3 bg-coal/95 p-2.5 md:hidden"
      style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
    >
      <div className="flex gap-2">
        <CallBtn className="h-12 flex-1" label="Позвонить" />
        <MessengerButton kind="telegram" variant="icon-dark" />
        <MessengerButton kind="max" variant="icon-dark" />
      </div>
    </div>
  );
}

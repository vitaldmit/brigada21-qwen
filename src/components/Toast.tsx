import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ToastCtx = { show: (message: string) => void };

const Ctx = createContext<ToastCtx>({ show: () => {} });

export const useToast = () => useContext(Ctx);

/**
 * Лёгкое уведомление (не форма и не модальное окно).
 * Используется, например, когда ссылка на мессенджер ещё не подключена.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((msg: string) => {
    setMessage(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(null), 4500);
  }, []);

  return (
    <Ctx.Provider value={{ show }}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-24 left-1/2 z-[90] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 transition-all duration-300 md:bottom-6 ${
          message ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <div className="flex items-start gap-3 border-l-4 border-accent bg-coal px-4 py-3.5 text-sm font-medium leading-snug text-sheet shadow-[0_18px_40px_rgba(20,21,24,0.45)]">
          <span className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
          <span>{message}</span>
        </div>
      </div>
    </Ctx.Provider>
  );
}

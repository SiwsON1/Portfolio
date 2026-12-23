"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Zakladki z ARIA i klawiatura (strzalki, Home, End) dla makiet stron streamerow. */
export function useTabs<T extends string>(ids: readonly T[], prefix: string, vertical = false) {
  const [active, setActive] = useState<T>(ids[0]);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (n: number) => {
    const i = (n + ids.length) % ids.length;
    setActive(ids[i]);
    refs.current[i]?.focus();
  };

  const tab = (id: T, i: number) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[i] = el;
    },
    id: `${prefix}-tab-${id}`,
    role: "tab" as const,
    type: "button" as const,
    "aria-selected": active === id,
    ...(active === id ? { "aria-controls": `${prefix}-panel-${id}` } : {}),
    tabIndex: active === id ? 0 : -1,
    onClick: () => setActive(id),
    onKeyDown: (e: React.KeyboardEvent) => {
      const map: Record<string, number> = vertical
        ? { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: ids.length - 1 }
        : { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 };
      if (!(e.key in map)) return;
      e.preventDefault();
      go(map[e.key]);
    },
  });

  return { active, setActive, tab };
}

/**
 * Wszystkie panele w jednej komorce siatki: wysokosc makiety nie skacze przy
 * zmianie zakladki, a nieaktywne sa niewidoczne i wylaczone z fokusu.
 */
export function Panels<T extends string>({
  active,
  prefix,
  panels,
  className = "",
}: {
  active: T;
  prefix: string;
  panels: { id: T; node: ReactNode }[];
  className?: string;
}) {
  // Nieaktywne panele renderuje dopiero po pierwszej zmianie zakladki: mniej pracy przy
  // wczytaniu strony, a wzrost wysokosci wynika z klikniecia widza (nie liczy sie do CLS).
  const [all, setAll] = useState(false);
  useEffect(() => {
    if (panels[0]?.id !== active) setAll(true);
  }, [active, panels]);

  return (
    <div className={`grid ${className}`}>
      {panels.map((p) => (all || p.id === active) && (
        <div
          key={p.id}
          id={`${prefix}-panel-${p.id}`}
          role="tabpanel"
          aria-labelledby={`${prefix}-tab-${p.id}`}
          inert={active !== p.id}
          className={`[grid-area:1/1] min-w-0 transition-opacity duration-300 ${active === p.id ? "opacity-100" : "hidden sm:block sm:invisible sm:opacity-0"}`}
        >
          {p.node}
        </div>
      ))}
    </div>
  );
}

/** Przycisk-atrapa: zamiast martwego elementu pokazuje, co bedzie u klienta. */
export function DemoAction({
  children,
  note,
  className = "",
  style,
}: {
  children: ReactNode;
  note: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [shown, setShown] = useState(false);
  return (
    <span className="relative flex flex-col items-stretch">
      <button type="button" onClick={() => setShown((v) => !v)} aria-pressed={shown} className={className} style={style}>
        {children}
      </button>
      <span role="status" className={`mt-1.5 text-[11px] leading-snug transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}>
        {shown ? note : "\u00a0"}
      </span>
    </span>
  );
}

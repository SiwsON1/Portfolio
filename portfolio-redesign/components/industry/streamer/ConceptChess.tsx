"use client";

import { Instrument_Serif } from "next/font/google";
import { useRef, useState } from "react";
import { DemoAction, Panels, useTabs } from "@/components/industry/streamer/tabs";

/**
 * Koncepcja strony fikcyjnego kanalu GAMBIT PO GODZINACH (szachy, nauka).
 * Modul: zadanie "mat w 1" na szachownicy z obsluga klawiatura oraz koszyk
 * kursow z suma liczona na zywo. Figury w SVG.
 */

const display = Instrument_Serif({ weight: "400", subsets: ["latin", "latin-ext"], preload: false, display: "swap" });

const GREEN = "oklch(20% 0.035 160)";
const PAPER = "oklch(93% 0.025 95)";
const BRASS = "oklch(78% 0.12 75)";
const LIGHT_SQ = "oklch(86% 0.04 95)";
const DARK_SQ = "oklch(48% 0.06 160)";

const TABS = ["zadanie", "plan", "kursy", "kontakt"] as const;
const LABELS: Record<(typeof TABS)[number], string> = {
  zadanie: "Zadanie dnia",
  plan: "Plan lekcji",
  kursy: "Kursy",
  kontakt: "Lekcje 1 na 1",
};

type Piece = { t: "K" | "R" | "N" | "P"; w: boolean };
/** Mat w 1: Wa1-a8. Czarny krol zamkniety wlasnymi pionami. */
const POSITION: Record<string, Piece> = {
  g8: { t: "K", w: false }, f7: { t: "P", w: false }, g7: { t: "P", w: false }, h7: { t: "P", w: false },
  b5: { t: "P", w: false }, c6: { t: "P", w: false },
  g1: { t: "K", w: true }, a1: { t: "R", w: true }, f3: { t: "N", w: true },
  f2: { t: "P", w: true }, g2: { t: "P", w: true }, h2: { t: "P", w: true },
};
const NAMES = { K: "król", R: "wieża", N: "skoczek", P: "pion" };
const FILES = "abcdefgh";

const PATHS: Record<Piece["t"], string> = {
  P: "M22.5 9a4 4 0 0 0-3.2 6.4A6 6 0 0 0 17 26h-2v4h15v-4h-2a6 6 0 0 0-2.3-10.6A4 4 0 0 0 22.5 9ZM12 34h21v4H12z",
  R: "M11 9h5v4h4V9h5v4h4V9h5v8l-4 3v12h4v6H11v-6h4V20l-4-3z",
  N: "M14 38h20v-4c0-9-2-17-7-22l1-4-4 2c-6 1-11 6-12 13l3 2 4-3c1 3-1 6-5 9z",
  K: "M21 5h3v4h4v3h-4v3c5 1 8 5 7 10l-2 7H13l-2-7c-1-5 2-9 7-10v-3h-4V9h4zM12 34h21v4H12z",
};

function PieceSvg({ p }: { p: Piece }) {
  return (
    <svg viewBox="0 0 45 45" className="size-[78%]" aria-hidden>
      <path d={PATHS[p.t]} fill={p.w ? "oklch(98% 0.01 95)" : "oklch(18% 0.02 160)"} stroke={p.w ? "oklch(18% 0.02 160)" : "oklch(85% 0.03 95)"} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

const COURSES = [
  { id: "d", name: "Debiuty bez wkuwania", lessons: 12, price: 149 },
  { id: "k", name: "Końcówki, które wygrywasz", lessons: 9, price: 129 },
  { id: "t", name: "Taktyka w 30 dni", lessons: 30, price: 189 },
];

const PLAN = [
  { d: "Wtorek", h: "19:00", what: "Analiza partii widzów" },
  { d: "Czwartek", h: "20:00", what: "Blitz z komentarzem" },
  { d: "Sobota", h: "11:00", what: "Lekcja otwarta: końcówki wieżowe" },
];

const pln = (n: number) => `${n.toLocaleString("pl-PL")} zł`;

export function ConceptChess() {
  const { active, tab } = useTabs(TABS, "gb", true);
  const [sel, setSel] = useState<string | null>(null);
  const [result, setResult] = useState<"mat" | "nie" | null>(null);
  const [focus, setFocus] = useState("a1");
  const [cart, setCart] = useState<Set<string>>(new Set());
  const sqRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const total = COURSES.filter((c) => cart.has(c.id)).reduce((s, c) => s + c.price, 0);

  const pick = (sq: string) => {
    const p = POSITION[sq];
    if (p?.w) {
      setSel(sq);
      setResult(null);
      return;
    }
    if (!sel) return;
    setResult(sel === "a1" && sq === "a8" ? "mat" : "nie");
    setSel(null);
  };

  const onBoardKey = (e: React.KeyboardEvent) => {
    const f = FILES.indexOf(focus[0]);
    const r = Number(focus[1]);
    const moves: Record<string, [number, number]> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    const nf = Math.min(7, Math.max(0, f + m[0]));
    const nr = Math.min(8, Math.max(1, r + m[1]));
    const n = `${FILES[nf]}${nr}`;
    setFocus(n);
    sqRefs.current[n]?.focus();
  };

  const board = (
    <div role="group" aria-label="Szachownica, białe na dole. Strzałki przesuwają, Enter wybiera." onKeyDown={onBoardKey} className="grid aspect-square w-full max-w-[22rem] grid-cols-8 grid-rows-8 border-2" style={{ borderColor: GREEN }}>
      {Array.from({ length: 64 }, (_, i) => {
        const rank = 8 - Math.floor(i / 8);
        const file = FILES[i % 8];
        const sq = `${file}${rank}`;
        const p = POSITION[sq];
        const dark = (i + Math.floor(i / 8)) % 2 === 1;
        const isSel = sel === sq;
        const isHit = result === "mat" && sq === "a8";
        return (
          <button
            key={sq}
            ref={(el) => {
              sqRefs.current[sq] = el;
            }}
            type="button"
            tabIndex={focus === sq ? 0 : -1}
            onFocus={() => setFocus(sq)}
            onClick={() => pick(sq)}
            aria-label={`${sq}${p ? `, ${p.w ? "biały" : "czarny"} ${NAMES[p.t]}` : ""}`}
            aria-pressed={isSel}
            className="relative grid place-items-center focus-visible:z-10 focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-[3px]"
            style={{ background: isHit ? BRASS : isSel ? "oklch(80% 0.12 75 / 0.9)" : dark ? DARK_SQ : LIGHT_SQ, outlineColor: BRASS }}
          >
            {isHit ? <PieceSvg p={{ t: "R", w: true }} /> : p && !(result === "mat" && sq === "a1") ? <PieceSvg p={p} /> : null}
            {sel && !p && <span aria-hidden className="absolute size-[22%] rounded-full" style={{ background: "oklch(20% 0.035 160 / 0.25)" }} />}
          </button>
        );
      })}
    </div>
  );

  const zadanie = (
    <div className="grid items-start gap-6 lg:grid-cols-[auto_1fr]">
      {board}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: DARK_SQ }}>Nr 214 · białe zaczynają</p>
        <p className={`${display.className} mt-1 text-[clamp(1.8rem,1.2rem+2vw,2.6rem)] leading-none`}>Mat w jednym ruchu</p>
        <p className="mt-3 text-[14px] leading-relaxed">Kliknij białą figurę, potem pole docelowe. Rozwiązanie omawiam na wtorkowym streamie.</p>
        <p
          aria-live="polite"
          className="mt-4 min-h-[3.25rem] border-l-2 pl-3 text-[14px]"
          style={{ borderColor: result === "mat" ? BRASS : result === "nie" ? "oklch(55% 0.15 30)" : "oklch(70% 0.03 95)" }}
        >
          {result === "mat"
            ? "Wa8, mat. Król zamknięty własnymi pionami. Tak wygląda mat na ostatniej linii."
            : result === "nie"
              ? "Nie tym razem. Spójrz na ostatnią linię czarnych."
              : sel
                ? `Wybrano: ${NAMES[POSITION[sel].t]} ${sel}. Teraz pole docelowe.`
                : "Czekam na Twój ruch."}
        </p>
        {result && (
          <button type="button" onClick={() => setResult(null)} className="mt-3 min-h-11 border px-4 font-mono text-[11px] uppercase tracking-[0.18em]" style={{ borderColor: GREEN }}>
            Ustaw od nowa
          </button>
        )}
      </div>
    </div>
  );

  const plan = (
    <table className="w-full border-collapse text-left text-[14px]">
      <caption className="mb-3 text-left font-mono text-[10px] uppercase tracking-[0.22em]" style={{ color: DARK_SQ }}>Tydzień na kanale · czas polski</caption>
      <tbody>
        {PLAN.map((p) => (
          <tr key={p.d} className="border-t" style={{ borderColor: "oklch(70% 0.03 95)" }}>
            <th scope="row" className={`${display.className} py-3 pr-4 text-xl font-normal`}>{p.d}</th>
            <td className="py-3 pr-4 font-mono">{p.h}</td>
            <td className="py-3">{p.what}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const kursy = (
    <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
      <ul className="divide-y border-y" style={{ borderColor: "oklch(70% 0.03 95)" }}>
        {COURSES.map((c, i) => {
          const inCart = cart.has(c.id);
          return (
            <li key={c.id} className="flex items-center gap-4 py-3" style={{ borderColor: "oklch(70% 0.03 95)" }}>
              <span className={`${display.className} w-8 text-2xl`} style={{ color: DARK_SQ }}>{["I", "II", "III"][i]}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-snug">{c.name}</span>
                <span className="block font-mono text-[11px]" style={{ color: DARK_SQ }}>{c.lessons} lekcji wideo · {pln(c.price)}</span>
              </span>
              <button
                type="button"
                aria-pressed={inCart}
                onClick={() =>
                  setCart((s) => {
                    const n = new Set(s);
                    if (n.has(c.id)) n.delete(c.id);
                    else n.add(c.id);
                    return n;
                  })
                }
                className="min-h-11 min-w-[6.5rem] border px-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
                style={{ borderColor: GREEN, background: inCart ? GREEN : "transparent", color: inCart ? PAPER : GREEN }}
              >
                {inCart ? "W koszyku" : "Dodaj"}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="self-start p-5" style={{ background: GREEN, color: PAPER }}>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-75">Koszyk · ceny przykładowe</p>
        <p className={`${display.className} mt-1 text-4xl tabular-nums`} aria-live="polite">{pln(total)}</p>
        <p className="mt-1 text-[12px] opacity-75">{cart.size ? `${cart.size} z 3 kursów` : "Wybierz kurs z listy"}</p>
        <div className="mt-4">
          <DemoAction
            note="U Ciebie: płatność i dostęp do lekcji od razu."
            className="min-h-11 w-full font-mono text-[11px] uppercase tracking-[0.18em]"
            style={{ background: BRASS, color: GREEN }}
          >
            Przejdź do płatności
          </DemoAction>
        </div>
      </div>
    </div>
  );

  const kontakt = (
    <div className="grid gap-6 md:grid-cols-2">
      <p className={`${display.className} text-[clamp(1.6rem,1.1rem+1.6vw,2.3rem)] leading-tight`}>
        Lekcja 1 na 1 na Twoich partiach, <em style={{ color: DARK_SQ }}>bez gotowych schematów</em>.
      </p>
      <div className="space-y-2.5 text-[13px]">
        {["Ranking albo poziom", "Co chcesz poprawić", "Preferowany dzień"].map((f) => (
          <div key={f} aria-hidden className="border-b py-2" style={{ borderColor: GREEN, color: DARK_SQ }}>{f}</div>
        ))}
        <div className="pt-2">
          <DemoAction note="U Ciebie: rezerwacja wolnego terminu z kalendarza." className="min-h-11 w-full font-mono text-[11px] uppercase tracking-[0.18em]" style={{ background: GREEN, color: PAPER }}>
            Zarezerwuj lekcję
          </DemoAction>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: PAPER, color: GREEN }}>
      <div className="flex items-baseline justify-between gap-4 border-b px-5 pb-4 pt-6 md:px-8" style={{ borderColor: GREEN }}>
        <p className={`${display.className} text-[clamp(1.7rem,1.1rem+2.4vw,3rem)] leading-none`}>
          Gambit <em>po godzinach</em>
        </p>
        <p className="hidden font-mono text-[10px] uppercase tracking-[0.22em] sm:block">Wyd. 214 · szachy na żywo</p>
      </div>
      <div className="grid md:grid-cols-[11rem_1fr]">
        <nav aria-label="Spis treści">
          <div role="tablist" aria-orientation="vertical" aria-label="Podstrony strony kanału Gambit po godzinach" className="grid grid-cols-2 border-b md:grid-cols-1 md:border-b-0 md:border-r" style={{ borderColor: GREEN }}>
            {TABS.map((t, i) => (
              <button
                key={t}
                {...tab(t, i)}
                className="flex min-h-12 items-center gap-2 border-b px-5 text-left text-[13px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 md:px-4 odd:border-r md:odd:border-r-0"
                style={{ borderColor: "oklch(70% 0.03 95)", background: active === t ? GREEN : "transparent", color: active === t ? PAPER : GREEN, outlineColor: BRASS }}
              >
                <span className="font-mono text-[10px] opacity-70">{String(i + 1).padStart(2, "0")}</span>
                {LABELS[t]}
              </button>
            ))}
          </div>
        </nav>
        <Panels
          active={active}
          prefix="gb"
          className="px-5 py-6 md:px-8 md:py-8"
          panels={[
            { id: "zadanie", node: zadanie },
            { id: "plan", node: plan },
            { id: "kursy", node: kursy },
            { id: "kontakt", node: kontakt },
          ]}
        />
      </div>
    </div>
  );
}

export default ConceptChess;

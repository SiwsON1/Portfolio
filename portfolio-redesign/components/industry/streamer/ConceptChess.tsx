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
  P: "M22.5 10a5.5 5.5 0 0 0-3.4 9.8C16.4 22 15 26.5 14.5 32h16c-.5-5.5-1.9-10-4.6-12.2A5.5 5.5 0 0 0 22.5 10ZM11 33h23v5H11z",
  R: "M11 8h5v4h4V8h5v4h4V8h5v8l-4 3v12h4v7H11v-7h4V19l-4-3z",
  N: "M13 38h21v-4c0-10-2.5-18-9-23l.5-5-4.5 3.5C14.5 11 10 17 10 24l3.5 2 5-3.5c1 3.5-2 7-6 10.5zM20 15.5a1.6 1.6 0 1 1 0 .1z",
  K: "M21 3h3v4h4v3h-4v3.4c5.5 1.2 8.6 5.6 7.4 11L29.6 33H15.4l-1.8-8.6c-1.2-5.4 1.9-9.8 7.4-11V10h-4V7h4zM12 34h21v4H12z",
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
  const { active, tab } = useTabs(TABS, "gb");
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
    <div role="group" aria-label="Szachownica, białe na dole. Strzałki przesuwają, Enter wybiera." onKeyDown={onBoardKey} className="grid aspect-square w-full max-w-[26rem] grid-cols-8 grid-rows-8 border-2" style={{ borderColor: GREEN }}>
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
        <p className="text-[13px]" style={{ color: DARK_SQ }}>Zadanie dnia, białe zaczynają</p>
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
          <button type="button" onClick={() => setResult(null)} className="mt-3 min-h-11 rounded-full border px-5 text-[13px] font-medium" style={{ borderColor: GREEN }}>
            Ustaw od nowa
          </button>
        )}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg p-4" style={{ background: "oklch(89% 0.03 95)" }}>
            <p className="text-[13px]" style={{ color: DARK_SQ }}>Rozwiązało dziś</p>
            <p className={`${display.className} text-4xl leading-none tabular-nums`}>{result === "mat" ? "1 285" : "1 284"}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full" style={{ background: "oklch(80% 0.03 95)" }} aria-hidden>
              <div className="h-full rounded-full" style={{ width: "41%", background: DARK_SQ }} />
            </div>
            <p className="mt-1.5 text-[12px]" style={{ color: DARK_SQ }}>41% za pierwszym razem</p>
          </div>
          <div className="rounded-lg p-4" style={{ background: GREEN, color: PAPER }}>
            <p className="text-[13px] opacity-75">Omówienie na żywo</p>
            <p className={`${display.className} text-3xl leading-tight`}>Wtorek 19:00</p>
            <DemoAction note="U Ciebie: przypomnienie mailem przed streamem." className="mt-3 min-h-10 w-full rounded-full text-[13px] font-medium" style={{ background: BRASS, color: GREEN }}>
              Przypomnij mi
            </DemoAction>
          </div>
        </div>
        <ol className="mt-4 space-y-1.5 text-[13px]">
          {[["szachmistrz_z_bloku", "0:07"], ["ania_e4", "0:11"], ["koń_trojański", "0:19"]].map(([n, t]) => (
            <li key={n} className="flex justify-between border-b pb-1.5" style={{ borderColor: "oklch(80% 0.03 95)" }}>
              <span>{n}</span>
              <span className="tabular-nums" style={{ color: DARK_SQ }}>{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );

  const plan = (
    <table className="w-full border-collapse text-left text-[14px]">
      <caption className="mb-3 text-left text-[13px]" style={{ color: DARK_SQ }}>Tydzień na kanale, czas polski</caption>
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
        {COURSES.map((c) => {
          const inCart = cart.has(c.id);
          return (
            <li key={c.id} className="flex items-center gap-4 py-3" style={{ borderColor: "oklch(70% 0.03 95)" }}>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] leading-snug">{c.name}</span>
                <span className="block text-[12px]" style={{ color: DARK_SQ }}>{c.lessons} lekcji wideo · {pln(c.price)}</span>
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
                className="min-h-11 min-w-[6.5rem] rounded-full border px-4 text-[13px] font-medium transition-colors"
                style={{ borderColor: GREEN, background: inCart ? GREEN : "transparent", color: inCart ? PAPER : GREEN }}
              >
                {inCart ? "W koszyku" : "Dodaj"}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="self-start rounded-lg p-5" style={{ background: GREEN, color: PAPER }}>
        <p className="text-[13px] opacity-75">Koszyk, ceny przykładowe</p>
        <p className={`${display.className} mt-1 text-4xl tabular-nums`} aria-live="polite">{pln(total)}</p>
        <p className="mt-1 text-[12px] opacity-75">{cart.size ? `${cart.size} z 3 kursów` : "Wybierz kurs z listy"}</p>
        <div className="mt-4">
          <DemoAction
            note="U Ciebie: płatność i dostęp do lekcji od razu."
            className="min-h-11 w-full rounded-full text-[14px] font-medium"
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
        Lekcja 1 na 1 na Twoich partiach, bez gotowych schematów.
      </p>
      <div className="space-y-2.5 text-[13px]">
        {["Ranking albo poziom", "Co chcesz poprawić", "Preferowany dzień"].map((f) => (
          <div key={f} aria-hidden className="border-b py-2" style={{ borderColor: GREEN, color: DARK_SQ }}>{f}</div>
        ))}
        <div className="pt-2">
          <DemoAction note="U Ciebie: rezerwacja wolnego terminu z kalendarza." className="min-h-11 w-full rounded-full text-[14px] font-medium" style={{ background: GREEN, color: PAPER }}>
            Zarezerwuj lekcję
          </DemoAction>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: PAPER, color: GREEN }}>
      <div className="relative overflow-hidden px-5 pb-0 pt-7 md:px-8" style={{ background: GREEN, color: PAPER }}>
        <svg aria-hidden viewBox="0 0 8 8" className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rotate-12 opacity-[0.08]">
          {Array.from({ length: 32 }, (_, i) => {
            const r = Math.floor(i / 4);
            return <rect key={i} x={(i % 4) * 2 + (r % 2)} y={r} width="1" height="1" fill={PAPER} />;
          })}
        </svg>
        <div className="relative flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <p className={`${display.className} text-[clamp(2.4rem,1.4rem+4vw,4.8rem)] leading-[0.9]`}>Gambit po godzinach</p>
          <p className="pb-2 text-[13px] opacity-80">Na żywo: wtorek, czwartek, sobota</p>
        </div>
        <div role="tablist" aria-label="Podstrony strony kanału Gambit po godzinach" className="relative mt-6 flex gap-1 overflow-x-auto">
          {TABS.map((t, i) => (
            <button
              key={t}
              {...tab(t, i)}
              className="min-h-11 shrink-0 rounded-t-lg px-4 text-[14px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2"
              style={{ background: active === t ? PAPER : "transparent", color: active === t ? GREEN : PAPER, outlineColor: BRASS }}
            >
              {LABELS[t]}
            </button>
          ))}
        </div>
      </div>
      <div>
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

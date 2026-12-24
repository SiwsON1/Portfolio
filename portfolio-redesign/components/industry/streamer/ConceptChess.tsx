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
  { id: "d", name: "Debiuty bez wkuwania", lessons: 12, price: 149, icon: "N" as const },
  { id: "k", name: "Końcówki, które wygrywasz", lessons: 9, price: 129, icon: "K" as const },
  { id: "t", name: "Taktyka w 30 dni", lessons: 30, price: 189, icon: "R" as const },
];

const WEEK = ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Nd"];
const PLAN: Record<number, { h: string; what: string; where: string }> = {
  1: { h: "19:00", what: "Analiza partii widzów", where: "Twitch" },
  3: { h: "20:00", what: "Blitz z komentarzem", where: "Twitch" },
  5: { h: "11:00", what: "Lekcja otwarta: końcówki wieżowe", where: "YouTube" },
};

const LEVELS = ["Zaczynam", "Klubowy", "Ranking 1800+"];
const SLOTS = ["Pon 18:00", "Śr 17:30", "Pt 19:00", "Nd 10:00"];

const pln = (n: number) => `${n.toLocaleString("pl-PL")} zł`;

export function ConceptChess() {
  const { active, tab } = useTabs(TABS, "gb");
  const [sel, setSel] = useState<string | null>(null);
  const [result, setResult] = useState<"mat" | "nie" | null>(null);
  const [focus, setFocus] = useState("a1");
  const [cart, setCart] = useState<Set<string>>(new Set());
  const [level, setLevel] = useState(1);
  const [slot, setSlot] = useState<string | null>(null);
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
            <p className="text-4xl font-semibold leading-none tracking-tight tabular-nums">{result === "mat" ? "1 285" : "1 284"}</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full" style={{ background: "oklch(80% 0.03 95)" }} aria-hidden>
              <div className="h-full rounded-full" style={{ width: "41%", background: DARK_SQ }} />
            </div>
            <p className="mt-1.5 text-[12px]" style={{ color: DARK_SQ }}>41% za pierwszym razem</p>
          </div>
          <div className="rounded-lg p-4" style={{ background: GREEN, color: PAPER }}>
            <p className="text-[13px] opacity-75">Omówienie na żywo</p>
            <p className="text-3xl font-semibold leading-tight tracking-tight">Wtorek 19:00</p>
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
    <div>
      <p className="mb-4 text-[13px]" style={{ color: DARK_SQ }}>Tydzień na kanale, czas polski</p>
      <ol className="grid gap-2 md:grid-cols-7">
        {WEEK.map((d, i) => {
          const p = PLAN[i];
          return (
            <li
              key={d}
              className={`${p ? "flex" : "hidden md:flex"} min-h-[4.5rem] flex-col rounded-lg p-3 md:min-h-[11rem]`}
              style={p ? { background: GREEN, color: PAPER } : { border: `1px dashed oklch(70% 0.03 95)` }}
            >
              <span className={`${display.className} text-2xl leading-none`}>{d}</span>
              {p ? (
                <>
                  <span className="mt-2 text-[15px] font-semibold tabular-nums md:mt-auto">{p.h}</span>
                  <span className="text-[13px] leading-snug opacity-90">{p.what}</span>
                  <span className="mt-1 text-[11px] opacity-60">{p.where}</span>
                </>
              ) : (
                <span className="mt-auto text-[12px]" style={{ color: DARK_SQ }}>bez streamu</span>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-6 grid items-end gap-4 rounded-lg p-5 md:grid-cols-[1fr_1.2fr]" style={{ background: "oklch(89% 0.03 95)" }}>
        <div>
          <p className={`${display.className} text-[1.7rem] leading-tight`}>Wyślij partię do analizy</p>
          <p className="mt-1 text-[13px]" style={{ color: DARK_SQ }}>We wtorek omawiam partie widzów. Wklej link z Lichess albo Chess.com.</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div aria-hidden className="flex min-h-11 flex-1 items-center rounded-full border bg-[oklch(97%_0.015_95)] px-4 text-[13px]" style={{ borderColor: DARK_SQ, color: DARK_SQ }}>
            lichess.org/…
          </div>
          <DemoAction note="U Ciebie: link do partii trafia na Twój e-mail." className="min-h-11 rounded-full px-5 text-[13px] font-medium" style={{ background: GREEN, color: PAPER }}>
            Wyślij
          </DemoAction>
        </div>
      </div>
    </div>
  );

  const kursy = (
    <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
      <ul className="self-start divide-y border-y" style={{ borderColor: "oklch(70% 0.03 95)" }}>
        {COURSES.map((c) => {
          const inCart = cart.has(c.id);
          return (
            <li key={c.id} className="flex items-center gap-3 py-4 sm:gap-4" style={{ borderColor: "oklch(70% 0.03 95)" }}>
              <span aria-hidden className="relative grid size-12 shrink-0 grid-cols-2 sm:size-14 grid-rows-2 overflow-hidden rounded-md">
                {[LIGHT_SQ, DARK_SQ, DARK_SQ, LIGHT_SQ].map((c2, k) => <span key={k} style={{ background: c2 }} />)}
                <span className="absolute inset-0 grid place-items-center"><PieceSvg p={{ t: c.icon, w: inCart }} /></span>
              </span>
              <span className="min-w-0 flex-1">
                <span className={`${display.className} block text-[1.2rem] leading-tight sm:text-[1.35rem]`}>{c.name}</span>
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
                className="min-h-11 min-w-[5.5rem] shrink-0 rounded-full border px-3 text-[13px] sm:min-w-[6.5rem] sm:px-4 font-medium transition-colors"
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
        <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums" aria-live="polite">{pln(total)}</p>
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
        <ul className="mt-4 space-y-1.5 border-t pt-4 text-[13px]" style={{ borderColor: "oklch(40% 0.03 160)" }}>
          {["Dostęp bez limitu czasu", "Plik PGN do każdej lekcji", "Pytania na czacie kursu"].map((f) => (
            <li key={f} className="flex gap-2"><span aria-hidden style={{ color: BRASS }}>✓</span>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  const kontakt = (
    <div className="grid gap-8 md:grid-cols-[1fr_1.1fr]">
      <div>
        <p className={`${display.className} text-[clamp(1.8rem,1.2rem+1.8vw,2.6rem)] leading-[1.05]`}>
          Lekcja indywidualna na Twoich partiach
        </p>
        <ul className="mt-5 space-y-2.5 text-[14px]">
          {["Przed lekcją przeglądam trzy Twoje partie", "Plan treningu na najbliższy miesiąc", "Nagranie lekcji do powtórki"].map((f) => (
            <li key={f} className="flex gap-3 border-b pb-2.5" style={{ borderColor: "oklch(80% 0.03 95)" }}>
              <span aria-hidden className="mt-1.5 size-2 shrink-0 rotate-45" style={{ background: DARK_SQ }} />
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg p-5" style={{ background: GREEN, color: PAPER }}>
        <p className="text-[13px] opacity-75">Twój poziom</p>
        <div role="radiogroup" aria-label="Twój poziom" className="mt-2 grid grid-cols-3 gap-1 rounded-full p-1" style={{ background: "oklch(28% 0.035 160)" }}>
          {LEVELS.map((l, i) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={level === i}
              onClick={() => setLevel(i)}
              className="min-h-10 rounded-full px-2 text-[12px] font-medium leading-tight transition-colors sm:text-[13px]"
              style={{ background: level === i ? PAPER : "transparent", color: level === i ? GREEN : PAPER }}
            >
              {l}
            </button>
          ))}
        </div>
        <p className="mt-5 text-[13px] opacity-75">Wolne terminy w tym tygodniu</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {SLOTS.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={slot === t}
              onClick={() => setSlot(t)}
              className="min-h-11 rounded-lg border text-[14px] font-medium tabular-nums transition-colors"
              style={{ borderColor: slot === t ? BRASS : "oklch(45% 0.03 160)", background: slot === t ? BRASS : "transparent", color: slot === t ? GREEN : PAPER }}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="mt-4 text-[13px] opacity-75">60 minut, 120 zł, cena przykładowa</p>
        <div className="mt-3">
          <DemoAction note="U Ciebie: rezerwacja trafia do Twojego kalendarza." className="min-h-11 w-full rounded-full text-[14px] font-medium" style={{ background: BRASS, color: GREEN }}>
            {slot ? `Zarezerwuj: ${slot}` : "Wybierz termin"}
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
        <div role="tablist" aria-label="Podstrony strony kanału Gambit po godzinach" className="relative mt-6 grid grid-cols-4 gap-1 sm:flex">
          {TABS.map((t, i) => (
            <button
              key={t}
              {...tab(t, i)}
              className="min-h-11 rounded-t-lg px-1.5 text-[13px] leading-tight transition-colors sm:px-4 sm:text-[14px] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2"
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

"use client";

import { Fraunces } from "next/font/google";
import { useMemo, useState } from "react";
import { DemoAction, Panels, useTabs } from "@/components/industry/streamer/tabs";

/**
 * Koncepcja strony fikcyjnego kanalu IGLA I ROWEK (Fraunces 900: Caprasimo nie ma pelnych polskich znakow) (DJ, sety z winyli).
 * Modul: setlista z glosowaniem widzow, kolejnosc przestawia sie na zywo.
 * Czysty CSS i SVG, bez zdjec.
 */

const display = Fraunces({ weight: "900", subsets: ["latin", "latin-ext"], preload: false, display: "swap" });

const CREAM = "oklch(95% 0.03 85)";
const INK = "oklch(22% 0.03 40)";
const TOMATO = "oklch(62% 0.21 30)";
const MUSTARD = "oklch(82% 0.15 85)";

const TABS = ["dzis", "setlista", "archiwum", "booking"] as const;
const LABELS: Record<(typeof TABS)[number], string> = {
  dzis: "Dziś gram",
  setlista: "Setlista",
  archiwum: "Archiwum",
  booking: "Zaproś mnie",
};

const TRACKS = [
  { id: "a", title: "Disco z piwnicy", note: "italo, 1983", votes: 12 },
  { id: "b", title: "Funk na dwa gramofony", note: "rare groove", votes: 11 },
  { id: "c", title: "Polski jazz nocą", note: "wydanie Polskich Nagrań", votes: 10 },
  { id: "d", title: "Boogie do rana", note: "12 cali, singiel", votes: 9 },
  { id: "e", title: "Soul z drugiej strony", note: "strona B", votes: 9 },
];

const ROW = 56;

const MIXES = [
  { title: "Sobota w piwnicy #12", len: "1:58:20", seed: 3 },
  { title: "Tylko polskie płyty", len: "2:10:04", seed: 7 },
  { title: "Set urodzinowy kanału", len: "3:02:41", seed: 11 },
];

function Wave({ seed, color }: { seed: number; color: string }) {
  const bars = useMemo(
    () => Array.from({ length: 48 }, (_, i) => 20 + Math.abs(Math.sin(i * 0.7 + seed) * 60 + Math.cos(i * 0.31 * seed) * 18)),
    [seed]
  );
  return (
    <svg viewBox="0 0 192 100" preserveAspectRatio="none" className="h-8 w-full" aria-hidden>
      {bars.map((h, i) => (
        <rect key={i} x={i * 4} y={(100 - h) / 2} width="2.2" height={h} rx="1.1" fill={color} />
      ))}
    </svg>
  );
}

function Record({ spinning }: { spinning: boolean }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[17rem]">
      <div
        aria-hidden
        className="absolute -inset-[18%] rounded-full motion-safe:animate-[igspin_60s_linear_infinite]"
        style={{ background: `repeating-conic-gradient(${MUSTARD} 0deg 9deg, transparent 9deg 18deg)`, maskImage: "radial-gradient(circle, black 35%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className={`absolute inset-0 rounded-full border-2 ${spinning ? "motion-safe:animate-[igspin_3.2s_linear_infinite]" : ""}`}
        style={{
          borderColor: INK,
          background: `radial-gradient(circle, ${TOMATO} 0 17%, ${INK} 17.5% 19%, oklch(18% 0.01 40) 19.5%), repeating-radial-gradient(circle, transparent 0 3px, oklch(30% 0.01 40 / 0.6) 3px 4px)`,
          backgroundBlendMode: "normal, overlay",
          boxShadow: `8px 8px 0 ${INK}`,
        }}
      >
        <span className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: CREAM }} />
        <span className="absolute left-[58%] top-[44%] text-[9px] font-bold uppercase tracking-widest" style={{ color: CREAM }}>
          A
        </span>
      </div>
    </div>
  );
}

function Sticker({ children, rotate, bg, className = "" }: { children: React.ReactNode; rotate: number; bg: string; className?: string }) {
  return (
    <span
      className={`inline-block rounded-2xl border-2 px-3 py-1.5 text-[12px] font-bold leading-tight ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, background: bg, borderColor: INK, color: INK, boxShadow: `3px 3px 0 ${INK}` }}
    >
      {children}
    </span>
  );
}

export function ConceptVinyl() {
  const { active, tab } = useTabs(TABS, "ig");
  const [votes, setVotes] = useState<Record<string, number>>(() => Object.fromEntries(TRACKS.map((t) => [t.id, t.votes])));
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [spinning, setSpinning] = useState(true);
  const [open, setOpen] = useState<number | null>(null);

  const order = useMemo(() => [...TRACKS].sort((a, b) => votes[b.id] - votes[a.id] || Number(voted.has(b.id)) - Number(voted.has(a.id))).map((t) => t.id), [votes, voted]);

  const vote = (id: string) => {
    if (voted.has(id)) return;
    setVotes((v) => ({ ...v, [id]: v[id] + 1 }));
    setVoted((s) => new Set(s).add(id));
  };

  const dzis = (
    <div className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
      <div className="order-2 md:order-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: TOMATO }}>Sobota · 21:00 · Twitch</p>
        <p className={`${display.className} mt-2 text-[clamp(1.8rem,1.2rem+2vw,2.6rem)] leading-[0.95]`} style={{ color: INK }}>
          Trzy godziny tylko z czarnej płyty
        </p>
        <p className="mt-3 max-w-[38ch] text-[14px] leading-relaxed" style={{ color: "oklch(35% 0.03 40)" }}>
          Gram to, co wygracie w setliście. Każda płyta z mojej półki, zero plików.
        </p>
        <div className="mt-5 flex flex-wrap items-start gap-3">
          <DemoAction
            note="U Ciebie: przypomnienie w kalendarzu widza."
            className="min-h-11 rounded-full border-2 px-5 text-[13px] font-bold transition-transform hover:-translate-y-0.5"
            style={{ background: TOMATO, borderColor: INK, color: CREAM, boxShadow: `3px 3px 0 ${INK}` }}
          >
            Przypomnij mi
          </DemoAction>
          <button
            type="button"
            onClick={() => setSpinning((s) => !s)}
            aria-pressed={!spinning}
            className="min-h-11 rounded-full border-2 border-dashed px-4 text-[12px] font-bold"
            style={{ borderColor: INK, color: INK }}
          >
            {spinning ? "Zatrzymaj płytę" : "Puść płytę"}
          </button>
        </div>
      </div>
      <div className="relative order-1 md:order-2 py-4">
        <Record spinning={spinning} />
        <Sticker rotate={-8} bg={MUSTARD} className="absolute left-0 top-2">Dziś: funk i soul</Sticker>
        <Sticker rotate={6} bg={CREAM} className="absolute right-0 bottom-3">Czat wybiera płyty</Sticker>
      </div>
    </div>
  );

  const setlista = (
    <div>
      <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: TOMATO }}>
        Głosuj, co zagram dziś · jeden głos na płytę
      </p>
      <ol className="relative pr-1" style={{ height: TRACKS.length * ROW }}>
        {TRACKS.map((t) => {
          const pos = order.indexOf(t.id);
          const done = voted.has(t.id);
          return (
            <li
              key={t.id}
              className="absolute inset-x-0 flex items-center gap-3 border-b-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{ height: ROW, transform: `translateY(${pos * ROW}px)`, borderColor: INK }}
            >
              <span className={`${display.className} w-7 text-xl`} style={{ color: pos === 0 ? TOMATO : INK }}>
                {pos + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14px] font-bold" style={{ color: INK }}>{t.title}</span>
                <span className="block truncate text-[11px]" style={{ color: "oklch(42% 0.03 40)" }}>{t.note}</span>
              </span>
              <span className="w-10 text-right font-mono text-[12px] tabular-nums" style={{ color: INK }}>{votes[t.id]}</span>
              <button
                type="button"
                onClick={() => vote(t.id)}
                disabled={done}
                aria-label={done ? `Oddano głos: ${t.title}` : `Głosuj: ${t.title}`}
                className="grid size-11 place-items-center rounded-full border-2 text-[13px] font-bold transition-transform enabled:hover:-translate-y-0.5 disabled:opacity-60"
                style={{ borderColor: INK, background: done ? MUSTARD : CREAM, color: INK, boxShadow: done ? "none" : `2px 2px 0 ${INK}` }}
              >
                {done ? "✓" : "+1"}
              </button>
            </li>
          );
        })}
      </ol>
      <p className="mt-3 text-[11px]" style={{ color: "oklch(42% 0.03 40)" }}>
        U Ciebie głosy liczą się dla wszystkich widzów naraz i resetują przed każdym setem.
      </p>
    </div>
  );

  const archiwum = (
    <ul className="space-y-3">
      {MIXES.map((m, i) => (
        <li key={m.title}>
          <button
            type="button"
            onClick={() => setOpen((o) => (o === i ? null : i))}
            aria-expanded={open === i}
            className="grid w-full grid-cols-[2.75rem_1fr] items-center gap-3 rounded-2xl border-2 p-3 text-left transition-transform hover:-translate-y-0.5 sm:grid-cols-[2.75rem_1fr_9rem]"
            style={{ borderColor: INK, background: open === i ? MUSTARD : CREAM, boxShadow: `3px 3px 0 ${INK}` }}
          >
            <span className="grid size-11 place-items-center rounded-full" style={{ background: INK, color: CREAM }} aria-hidden>
              <svg viewBox="0 0 24 24" className="size-4 translate-x-px fill-current"><path d="M7 4.5v15l12-7.5z" /></svg>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-bold" style={{ color: INK }}>{m.title}</span>
              <span className="block font-mono text-[11px]" style={{ color: "oklch(42% 0.03 40)" }}>
                {open === i ? "Tu ładuje się odtwarzacz, dopiero po kliknięciu" : m.len}
              </span>
            </span>
            <span className="col-span-2 sm:col-span-1">
              <Wave seed={m.seed} color={open === i ? TOMATO : INK} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );

  const booking = (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <p className={`${display.className} text-2xl leading-tight`} style={{ color: INK }}>Zagram na Twojej imprezie</p>
        <ul className="mt-4 space-y-2 text-[14px]" style={{ color: INK }}>
          {["Kluby i bary z gramofonami", "Wesela bez playlisty z telefonu", "Wydarzenia firmowe", "Wspólny stream z marką"].map((f) => (
            <li key={f} className="flex gap-2">
              <span aria-hidden style={{ color: TOMATO }}>●</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border-2 p-5" style={{ borderColor: INK, background: "oklch(98% 0.015 85)", boxShadow: `5px 5px 0 ${INK}` }}>
        <div className="space-y-2.5 text-[13px]" aria-hidden>
          {["Data i miasto", "Rodzaj imprezy", "Liczba gości"].map((f) => (
            <div key={f} className="rounded-xl border-2 px-3 py-2" style={{ borderColor: "oklch(70% 0.03 40)", color: "oklch(45% 0.03 40)" }}>{f}</div>
          ))}
        </div>
        <div className="mt-3">
          <DemoAction
            note="U Ciebie: termin sprawdzony w Twoim kalendarzu."
            className="min-h-11 w-full rounded-full border-2 text-[13px] font-bold"
            style={{ background: INK, borderColor: INK, color: CREAM }}
          >
            Zapytaj o termin
          </DemoAction>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: CREAM, color: INK }}>
      <div className="px-5 pt-6 md:px-8">
        <p className={`${display.className} text-[clamp(2rem,1.2rem+3vw,3.4rem)] leading-none tracking-tight`} style={{ color: INK }}>
          Igła <span style={{ color: TOMATO }}>i</span> Rowek
        </p>
        <div role="tablist" aria-label="Podstrony strony kanału Igła i Rowek" className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {TABS.map((t, i) => (
            <button
              key={t}
              {...tab(t, i)}
              className="min-h-11 rounded-full border-2 px-4 text-[13px] font-bold transition-[transform,background-color] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: INK,
                background: active === t ? INK : "transparent",
                color: active === t ? CREAM : INK,
                transform: `rotate(${active === t ? 0 : (i % 2 ? 1.5 : -1.5)}deg)`,
                outlineColor: TOMATO,
              }}
            >
              {LABELS[t]}
            </button>
          ))}
        </div>
      </div>
      <Panels
        active={active}
        prefix="ig"
        className="px-5 py-7 md:px-8 md:py-9"
        panels={[
          { id: "dzis", node: dzis },
          { id: "setlista", node: setlista },
          { id: "archiwum", node: archiwum },
          { id: "booking", node: booking },
        ]}
      />
      <style>{`@keyframes igspin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

export default ConceptVinyl;

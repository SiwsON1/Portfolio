"use client";

import { Fraunces } from "next/font/google";
import { useEffect, useMemo, useState } from "react";
import { DemoAction, Panels, useTabs } from "@/components/industry/streamer/tabs";

/**
 * Koncepcja strony fikcyjnego kanalu IGLA I ROWEK (DJ, sety z winyli). Fraunces 900: Caprasimo nie ma pelnych polskich znakow.
 * Moduly: plyta z ramieniem gramofonu, setlista z glosowaniem widzow, archiwum setow z okladkami, kalendarz wolnych terminow.
 * Czysty CSS i SVG, bez zdjec.
 */

const display = Fraunces({ weight: "900", subsets: ["latin", "latin-ext"], preload: false, display: "swap" });

const CREAM = "oklch(95% 0.03 85)";
const INK = "oklch(22% 0.03 40)";
const TOMATO = "oklch(62% 0.21 30)";
const MUSTARD = "oklch(82% 0.15 85)";
const ORANGE = "oklch(72% 0.17 55)";
const TEAL = "oklch(52% 0.08 200)";
const MUTE = "oklch(42% 0.03 40)";

const TABS = ["dzis", "setlista", "archiwum", "booking"] as const;
const LABELS: Record<(typeof TABS)[number], string> = {
  dzis: "Dziś gram",
  setlista: "Setlista",
  archiwum: "Archiwum",
  booking: "Zaproś mnie",
};

const TRACKS = [
  { id: "a", title: "Disco z piwnicy", note: "italo, 1983", votes: 12, cover: 0 },
  { id: "b", title: "Funk na dwa gramofony", note: "rare groove", votes: 11, cover: 1 },
  { id: "c", title: "Polski jazz nocą", note: "wydanie Polskich Nagrań", votes: 10, cover: 2 },
  { id: "d", title: "Boogie do rana", note: "12 cali, singiel", votes: 9, cover: 3 },
  { id: "e", title: "Soul z drugiej strony", note: "strona B", votes: 9, cover: 4 },
];

const ROW = 64;

const MIXES = [
  { title: "Sobota w piwnicy #12", len: "1:58:20", seed: 3, cover: 5, parts: [["0:00", "Rozgrzewka na boogie"], ["0:34", "Italo z życzeń czatu"], ["1:12", "Funk do końca"]] },
  { title: "Tylko polskie płyty", len: "2:10:04", seed: 7, cover: 2, parts: [["0:00", "Jazz z lat 60."], ["0:48", "Big beat i rock"], ["1:31", "Disco polo sprzed 1990"]] },
  { title: "Set urodzinowy kanału", len: "3:02:41", seed: 11, cover: 1, parts: [["0:00", "Płyty od widzów"], ["1:05", "Soul i rare groove"], ["2:20", "Do białego rana"]] },
];

const toSec = (t: string) => t.split(":").reduce((a, p) => a * 60 + Number(p), 0);
const fmt = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

/** Okladki z prostych figur w palecie kanalu: kazda plyta ma inny wzor. */
function Cover({ v, className = "" }: { v: number; className?: string }) {
  const art = [
    <g key="0">
      <rect width="100" height="100" fill={TOMATO} />
      {[44, 34, 24, 14].map((r, i) => <circle key={r} cx="50" cy="50" r={r} fill={i % 2 ? TOMATO : MUSTARD} />)}
    </g>,
    <g key="1">
      <rect width="100" height="100" fill={CREAM} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="-20" y={18 + i * 16} width="140" height="10" fill={[MUSTARD, ORANGE, TOMATO, INK][i]} transform="rotate(-18 50 50)" />)}
    </g>,
    <g key="2">
      <rect width="100" height="100" fill={TEAL} />
      <circle cx="50" cy="64" r="30" fill={MUSTARD} />
      <rect y="64" width="100" height="36" fill={INK} />
    </g>,
    <g key="3">
      <rect width="100" height="100" fill={MUSTARD} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={10 + i * 17} y="10" width="9" height="80" rx="4.5" fill={i % 2 ? TOMATO : INK} />)}
    </g>,
    <g key="4">
      <rect width="100" height="100" fill={INK} />
      <path d="M0 100 A100 100 0 0 1 100 0 V100Z" fill={ORANGE} />
      <circle cx="72" cy="30" r="12" fill={CREAM} />
    </g>,
    <g key="5">
      <rect width="100" height="100" fill={ORANGE} />
      {[0, 1, 2].map((i) => <path key={i} d={`M0 ${30 + i * 22} Q25 ${18 + i * 22} 50 ${30 + i * 22} T100 ${30 + i * 22}`} stroke={INK} strokeWidth="7" fill="none" />)}
    </g>,
  ];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {art[v % art.length]}
    </svg>
  );
}

function Wave({ seed, color, progress = 0 }: { seed: number; color: string; progress?: number }) {
  const bars = useMemo(
    () => Array.from({ length: 64 }, (_, i) => 20 + Math.abs(Math.sin(i * 0.7 + seed) * 60 + Math.cos(i * 0.31 * seed) * 18)),
    [seed]
  );
  return (
    <svg viewBox="0 0 256 100" preserveAspectRatio="none" className="h-10 w-full" aria-hidden>
      {bars.map((h, i) => (
        <rect key={i} x={i * 4} y={(100 - h) / 2} width="2.4" height={h} rx="1.2" fill={i / bars.length < progress ? TOMATO : color} />
      ))}
    </svg>
  );
}

function Record({ spinning }: { spinning: boolean }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[19rem]">
      <div
        aria-hidden
        className="absolute -inset-[16%] rounded-full motion-safe:animate-[igspin_60s_linear_infinite]"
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
        <span className="absolute left-[58%] top-[44%] text-[9px] font-bold" style={{ color: CREAM }}>A</span>
      </div>
      {/* Ramie gramofonu: opada na plyte, gdy gra, i podnosi sie po zatrzymaniu. */}
      <svg
        viewBox="0 0 120 220"
        aria-hidden
        className="absolute -right-[6%] -top-[8%] w-[38%] origin-[78%_14%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
        style={{ transform: `rotate(${spinning ? 22 : 0}deg)` }}
      >
        <circle cx="94" cy="30" r="22" fill={CREAM} stroke={INK} strokeWidth="4" />
        <circle cx="94" cy="30" r="8" fill={INK} />
        <path d="M94 30 L92 150 Q90 178 66 190" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M94 30 L92 150 Q90 178 66 190" fill="none" stroke={MUSTARD} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="44" y="182" width="30" height="20" rx="4" fill={TOMATO} stroke={INK} strokeWidth="3" transform="rotate(-28 59 192)" />
      </svg>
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

const MONTHS = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];
const MONTHS_GEN = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const WEEKDAYS = ["pn", "wt", "śr", "cz", "pt", "so", "nd"];

/** Kalendarz nastepnego miesiaca: soboty to streamy, kilka dni zajetych, reszta wolna do wyboru. */
function useNextMonth() {
  return useMemo(() => {
    const now = new Date();
    const y = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
    const m = (now.getMonth() + 1) % 12;
    const days = new Date(y, m + 1, 0).getDate();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7;
    const cells = Array.from({ length: days }, (_, i) => {
      const d = i + 1;
      const wd = (lead + i) % 7;
      const state = wd === 5 ? "stream" : (d * 7 + m) % 6 === 0 ? "zajete" : "wolne";
      return { d, state };
    });
    return { y, m, lead, cells };
  }, []);
}

export function ConceptVinyl() {
  const { active, setActive, tab } = useTabs(TABS, "ig");
  const [votes, setVotes] = useState<Record<string, number>>(() => Object.fromEntries(TRACKS.map((t) => [t.id, t.votes])));
  const [voted, setVoted] = useState<Set<string>>(new Set());
  const [spinning, setSpinning] = useState(true);
  const [mix, setMix] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const cal = useNextMonth();
  const [day, setDay] = useState<number | null>(null);

  const order = useMemo(() => [...TRACKS].sort((a, b) => votes[b.id] - votes[a.id] || Number(voted.has(b.id)) - Number(voted.has(a.id))).map((t) => t.id), [votes, voted]);
  const top = TRACKS.find((t) => t.id === order[0])!;
  const maxVotes = Math.max(...Object.values(votes));
  const total = toSec(MIXES[mix].len);

  // Odtwarzacz-atrapa: czas plynie tylko, gdy widz wlaczyl odtwarzanie i patrzy na archiwum.
  useEffect(() => {
    if (!playing || active !== "archiwum") return;
    const id = setInterval(() => setPos((p) => (p + 1 >= total ? 0 : p + 1)), 1000);
    return () => clearInterval(id);
  }, [playing, active, total]);

  const vote = (id: string) => {
    if (voted.has(id)) return;
    setVotes((v) => ({ ...v, [id]: v[id] + 1 }));
    setVoted((s) => new Set(s).add(id));
  };

  const pickMix = (i: number) => {
    if (i === mix) return setPlaying((p) => !p);
    setMix(i);
    setPos(Math.floor(toSec(MIXES[i].len) * 0.18));
    setPlaying(true);
  };

  const dzis = (
    <div className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
      <div className="order-2 md:order-1">
        <p className="text-[14px] font-bold" style={{ color: TOMATO }}>Sobota, 21:00, Twitch</p>
        <p className={`${display.className} mt-2 text-[clamp(1.9rem,1.2rem+2.2vw,2.9rem)] leading-[0.95]`} style={{ color: INK }}>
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
            {spinning ? "Podnieś igłę" : "Opuść igłę"}
          </button>
        </div>
        <button
          type="button"
          onClick={() => setActive("setlista")}
          className="mt-6 flex w-full max-w-[24rem] items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition-transform hover:-translate-y-0.5"
          style={{ borderColor: INK, background: "oklch(98% 0.015 85)", boxShadow: `4px 4px 0 ${INK}` }}
        >
          <Cover v={top.cover} className="size-14 shrink-0 rounded-lg" />
          <span className="min-w-0 flex-1">
            <span className="block text-[12px]" style={{ color: MUTE }}>Prowadzi w głosowaniu czatu</span>
            <span className="block truncate text-[15px] font-bold" style={{ color: INK }}>{top.title}</span>
            <span className="block text-[12px] font-bold" style={{ color: TOMATO }}>{votes[top.id]} głosów · zagłosuj →</span>
          </span>
        </button>
      </div>
      <div className="relative order-1 py-6 md:order-2">
        <Record spinning={spinning} />
        <Sticker rotate={-8} bg={MUSTARD} className="absolute left-0 top-2">Dziś: funk i soul</Sticker>
        <Sticker rotate={6} bg={CREAM} className="absolute bottom-3 right-0">Czat wybiera płyty</Sticker>
      </div>
    </div>
  );

  const setlista = (
    <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
      <div>
        <p className="mb-3 text-[14px] font-bold" style={{ color: INK }}>
          Głosuj, co zagram dziś. Jeden głos na płytę.
        </p>
        <ol className="relative" style={{ height: TRACKS.length * ROW }}>
          {TRACKS.map((t) => {
            const p = order.indexOf(t.id);
            const done = voted.has(t.id);
            return (
              <li
                key={t.id}
                className="absolute inset-x-0 flex items-center gap-3 border-b-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                style={{ height: ROW, transform: `translateY(${p * ROW}px)`, borderColor: INK }}
              >
                <span className={`${display.className} w-6 text-xl`} style={{ color: p === 0 ? TOMATO : INK }}>{p + 1}</span>
                <Cover v={t.cover} className="size-11 shrink-0 rounded-md" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-bold sm:text-[14px]" style={{ color: INK }}>{t.title}</span>
                  <span className="mt-1 flex items-center gap-2">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "oklch(88% 0.03 85)" }}>
                      <span
                        className="block h-full rounded-full transition-[width] duration-500"
                        style={{ width: `${(votes[t.id] / maxVotes) * 100}%`, background: p === 0 ? TOMATO : INK }}
                      />
                    </span>
                    <span className="w-6 text-right text-[12px] font-bold tabular-nums" style={{ color: INK }}>{votes[t.id]}</span>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => vote(t.id)}
                  disabled={done}
                  aria-label={done ? `Oddano głos: ${t.title}` : `Głosuj: ${t.title}`}
                  className="grid size-11 shrink-0 place-items-center rounded-full border-2 text-[13px] font-bold transition-transform enabled:hover:-translate-y-0.5"
                  style={{ borderColor: INK, background: done ? MUSTARD : CREAM, color: INK, boxShadow: done ? "none" : `2px 2px 0 ${INK}` }}
                >
                  {done ? "✓" : "+1"}
                </button>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-[12px]" style={{ color: MUTE }}>
          Głosy liczą się dla wszystkich widzów naraz i zerują przed każdym setem.
        </p>
      </div>
      <div className="hidden md:block">
        <div className="relative mx-auto w-full max-w-[15rem] pt-2">
          <div
            aria-hidden
            className="absolute left-[22%] top-2 aspect-square w-[92%] rounded-full"
            style={{ background: `radial-gradient(circle, ${MUSTARD} 0 16%, ${INK} 16.5% 18%, oklch(18% 0.01 40) 18.5%)` }}
          />
          <Cover v={top.cover} className="relative aspect-square w-[92%] rounded-xl border-2 shadow-[5px_5px_0_oklch(22%_0.03_40)]" />
        </div>
        <p className="mt-5 text-[12px]" style={{ color: MUTE }}>Pierwsza płyta seta</p>
        <p className={`${display.className} text-[1.6rem] leading-tight`} style={{ color: INK }}>{top.title}</p>
        <p className="text-[13px]" style={{ color: MUTE }}>{top.note}</p>
      </div>
    </div>
  );

  const archiwum = (
    <div className="grid gap-6 md:grid-cols-[1.7fr_1fr] md:items-center md:gap-8">
      <div className="grid grid-cols-3 gap-3 sm:gap-6">
        {MIXES.map((m, i) => (
          <button
            key={m.title}
            type="button"
            onClick={() => pickMix(i)}
            aria-pressed={mix === i && playing}
            aria-label={`${mix === i && playing ? "Pauza" : "Odtwórz"}: ${m.title}`}
            className="group relative text-left"
          >
            <span className="relative block aspect-square">
              <span
                aria-hidden
                className={`absolute inset-[4%] rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${mix === i ? "translate-x-[34%]" : "group-hover:translate-x-[12%]"}`}
                style={{ background: `radial-gradient(circle, ${TOMATO} 0 16%, ${INK} 16.5% 18%, oklch(18% 0.01 40) 18.5%)` }}
              />
              <Cover v={m.cover} className="relative size-full rounded-lg border-2 shadow-[4px_4px_0_oklch(22%_0.03_40)]" />
            </span>
            <span className="mt-3 block text-[13px] font-bold leading-tight sm:text-[15px]" style={{ color: INK }}>{m.title}</span>
            <span className="block text-[12px] tabular-nums" style={{ color: MUTE }}>{m.len}</span>
          </button>
        ))}
      </div>
      <div>
      <div className="flex items-center gap-4 rounded-2xl border-2 p-3 sm:p-4" style={{ borderColor: INK, background: "oklch(98% 0.015 85)", boxShadow: `4px 4px 0 ${INK}` }}>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pauza" : "Odtwórz"}
          className="grid size-12 shrink-0 place-items-center rounded-full"
          style={{ background: INK, color: CREAM }}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-4 translate-x-px fill-current" aria-hidden><path d="M7 4.5v15l12-7.5z" /></svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-bold" style={{ color: INK }}>{MIXES[mix].title}</p>
          <Wave seed={MIXES[mix].seed} color={INK} progress={pos / total} />
          <p className="text-[12px] tabular-nums" style={{ color: MUTE }}>
            {fmt(pos)} / {MIXES[mix].len}
          </p>
        </div>
      </div>
      <ol className="mt-4 text-[13px]">
        {MIXES[mix].parts.map(([t, n]) => {
          const on = pos >= toSec(`${t}:00`);
          return (
            <li key={t} className="flex gap-3 border-b-2 border-dashed py-2" style={{ borderColor: "oklch(80% 0.03 60)", color: on ? INK : MUTE }}>
              <span className="w-10 font-bold tabular-nums" style={{ color: on ? TOMATO : MUTE }}>{t}</span>
              <span className={on ? "font-bold" : ""}>{n}</span>
            </li>
          );
        })}
      </ol>
      </div>
    </div>
  );

  const booking = (
    <div className="grid gap-8 md:grid-cols-[1fr_1.15fr]">
      <div>
        <p className={`${display.className} text-[clamp(1.6rem,1.2rem+1.4vw,2.2rem)] leading-tight`} style={{ color: INK }}>Zagram na Twojej imprezie</p>
        <p className="mt-3 max-w-[36ch] text-[14px] leading-relaxed" style={{ color: "oklch(35% 0.03 40)" }}>
          Przywożę dwa gramofony, mikser i dwie skrzynki płyt. Wybierz wolny dzień w kalendarzu.
        </p>
        <div className="mt-6 flex max-w-[24rem] flex-wrap gap-3">
          {[
            ["Kluby i bary", MUSTARD, -3],
            ["Wesela", CREAM, 2],
            ["Firmowe", ORANGE, -1],
            ["Wspólny stream z marką", CREAM, 3],
          ].map(([t, bg, r]) => (
            <Sticker key={t as string} rotate={r as number} bg={bg as string}>{t as string}</Sticker>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border-2 p-4 sm:p-5" style={{ borderColor: INK, background: "oklch(98% 0.015 85)", boxShadow: `5px 5px 0 ${INK}` }}>
        <div className="flex items-baseline justify-between">
          <p className={`${display.className} text-xl capitalize`} style={{ color: INK }}>{MONTHS[cal.m]} {cal.y}</p>
          <p className="flex items-center gap-3 text-[11px]" style={{ color: MUTE }}>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded-full" style={{ background: TOMATO }} />stream</span>
            <span className="flex items-center gap-1"><span className="size-2.5 rounded-full" style={{ background: "oklch(80% 0.02 60)" }} />zajęte</span>
          </p>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((w) => <span key={w} className="pb-1 text-[11px] font-bold" style={{ color: MUTE }}>{w}</span>)}
          {Array.from({ length: cal.lead }, (_, i) => <span key={`x${i}`} />)}
          {cal.cells.map(({ d, state }) => {
            const free = state === "wolne";
            const sel = day === d;
            return (
              <button
                key={d}
                type="button"
                disabled={!free}
                onClick={() => setDay(d)}
                aria-pressed={sel}
                aria-label={`${d} ${MONTHS_GEN[cal.m]}${free ? "" : state === "stream" ? ", stream" : ", zajęte"}`}
                className="grid h-10 place-items-center rounded-lg text-[13px] font-bold tabular-nums transition-colors"
                style={{
                  background: sel ? TOMATO : state === "stream" ? "oklch(62% 0.21 30 / 0.15)" : state === "zajete" ? "oklch(90% 0.015 60)" : "transparent",
                  color: sel ? CREAM : free ? INK : state === "stream" ? TOMATO : "oklch(62% 0.02 60)",
                  textDecoration: state === "zajete" ? "line-through" : "none",
                  border: sel ? `2px solid ${INK}` : "2px solid transparent",
                }}
              >
                {d}
              </button>
            );
          })}
        </div>
        <div className="mt-4">
          <DemoAction
            note="U Ciebie: zapytanie z tą datą trafia na Twój e-mail."
            className="min-h-11 w-full rounded-full border-2 text-[13px] font-bold"
            style={{ background: INK, borderColor: INK, color: CREAM }}
          >
            {day ? `Zapytaj o ${day} ${MONTHS_GEN[cal.m]}` : "Wybierz wolny dzień"}
          </DemoAction>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: CREAM, color: INK }}>
      <div className="relative overflow-hidden px-5 pb-5 pt-7 md:px-8" style={{ background: INK }}>
        {/* Paski jak na okladce z lat 70. */}
        <svg viewBox="0 0 400 200" aria-hidden className="pointer-events-none absolute -right-16 top-0 hidden h-full w-[34rem] sm:block">
          {[MUSTARD, ORANGE, TOMATO, TEAL].map((c, i) => (
            <path key={c} d={`M${120 + i * 46} 210 Q${230 + i * 46} 90 ${430} ${30 + i * 40}`} stroke={c} strokeWidth="30" fill="none" />
          ))}
        </svg>
        <p className={`${display.className} relative text-[clamp(2.6rem,1.4rem+4.6vw,5rem)] leading-[0.9] tracking-tight`} style={{ color: CREAM }}>
          Igła i Rowek
        </p>
        <p className="relative mt-4 text-[13px]" style={{ color: "oklch(85% 0.03 85)" }}>Sety z winyli na żywo, co sobotę</p>
        <div role="tablist" aria-label="Podstrony strony kanału Igła i Rowek" className="relative mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {TABS.map((t, i) => (
            <button
              key={t}
              {...tab(t, i)}
              className="min-h-11 rounded-full border-2 px-4 text-[13px] font-bold transition-[transform,background-color] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: CREAM,
                background: active === t ? CREAM : INK,
                color: active === t ? INK : CREAM,
                transform: `rotate(${active === t ? 0 : i % 2 ? 1.5 : -1.5}deg)`,
                outlineColor: MUSTARD,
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

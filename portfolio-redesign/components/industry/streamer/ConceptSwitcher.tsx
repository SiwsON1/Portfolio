"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, type ComponentType } from "react";
import { StreamerConcept } from "@/components/industry/StreamerConcept";
import { useTabs } from "@/components/industry/streamer/tabs";
import { addLeadNote } from "@/lib/leadContext";

const loadVinyl = () => import("@/components/industry/streamer/ConceptVinyl");
const loadTravel = () => import("@/components/industry/streamer/ConceptTravel");
const loadChess = () => import("@/components/industry/streamer/ConceptChess");

function Skeleton({ bg }: { bg: string }) {
  return <div className="min-h-[34rem] animate-pulse" style={{ background: bg }} aria-hidden />;
}

type Concept = {
  id: "respawn" | "igla" | "sklad" | "gambit";
  name: string;
  niche: string;
  domain: string;
  swatch: [string, string];
  glow: [string, string];
  notes: { tag: string; text: string }[];
  Comp: ComponentType;
  load?: () => Promise<unknown>;
};

const CONCEPTS: Concept[] = [
  {
    id: "respawn",
    name: "Wieczny Respawn",
    niche: "Gry, FPS",
    domain: "wiecznyrespawn.tv",
    swatch: ["oklch(11% 0.02 280)", "oklch(86% 0.19 135)"],
    glow: ["oklch(45% 0.2 300 / 0.55)", "oklch(70% 0.2 135 / 0.28)"],
    notes: [
      { tag: "Status kanału", text: "na żywo albo komunikat, gdy jesteś offline" },
      { tag: "Panel", text: "harmonogram zmieniasz sam, bez nowych grafik" },
      { tag: "Klipy", text: "odtwarzacz ładuje się dopiero po kliknięciu" },
      { tag: "Sponsorzy", text: "formaty współpracy i formularz dla marek" },
    ],
    Comp: StreamerConcept,
  },
  {
    id: "igla",
    name: "Igła i Rowek",
    niche: "DJ, sety z winyli",
    domain: "iglairowek.live",
    swatch: ["oklch(95% 0.03 85)", "oklch(62% 0.21 30)"],
    glow: ["oklch(82% 0.15 85 / 0.45)", "oklch(62% 0.21 30 / 0.35)"],
    notes: [
      { tag: "Setlista", text: "widzowie głosują, kolejność zmienia się na żywo" },
      { tag: "Archiwum", text: "nagrane sety, odtwarzacz dopiero po kliknięciu" },
      { tag: "Booking", text: "zapytania o imprezy w jednym formularzu" },
      { tag: "Przypomnienie", text: "widz zapisuje termin do kalendarza" },
    ],
    Comp: dynamic(loadVinyl, { ssr: false, loading: () => <Skeleton bg="oklch(95% 0.03 85)" /> }),
    load: loadVinyl,
  },
  {
    id: "sklad",
    name: "Nocny Skład",
    niche: "IRL, podróże",
    domain: "nocnysklad.tv",
    swatch: ["oklch(45% 0.24 265)", "oklch(92% 0.19 105)"],
    glow: ["oklch(45% 0.24 265 / 0.6)", "oklch(92% 0.19 105 / 0.25)"],
    notes: [
      { tag: "Mapa trasy", text: "przystanki z odcinkami i dniem podróży" },
      { tag: "Strefy czasowe", text: "czas lokalny liczony na bieżąco" },
      { tag: "Plecak", text: "sprzęt z oznaczonymi linkami partnerskimi" },
      { tag: "Telefon", text: "nawigacja na dole, jak w aplikacji" },
    ],
    Comp: dynamic(loadTravel, { ssr: false, loading: () => <Skeleton bg="oklch(45% 0.24 265)" /> }),
    load: loadTravel,
  },
  {
    id: "gambit",
    name: "Gambit po godzinach",
    niche: "Szachy, nauka",
    domain: "gambitpogodzinach.pl",
    swatch: ["oklch(93% 0.025 95)", "oklch(20% 0.035 160)"],
    glow: ["oklch(48% 0.06 160 / 0.5)", "oklch(78% 0.12 75 / 0.3)"],
    notes: [
      { tag: "Zadanie dnia", text: "szachownica do klikania, także klawiaturą" },
      { tag: "Kursy", text: "koszyk z sumą liczoną na bieżąco" },
      { tag: "Plan lekcji", text: "stały tydzień transmisji w czasie polskim" },
      { tag: "Lekcje 1 na 1", text: "rezerwacja terminu przez formularz" },
    ],
    Comp: dynamic(loadChess, { ssr: false, loading: () => <Skeleton bg="oklch(93% 0.025 95)" /> }),
    load: loadChess,
  },
];

const IDS = CONCEPTS.map((c) => c.id);
const NOTE_POS = ["left-[-13.5rem] top-[14%]", "right-[-13.5rem] top-[30%]", "left-[-13.5rem] bottom-[22%]", "right-[-13.5rem] bottom-[6%]"];

/** Przelacznik czterech koncepcji stron streamerow na fikcyjnych kanalach. */
export function ConceptSwitcher() {
  const { active, setActive, tab } = useTabs(IDS, "kc");
  const rootRef = useRef<HTMLDivElement>(null);
  const c = CONCEPTS.find((x) => x.id === active)!;

  useEffect(() => {
    if (active !== IDS[0]) addLeadNote(`koncepcja ${c.name}`);
  }, [active, c.name]);

  // Wachlarz miniatur w pierwszym ekranie wybiera koncepcje zdarzeniem kc:select.
  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const hit = CONCEPTS.find((x) => x.id === id);
      if (!hit) return;
      hit.load?.();
      setActive(hit.id);
    };
    window.addEventListener("kc:select", on);
    return () => window.removeEventListener("kc:select", on);
  }, [setActive]);

  // Pozostale koncepcje pobieram w bezczynnosci, gdy sekcja jest juz w kadrze.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const run = () => CONCEPTS.forEach((x) => x.load?.());
      if ("requestIdleCallback" in window) requestIdleCallback(run, { timeout: 3000 });
      else setTimeout(run, 1500);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef}>
      <div role="tablist" aria-label="Koncepcje stron dla różnych kanałów" className="mx-auto mb-5 grid max-w-[68rem] grid-cols-2 gap-2 md:grid-cols-4 2xl:max-w-[58rem]">
        {CONCEPTS.map((x, i) => {
          const on = active === x.id;
          return (
            <button
              key={x.id}
              {...tab(x.id, i)}
              onPointerEnter={() => x.load?.()}
              onFocus={() => x.load?.()}
              className={`group flex min-h-16 items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-[border-color,background-color,transform] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peach ${
                on ? "border-peach bg-bg-elev" : "border-line hover:border-border-strong hover:-translate-y-0.5"
              }`}
            >
              <span aria-hidden className="relative size-8 shrink-0 overflow-hidden rounded-full border border-border-strong" style={{ background: x.swatch[0] }}>
                <span className="absolute inset-[30%] rounded-full" style={{ background: x.swatch[1] }} />
              </span>
              <span className="min-w-0">
                <span className={`block line-clamp-2 text-[14px] leading-tight ${on ? "text-ink" : "text-ink-mute group-hover:text-ink"}`}>{x.name}</span>
                <span className="block truncate font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">{x.niche}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative mx-auto max-w-[68rem] 2xl:max-w-[58rem]">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-[10%] -inset-y-[18%] opacity-80 transition-[background] duration-700"
          style={{
            background: `radial-gradient(40% 45% at 22% 35%, ${c.glow[0]}, transparent 70%), radial-gradient(35% 40% at 82% 70%, ${c.glow[1]}, transparent 70%)`,
            filter: "blur(40px)",
          }}
        />
        <figure className="relative m-0">
          <div
            id={`kc-panel-${c.id}`}
            role="tabpanel"
            aria-labelledby={`kc-tab-${c.id}`}
            className="overflow-hidden rounded-[14px] border border-border-strong shadow-[0_40px_120px_-40px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center gap-3 border-b border-line bg-[oklch(13%_0.01_280)] px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <i className="block size-2.5 rounded-full bg-[oklch(40%_0.02_280)]" />
                <i className="block size-2.5 rounded-full bg-[oklch(40%_0.02_280)]" />
                <i className="block size-2.5 rounded-full bg-[oklch(40%_0.02_280)]" />
              </span>
              <span className="flex-1 truncate rounded-full bg-bg-elev px-4 py-1.5 font-mono text-[11px] text-ink-faint">{c.domain}</span>
              <span className="shrink-0 rounded-full border border-peach/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-peach">fikcyjny kanał</span>
            </div>
            <div key={c.id} className="motion-safe:animate-[kcin_0.5s_cubic-bezier(0.16,1,0.3,1)_both]">
              <c.Comp />
            </div>
          </div>
          <figcaption className="mt-4 font-mono text-[11px] leading-relaxed text-ink-faint">
            Kanał {c.name} jest wymyślony, dane są przykładowe{c.id === "respawn" ? ", zdjęcia: Unsplash" : ""}. W Twojej stronie te same moduły podłączam do Twoich platform i do panelu, w którym sam zmieniasz treści.
          </figcaption>
        </figure>

        {c.notes.map((n, i) => (
          <div
            key={`${c.id}-${n.tag}`}
            aria-hidden
            className={`absolute ${NOTE_POS[i]} hidden w-48 rounded-xl border border-border-strong bg-bg-elev/90 p-4 backdrop-blur-md shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] 2xl:block motion-safe:animate-[kcnote_0.6s_ease-out_both]`}
            style={{ animationDelay: `${0.15 + i * 0.12}s` }}
          >
            <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-peach">{n.tag}</p>
            <p className="text-[13px] leading-snug text-ink">{n.text}</p>
          </div>
        ))}
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:sr-only">
        {c.notes.map((n) => (
          <li key={`${c.id}-${n.tag}`} className="rounded-xl border border-line p-4">
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-peach">{n.tag}</p>
            <p className="text-[14px] text-ink-mute">{n.text}</p>
          </li>
        ))}
      </ul>
      <style>{`@keyframes kcin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes kcnote{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

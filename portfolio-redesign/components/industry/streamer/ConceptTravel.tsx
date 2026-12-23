"use client";

import { Unbounded } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { DemoAction, Panels, useTabs } from "@/components/industry/streamer/tabs";

/**
 * Koncepcja strony fikcyjnego kanalu NOCNY SKLAD (IRL, podroze nocnym pociagiem).
 * Modul: mapa trasy w SVG rysowana przy wejsciu, przystanki z czasem lokalnym
 * liczonym przez Intl w strefie danego miasta. Czysty CSS i SVG.
 */

const display = Unbounded({ weight: "800", subsets: ["latin", "latin-ext"], preload: false, display: "swap" });

const COBALT = "oklch(45% 0.24 265)";
const COBALT_DEEP = "oklch(36% 0.22 265)";
const WHITE = "oklch(98% 0.01 265)";
const LIME = "oklch(92% 0.19 105)";

const TABS = ["trasa", "dziennik", "plecak", "wspolpraca"] as const;
const LABELS: Record<(typeof TABS)[number], string> = {
  trasa: "Trasa",
  dziennik: "Dziennik",
  plecak: "Plecak",
  wspolpraca: "Współpraca",
};

const ICONS: Record<(typeof TABS)[number], string> = {
  trasa: "M4 18c4-1 4-11 8-12s4 9 8 8",
  dziennik: "M6 4h12v16H6zM9 8h6M9 12h6M9 16h3",
  plecak: "M7 8a5 5 0 0 1 10 0v12H7zM10 4h4M7 13h10",
  wspolpraca: "M4 12l4-4 4 4 4-4 4 4M8 8v10M16 8v10",
};

const STOPS = [
  { city: "Wrocław", tz: "Europe/Warsaw", day: 1, ep: "Start z Dworca Głównego", x: 40, y: 70 },
  { city: "Wiedeń", tz: "Europe/Vienna", day: 3, ep: "Nocny pociąg i kawa o 6 rano", x: 120, y: 120 },
  { city: "Belgrad", tz: "Europe/Belgrade", day: 6, ep: "Czat wybiera, gdzie jem", x: 205, y: 150 },
  { city: "Stambuł", tz: "Europe/Istanbul", day: 10, ep: "Przeprawa przez Bosfor na żywo", x: 300, y: 128 },
  { city: "Tbilisi", tz: "Asia/Tbilisi", day: 15, ep: "Meta: koniec torów na tej trasie", x: 370, y: 88 },
] as const;

const PATH = STOPS.map((s, i) => `${i ? "L" : "M"}${s.x} ${s.y}`).join(" ");

const LOG = [
  { day: 15, title: "Tbilisi i 4 tysiące kilometrów torów", len: "2 h 41 min" },
  { day: 10, title: "Bosfor o świcie, czat steruje kamerą", len: "3 h 05 min" },
  { day: 6, title: "Belgrad: jedzenie, które wybraliście", len: "1 h 52 min" },
];

const GEAR = [
  { item: "Plecak 30 l na cały miesiąc", why: "mieści laptop i gimbal" },
  { item: "Router z dwiema kartami SIM", why: "stream bez jednego operatora" },
  { item: "Powerbank 100 W", why: "kamera działa całą przeprawę" },
];

function localTime(tz: string) {
  return new Intl.DateTimeFormat("pl-PL", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(new Date());
}

export function ConceptTravel() {
  const { active, tab } = useTabs(TABS, "ns");
  const [stop, setStop] = useState(3);
  const [time, setTime] = useState<string | null>(null);
  const [drawn, setDrawn] = useState(false);
  const mapRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const tick = () => setTime(localTime(STOPS[stop].tz));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [stop]);

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setDrawn(true), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const s = STOPS[stop];

  const trasa = (
    <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
      <div className="relative overflow-hidden rounded-[2rem]" style={{ background: COBALT_DEEP }}>
        <svg ref={mapRef} viewBox="0 0 410 210" className="block w-full" role="group" aria-label="Mapa trasy z przystankami">
          <path d={PATH} fill="none" stroke={WHITE} strokeOpacity="0.18" strokeWidth="2" strokeDasharray="2 6" />
          <path
            d={PATH}
            fill="none"
            stroke={LIME}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={drawn ? 1 - stop / (STOPS.length - 1) : 1}
            style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.16,1,0.3,1)" }}
          />
          {STOPS.map((p, i) => (
            <g key={p.city}>
              <circle cx={p.x} cy={p.y} r={i === stop ? 9 : 5} fill={i <= stop ? LIME : COBALT_DEEP} stroke={i <= stop ? LIME : WHITE} strokeWidth="2" style={{ transition: "r 0.3s" }} />
              <text x={p.x} y={p.y + (p.y > 120 ? 26 : -16)} textAnchor="middle" fill={WHITE} fontSize="12" fontWeight={i === stop ? 700 : 400} opacity={i === stop ? 1 : 0.75}>
                {p.city}
              </text>
            </g>
          ))}
        </svg>
        <div className="flex flex-wrap gap-1.5 px-4 pb-4">
          {STOPS.map((p, i) => (
            <button
              key={p.city}
              type="button"
              onClick={() => setStop(i)}
              aria-pressed={i === stop}
              className="min-h-11 rounded-full px-3.5 text-[12px] font-semibold transition-colors"
              style={{ background: i === stop ? LIME : "oklch(100% 0 0 / 0.1)", color: i === stop ? COBALT_DEEP : WHITE }}
            >
              {p.city}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] p-5" style={{ background: WHITE, color: COBALT_DEEP }}>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">Dzień {s.day} z 15</p>
          <p className={`${display.className} mt-1 text-[clamp(1.5rem,1rem+1.6vw,2.2rem)] leading-[0.95] uppercase`}>{s.city}</p>
          <p className="mt-3 text-[14px] leading-snug">{s.ep}</p>
        </div>
        <div className="rounded-2xl p-4" style={{ background: COBALT, color: WHITE }} aria-live="polite">
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-75">Czas lokalny tam teraz</p>
          <p className={`${display.className} text-3xl tabular-nums`} style={{ color: LIME }}>{time ?? "--:--"}</p>
          <p className="text-[11px] opacity-75">{s.tz.replace("_", " ")}</p>
        </div>
      </div>
    </div>
  );

  const dziennik = (
    <ul className="space-y-3">
      {LOG.map((l) => (
        <li key={l.day} className="flex items-center gap-4 rounded-[1.5rem] p-4" style={{ background: "oklch(100% 0 0 / 0.08)" }}>
          <span className={`${display.className} grid size-14 shrink-0 place-items-center rounded-full text-lg`} style={{ background: LIME, color: COBALT_DEEP }}>
            {l.day}
          </span>
          <span className="min-w-0">
            <span className="block text-[15px] font-semibold leading-snug">{l.title}</span>
            <span className="block text-[12px] opacity-75">Nagranie z transmisji · {l.len}</span>
          </span>
        </li>
      ))}
    </ul>
  );

  const plecak = (
    <div>
      <p className="mb-4 text-[13px] opacity-85">Sprzęt, z którym streamuję w drodze. Linki partnerskie oznaczam jako reklamę.</p>
      <ul className="grid gap-3 sm:grid-cols-3">
        {GEAR.map((g) => (
          <li key={g.item} className="flex flex-col justify-between gap-4 rounded-[1.5rem] p-4" style={{ background: WHITE, color: COBALT_DEEP }}>
            <span>
              <span className="block text-[14px] font-bold leading-snug">{g.item}</span>
              <span className="block text-[12px] opacity-75">{g.why}</span>
            </span>
            <DemoAction
              note="U Ciebie: link partnerski z oznaczeniem."
              className="min-h-11 w-full rounded-full text-[12px] font-bold"
              style={{ background: COBALT, color: WHITE }}
            >
              Zobacz
            </DemoAction>
          </li>
        ))}
      </ul>
    </div>
  );

  const wspolpraca = (
    <div className="grid gap-5 md:grid-cols-2">
      <p className={`${display.className} text-[clamp(1.4rem,1rem+1.4vw,2rem)] uppercase leading-[0.95]`}>
        Twoje miasto <span style={{ color: LIME }}>na trasie</span>
      </p>
      <div>
        <ul className="space-y-2 text-[14px]">
          {["Odcinek z regionem lub hotelem", "Przejazd przewoźnika na żywo", "Sprzęt testowany w drodze"].map((f) => (
            <li key={f} className="flex gap-2">
              <span aria-hidden style={{ color: LIME }}>→</span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <DemoAction
            note="U Ciebie: formularz z wyborem formatu."
            className="min-h-11 rounded-full px-5 text-[13px] font-bold"
            style={{ background: LIME, color: COBALT_DEEP }}
          >
            Zaproponuj odcinek
          </DemoAction>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative overflow-hidden" style={{ background: COBALT, color: WHITE }}>
      <span aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-[42%_58%_63%_37%/41%_44%_56%_59%] motion-safe:animate-[opblob_14s_ease-in-out_infinite]" style={{ background: LIME }} />
      <div className="relative flex items-end justify-between gap-4 px-5 pt-6 md:px-8">
        <p className={`${display.className} text-[clamp(1.6rem,1rem+2.6vw,3rem)] uppercase leading-[0.9]`}>
          Nocny
          <br />
          <span style={{ color: LIME }}>Skład</span>
        </p>
        <span className="mb-1 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold" style={{ background: COBALT_DEEP }}>
          <i className="block size-1.5 rounded-full motion-safe:animate-pulse" style={{ background: LIME }} />
          w trasie: dzień {s.day}
        </span>
      </div>
      <Panels
        active={active}
        prefix="ns"
        className="relative px-5 py-6 md:px-8 md:py-8"
        panels={[
          { id: "trasa", node: trasa },
          { id: "dziennik", node: dziennik },
          { id: "plecak", node: plecak },
          { id: "wspolpraca", node: wspolpraca },
        ]}
      />
      <div role="tablist" aria-label="Podstrony strony kanału Nocny Skład" className="relative grid grid-cols-4 border-t" style={{ borderColor: "oklch(100% 0 0 / 0.15)", background: COBALT_DEEP }}>
        {TABS.map((t, i) => (
          <button
            key={t}
            {...tab(t, i)}
            className="flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4"
            style={{ color: active === t ? LIME : "oklch(98% 0.01 265 / 0.7)", outlineColor: LIME }}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={ICONS[t]} />
            </svg>
            {LABELS[t]}
          </button>
        ))}
      </div>
      <style>{`@keyframes opblob{0%,100%{border-radius:42% 58% 63% 37%/41% 44% 56% 59%}50%{border-radius:58% 42% 38% 62%/55% 38% 62% 45%}}`}</style>
    </div>
  );
}

export default ConceptTravel;

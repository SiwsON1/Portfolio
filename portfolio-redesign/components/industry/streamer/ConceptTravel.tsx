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
  const [train, setTrain] = useState<{ x: number; y: number }>({ x: STOPS[3].x, y: STOPS[3].y });
  const mapRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const fracRef = useRef(3 / (STOPS.length - 1));

  // Pociag jedzie po torze do wybranego przystanku.
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    const lens = STOPS.map((_, i) => {
      let lo = 0, hi = total;
      for (let k = 0; k < 24; k++) {
        const mid = (lo + hi) / 2;
        const pt = path.getPointAtLength(mid);
        if (pt.x < STOPS[i].x) lo = mid; else hi = mid;
      }
      return (lo + hi) / 2;
    });
    const from = fracRef.current * total;
    const to = lens[stop];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 0 : 1200;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = dur ? Math.min(1, (now - t0) / dur) : 1;
      const e = 1 - Math.pow(1 - k, 3);
      const pt = path.getPointAtLength(from + (to - from) * e);
      setTrain({ x: pt.x, y: pt.y });
      if (k < 1) raf = requestAnimationFrame(step);
      else fracRef.current = to / total;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [stop]);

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
          <path d={PATH} fill="none" stroke={WHITE} strokeOpacity="0.16" strokeWidth="9" strokeDasharray="1.5 5" />
          <path ref={pathRef} d={PATH} fill="none" stroke={WHITE} strokeOpacity="0.22" strokeWidth="1.5" />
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
          <g transform={`translate(${train.x} ${train.y})`} aria-hidden>
            <circle r="16" fill={LIME} opacity="0.18" className="motion-safe:animate-ping" style={{ transformOrigin: "center", transformBox: "fill-box" }} />
            <rect x="-14" y="-9" width="28" height="18" rx="4" fill={WHITE} stroke={COBALT_DEEP} strokeWidth="2.5" />
            <rect x="-9" y="-5" width="7" height="5" rx="1" fill={COBALT_DEEP} />
            <rect x="2" y="-5" width="7" height="5" rx="1" fill={COBALT_DEEP} />
          </g>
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
      <div className="relative flex flex-col rounded-[1.5rem]" style={{ background: WHITE, color: COBALT_DEEP }}>
        <div className="p-5 pb-4">
          <div className="flex items-center justify-between text-[12px] font-semibold">
            <span>Bilet na odcinek</span>
            <span className="rounded-full px-2.5 py-1" style={{ background: COBALT, color: WHITE }}>dzień {s.day} z 15</span>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-[13px] opacity-70">{STOPS[Math.max(0, stop - 1)].city}</span>
            <span aria-hidden className="h-px flex-1 border-t-2 border-dashed" style={{ borderColor: COBALT }} />
            <span aria-hidden className="text-lg">→</span>
          </div>
          <p className={`${display.className} mt-1 text-[clamp(1.8rem,1.1rem+2vw,2.6rem)] leading-[0.95] uppercase`}>{s.city}</p>
          <p className="mt-3 text-[14px] font-medium leading-snug">{s.ep}</p>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
            <div><dt className="opacity-60">Wagon</dt><dd className="text-[15px] font-bold">7</dd></div>
            <div><dt className="opacity-60">Miejsce</dt><dd className="text-[15px] font-bold">54</dd></div>
            <div><dt className="opacity-60">Kuszetka</dt><dd className="text-[15px] font-bold">górna</dd></div>
          </dl>
        </div>
        <div aria-hidden className="relative mx-5 border-t-2 border-dotted" style={{ borderColor: "oklch(36% 0.22 265 / 0.3)" }}>
          <span className="absolute -left-8 -top-3 size-6 rounded-full" style={{ background: COBALT }} />
          <span className="absolute -right-8 -top-3 size-6 rounded-full" style={{ background: COBALT }} />
        </div>
        <div className="flex items-end justify-between gap-3 p-5 pt-4" aria-live="polite">
          <div>
            <p className="text-[12px] opacity-70">Czas lokalny tam teraz</p>
            <p className={`${display.className} text-4xl tabular-nums`}>{time ?? "--:--"}</p>
          </div>
          <svg aria-hidden viewBox="0 0 60 24" className="h-8 w-20">
            {Array.from({ length: 20 }, (_, i) => (
              <rect key={i} x={i * 3} y="0" width={i % 3 === 0 ? 2 : 1} height="24" fill={COBALT_DEEP} />
            ))}
          </svg>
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
      <div className="relative flex items-end justify-between gap-4 px-5 pt-6 md:px-8">
        <p className={`${display.className} text-[clamp(2rem,1rem+3.4vw,4rem)] uppercase leading-[0.88]`}>
          Nocny
          <br />
          <span style={{ color: LIME }}>Skład</span>
        </p>
        <div className="mb-1 hidden overflow-hidden rounded-lg font-mono text-[12px] sm:block" style={{ background: "oklch(14% 0.03 265)" }} aria-label="Tablica odjazdów">
          {STOPS.map((p, i) => (
            <div key={p.city} className="flex items-center gap-3 border-b px-3 py-1 last:border-b-0" style={{ borderColor: "oklch(100% 0 0 / 0.08)" }}>
              <span className="w-12 tabular-nums" style={{ color: LIME }}>dz. {String(p.day).padStart(2, "0")}</span>
              <span className="w-20 uppercase tracking-[0.08em]" style={{ color: i === stop ? LIME : WHITE }}>{p.city}</span>
              <span className="w-24 text-right" style={{ color: i < stop ? "oklch(98% 0.01 265 / 0.5)" : i === stop ? LIME : WHITE }}>
                {i < stop ? "zaliczony" : i === stop ? "● na żywo" : `za ${p.day - s.day} dni`}
              </span>
            </div>
          ))}
        </div>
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
    </div>
  );
}

export default ConceptTravel;

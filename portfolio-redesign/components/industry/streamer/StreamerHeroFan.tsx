"use client";

/**
 * Wachlarz czterech miniatur koncepcji w pierwszym ekranie strony streamerow.
 * Klik wybiera koncepcje w przelaczniku (zdarzenie kc:select) i przewija do #podglad.
 * Czysty CSS, bez zdjec i fontow koncepcji (nie obciaza LCP).
 */

type Mini = { id: string; name: string; niche: string; bg: string; fg: string; accent: string; rot: number; x: string; art: React.ReactNode };

const MINIS: Mini[] = [
  {
    id: "respawn",
    name: "Wieczny Respawn",
    niche: "gry",
    bg: "oklch(11% 0.02 280)",
    fg: "oklch(86% 0.19 135)",
    accent: "oklch(58% 0.22 25)",
    rot: -9,
    x: "0%",
    art: (
      <span className="absolute inset-x-3 top-9 bottom-10 rounded-md" style={{ background: "linear-gradient(160deg, oklch(35% 0.15 300), oklch(18% 0.05 280))" }}>
        <span className="absolute left-2 top-2 rounded-sm px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white" style={{ background: "oklch(58% 0.22 25)" }}>na żywo</span>
      </span>
    ),
  },
  {
    id: "igla",
    name: "Igła i Rowek",
    niche: "DJ, winyle",
    bg: "oklch(95% 0.03 85)",
    fg: "oklch(22% 0.03 40)",
    accent: "oklch(62% 0.21 30)",
    rot: -3,
    x: "19%",
    art: (
      <span className="absolute left-1/2 top-[52%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2" style={{ borderColor: "oklch(22% 0.03 40)", background: "radial-gradient(circle, oklch(62% 0.21 30) 0 18%, oklch(18% 0.01 40) 19%)" }} />
    ),
  },
  {
    id: "sklad",
    name: "Nocny Skład",
    niche: "IRL, podróże",
    bg: "oklch(45% 0.24 265)",
    fg: "oklch(98% 0.01 265)",
    accent: "oklch(92% 0.19 105)",
    rot: 4,
    x: "38%",
    art: (
      <svg viewBox="0 0 100 60" className="absolute inset-x-3 top-[38%] w-[calc(100%-1.5rem)]" aria-hidden>
        <path d="M6 14 L32 34 L58 44 L94 22" fill="none" stroke="oklch(92% 0.19 105)" strokeWidth="3" strokeLinecap="round" />
        {[[6, 14], [32, 34], [58, 44], [94, 22]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4" fill="oklch(92% 0.19 105)" />
        ))}
      </svg>
    ),
  },
  {
    id: "gambit",
    name: "Gambit po godzinach",
    niche: "szachy",
    bg: "oklch(93% 0.025 95)",
    fg: "oklch(20% 0.035 160)",
    accent: "oklch(48% 0.06 160)",
    rot: 10,
    x: "57%",
    art: (
      <span className="absolute inset-x-4 top-10 grid aspect-square grid-cols-4 border" style={{ borderColor: "oklch(20% 0.035 160)" }}>
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} style={{ background: (i + Math.floor(i / 4)) % 2 ? "oklch(48% 0.06 160)" : "oklch(86% 0.04 95)" }} />
        ))}
      </span>
    ),
  },
];

export function StreamerHeroFan() {
  const pick = (id: string) => {
    window.dispatchEvent(new CustomEvent("kc:select", { detail: id }));
  };

  return (
    <ul className="relative mx-auto h-[15rem] w-full max-w-[20rem] md:h-[17rem]" aria-label="Cztery koncepcje stron dla streamerów">
      {MINIS.map((m, i) => (
        <li key={m.id} className="contents">
        <a
          href="#podglad"
          onClick={() => pick(m.id)}
          aria-label={`Koncepcja ${m.name} (${m.niche}), przejdź do podglądu`}
          className="group absolute top-4 w-[40%] origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:-translate-y-3 focus-visible:z-10 focus-visible:-translate-y-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-peach motion-reduce:transition-none"
          style={{ left: m.x, rotate: `${m.rot}deg`, zIndex: i }}
        >
          <span
            className="relative block aspect-[3/4] overflow-hidden rounded-xl border border-black/20 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.85)] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-16px_rgba(0,0,0,0.9)]"
            style={{ background: m.bg, color: m.fg }}
          >
            <span className="absolute left-3 right-3 top-2.5 line-clamp-2 text-[11px] font-semibold leading-[1.15]">{m.name}</span>
            {m.art}
            <span className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9px] uppercase tracking-[0.14em] opacity-80">
              {m.niche}
              <i className="block size-2 rounded-full" style={{ background: m.accent }} />
            </span>
          </span>
        </a>
        </li>
      ))}
    </ul>
  );
}

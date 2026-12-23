import type { ReactNode } from "react";

/**
 * Diagnoza na stronie streamerow: kazdy problem jako karta "teraz" i "na Twojej
 * stronie" z mala ilustracja przed i po. Tekst bez zmian, dzielony na zdania.
 */

const FIX = /^(Zaprojektuję|Strona streamera|Przygotuję|Zamiast)/;

function split(body: string) {
  const parts = body.split(/(?<=[.?!])\s+/);
  const i = parts.findIndex((p) => FIX.test(p));
  if (i <= 0) return { now: body, fix: "" };
  return { now: parts.slice(0, i).join(" "), fix: parts.slice(i).join(" ") };
}

const Tag = ({ children, on }: { children: ReactNode; on?: boolean }) => (
  <span className={`mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] ${on ? "text-peach" : "text-ink-faint"}`}>{children}</span>
);

const box = "rounded-lg border border-line bg-bg p-3";

const BEFORE: ReactNode[] = [
  <div key="0" className={`${box} grid h-full place-items-center`}>
    <div className="relative w-full rounded border border-dashed border-line px-3 py-4 text-center">
      <p className="font-mono text-[11px] text-ink-faint">plan_v4_FINAL.png</p>
      <p className="mt-1 text-[11px] text-ink-faint">#ogłoszenia · 3 dni temu</p>
      <span aria-hidden className="absolute inset-x-3 top-1/2 h-px -rotate-6 bg-[oklch(60%_0.18_25)]" />
    </div>
  </div>,
  <div key="1" className={`${box} space-y-1.5`}>
    {["twitch.tv/…", "youtu.be/…", "kick.com/…", "discord.gg/…"].map((l, i) => (
      <p key={l} className="truncate rounded bg-bg-elev px-2 py-1 font-mono text-[11px] text-ink-faint" style={{ marginLeft: `${(i % 2) * 14}px` }}>
        {l}
      </p>
    ))}
  </div>,
  <div key="2" className={`${box} space-y-1.5`}>
    {["Re: współpraca?", "Re: Re: statystyki kanału", "Fwd: Re: wolne terminy?"].map((m) => (
      <p key={m} className="flex items-center gap-2 truncate border-b border-line pb-1.5 text-[11px] text-ink-faint last:border-0">
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-ink-faint" />
        {m}
      </p>
    ))}
  </div>,
  <div key="3" className={`${box} grid grid-cols-2 gap-1.5`}>
    {[0, 1, 2, 3].map((i) => (
      <span key={i} className="grid aspect-video place-items-center rounded bg-bg-elev">
        <span aria-hidden className="size-3.5 rounded-full border-2 border-ink-faint border-t-transparent motion-safe:animate-spin" />
      </span>
    ))}
  </div>,
];

const AFTER: ReactNode[] = [
  <div key="0" className={`${box} space-y-1`}>
    {[
      ["Pon", "19:00", "Twitch", false],
      ["Śr", "20:00", "Twitch", true],
      ["Pt", "21:00", "YouTube", false],
    ].map(([d, h, p, on]) => (
      <p key={d as string} className={`grid grid-cols-[1.75rem_1fr] sm:grid-cols-[2rem_3rem_1fr] rounded px-2 py-1 text-[11px] ${on ? "bg-peach/15 text-ink" : "text-ink-mute"}`}>
        <span className={on ? "font-bold text-peach" : ""}>{d}</span>
        <span className="font-mono">{h}</span>
        <span className="hidden truncate text-right font-mono text-ink-faint sm:block">{on ? "dziś · " : ""}{p}</span>
      </p>
    ))}
  </div>,
  <div key="1" className={`${box} space-y-1.5`}>
    <p className="rounded bg-peach px-2 py-1.5 text-center text-[11px] font-medium text-bg">Oglądaj na żywo</p>
    <div className="grid grid-cols-3 gap-1.5">
      {["Plan", "Klipy", "Discord"].map((l) => (
        <p key={l} className="rounded border border-line px-1 py-1 text-center text-[11px] text-ink-mute">{l}</p>
      ))}
    </div>
  </div>,
  <div key="2" className={`${box} space-y-1.5`}>
    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-peach">Współpraca</p>
    <p className="text-[11px] text-ink-mute">Formaty · terminy · dane widowni</p>
    <p className="rounded border border-peach/60 px-2 py-1 text-center text-[11px] text-peach">Wyślij zapytanie</p>
  </div>,
  <div key="3" className={`${box} grid grid-cols-[1fr_auto] items-center gap-3`}>
    <div className="grid grid-cols-2 gap-1.5">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="grid aspect-video place-items-center rounded bg-[linear-gradient(135deg,oklch(30%_0.05_280),oklch(22%_0.03_300))]">
          <svg viewBox="0 0 24 24" className="size-3 fill-ink" aria-hidden><path d="M7 4.5v15l12-7.5z" /></svg>
        </span>
      ))}
    </div>
    <span className="grid size-14 place-items-center rounded-full border-[3px] border-[oklch(72%_0.17_150)] text-center font-mono text-[10px] leading-tight text-ink">
      cel<br />90+
    </span>
  </div>,
];

export function StreamerPains({ pains }: { pains: { title: string; body: string }[] }) {
  return (
    <ol className="grid grid-cols-1 gap-px border border-line bg-line lg:grid-cols-2">
      {pains.map((p, i) => {
        const { now, fix } = split(p.body);
        return (
          <li key={p.title} className="flex flex-col bg-bg p-6 md:p-9">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-peach">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display italic text-ink" style={{ fontSize: "clamp(1.45rem, 1rem + 1.1vw, 2rem)", letterSpacing: "-0.025em", lineHeight: 1.08 }}>
                {p.title}
              </h3>
            </div>

            <div aria-hidden className="mt-6 grid grid-cols-1 items-stretch gap-2 min-[480px]:grid-cols-[1fr_auto_1fr] sm:gap-3">
              <div className="min-w-0 overflow-hidden opacity-80">{BEFORE[i]}</div>
              <span className="self-center justify-self-center font-mono text-sm text-peach max-[479px]:rotate-90">→</span>
              <div className="min-w-0 overflow-hidden">{AFTER[i]}</div>
            </div>

            <div className="mt-6 grid flex-1 gap-5 sm:grid-cols-2">
              <div>
                <Tag>Teraz</Tag>
                <p className="text-[15px] leading-relaxed text-ink-mute">{now}</p>
              </div>
              {fix && (
                <div className="sm:border-l sm:border-line sm:pl-5">
                  <Tag on>Na Twojej stronie</Tag>
                  <p className="text-[15px] leading-relaxed text-ink">{fix}</p>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

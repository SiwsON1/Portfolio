"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Zakres strony streamera: schemat strony kanalu, na ktorym podswietla sie wybrany
 * element, obok jego opis (tekst z danych branzy bez zmian). Kolejnosc elementow
 * jak w danych: status, harmonogram, klipy, Discord i linki, sponsorzy, merch.
 */

type Item = { title: string; body: string };

const zone = (on: boolean) =>
  `rounded-md border transition-[border-color,background-color] duration-200 ease-out ${
    on ? "border-peach bg-peach/10" : "border-white/[0.08] bg-white/[0.03]"
  }`;
const bar = (on: boolean, w: string) => (
  <span aria-hidden className={`block h-1.5 rounded-full transition-colors duration-200 ${on ? "bg-peach/70" : "bg-white/12"}`} style={{ width: w }} />
);

function Schema({ active, pick }: { active: number; pick: (i: number) => void }) {
  const on = (i: number) => active === i;
  const z = (i: number, cls: string, children: React.ReactNode) => (
    <div onMouseEnter={() => pick(i)} className={`${zone(on(i))} ${cls}`}>
      {children}
    </div>
  );
  return (
    <div aria-hidden className="overflow-hidden rounded-xl border border-white/10 bg-[oklch(12%_0.02_280)] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2">
        <span className="flex gap-1">
          <i className="size-2 rounded-full bg-white/15" />
          <i className="size-2 rounded-full bg-white/15" />
          <i className="size-2 rounded-full bg-white/15" />
        </span>
        <span className="flex-1 rounded bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-ink-faint">twojkanal.tv</span>
      </div>
      <div className="grid gap-2 p-2.5 sm:gap-2.5 sm:p-3">
        {/* status: odtwarzacz z plakietka */}
        {z(0, "relative grid aspect-[16/6] place-items-center overflow-hidden", <>
          <Image src="/branze/streamerzy/klip-4.webp" alt="" fill sizes="420px" className={`object-cover transition-opacity duration-300 ${on(0) ? "opacity-60" : "opacity-15"}`} />
          <span className={`absolute left-2 top-2 z-[1] flex items-center gap-1 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white transition-colors duration-200 ${on(0) ? "bg-[oklch(54%_0.22_25)]" : "bg-white/15"}`}>
            <i className={`size-1 rounded-full bg-white ${on(0) ? "motion-safe:animate-pulse" : ""}`} /> na żywo
          </span>
          <span className={`relative grid size-8 place-items-center rounded-full transition-colors duration-200 ${on(0) ? "bg-peach text-bg" : "bg-white/10 text-white/40"}`}>
            <svg viewBox="0 0 24 24" className="size-3.5 translate-x-px fill-current"><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        </>)}
        {/* harmonogram: tydzien */}
        {z(1, "grid grid-cols-7 gap-1 p-1.5", ["pon", "wt", "śr", "czw", "pt", "sob", "nd"].map((d, i) => (
          <span key={d} className="text-center">
            <span className="block text-[8px] uppercase tracking-wider text-ink-faint">{d}</span>
            <span className={`mx-auto mt-1 block h-1.5 w-3/4 rounded-full transition-colors duration-200 ${[0, 2, 3, 4, 5].includes(i) ? (on(1) ? "bg-peach/80" : "bg-white/15") : "bg-transparent"}`} />
          </span>
        )))}
        {/* klipy */}
        {z(2, "grid grid-cols-3 gap-1.5 p-1.5", [0, 1, 2].map((i) => (
          <span key={i} className="relative grid aspect-video place-items-center overflow-hidden rounded bg-white/[0.05]">
            <Image src={`/branze/streamerzy/klip-${i + 1}.webp`} alt="" fill sizes="140px" className={`object-cover transition-opacity duration-300 ${on(2) ? "opacity-80" : "opacity-15"}`} />
            <svg viewBox="0 0 24 24" className={`relative size-2.5 fill-current transition-colors duration-200 ${on(2) ? "text-peach" : "text-white/25"}`}><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        )))}
        <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
          {/* discord i linki */}
          {z(3, "space-y-1.5 p-2", <>
            {["78%", "62%", "70%"].map((w, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <i className={`size-2 shrink-0 rounded-sm transition-colors duration-200 ${on(3) ? (i === 0 ? "bg-[oklch(60%_0.17_275)]" : "bg-peach/70") : "bg-white/15"}`} />
                {bar(on(3), w)}
              </span>
            ))}
          </>)}
          {/* sponsorzy */}
          {z(4, "flex flex-col justify-between gap-1.5 p-2", <>
            <span className="flex gap-1">
              {[0, 1, 2].map((i) => <i key={i} className={`h-3 flex-1 rounded-sm transition-colors duration-200 ${on(4) ? "bg-peach/30" : "bg-white/[0.06]"}`} />)}
            </span>
            <span className={`block h-3.5 rounded-sm transition-colors duration-200 ${on(4) ? "bg-peach" : "bg-white/12"}`} />
          </>)}
        </div>
        {/* merch */}
        {z(5, "grid grid-cols-3 gap-1.5 p-1.5", [0, 1, 2].map((i) => (
          <span key={i} className="space-y-1">
            <span className={`grid aspect-[4/3] place-items-center rounded transition-colors duration-200 ${on(5) ? "bg-peach/15" : "bg-white/[0.05]"}`}>
              <svg viewBox="0 0 32 32" className={`size-5 fill-current transition-colors duration-200 ${on(5) ? "text-peach" : ["text-[oklch(45%_0.09_300)]", "text-white/25", "text-[oklch(50%_0.12_145)]"][i]}`}>
                <path d="M11 5l-6 4 2.5 4.5L10 12v15h12V12l2.5 1.5L27 9l-6-4c-1 2-3 3-5 3s-4-1-5-3z" />
              </svg>
            </span>
            {bar(on(5), "60%")}
          </span>
        )))}
      </div>
    </div>
  );
}

export function StreamerScope({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="relative grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10 lg:gap-14">
      {/* od md schemat przyklejony obok listy; na telefonie pokazuje sie w otwartym punkcie */}
      <div className="hidden md:col-span-5 md:block">
        <div className="sticky top-28">
          <Schema active={active} pick={setActive} />
        </div>
      </div>
      <ul className="md:col-span-7 lg:col-span-7 border-t border-line">
        {items.map((m, i) => {
          const open = active === i;
          return (
            <li key={m.title} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  id={`zakres-${i}`}
                  aria-expanded={open}
                  aria-controls={`zakres-p-${i}`}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-center gap-4 py-5 text-left md:py-6"
                >
                  <span aria-hidden className={`size-2 shrink-0 rounded-full transition-colors duration-200 ${open ? "bg-peach" : "bg-ink-faint/50 group-hover:bg-ink-mute"}`} />
                  <span
                    className={`font-display italic transition-colors duration-200 ${open ? "text-ink" : "text-ink-mute group-hover:text-ink"}`}
                    style={{ fontSize: "clamp(1.3rem, 1rem + 0.9vw, 1.85rem)", letterSpacing: "-0.02em", lineHeight: 1.1, fontVariationSettings: '"opsz" 144, "SOFT" 50, "WONK" 0' }}
                  >
                    {m.title}
                  </span>
                </button>
              </h3>
              <div
                id={`zakres-p-${i}`}
                role="region"
                aria-labelledby={`zakres-${i}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden" inert={!open}>
                  {open && (
                    <div className="mb-5 ml-6 max-w-[11.5rem] md:hidden">
                      <Schema active={active} pick={setActive} />
                    </div>
                  )}
                  <p className="max-w-[60ch] pb-6 pl-6 leading-relaxed text-ink-mute">{m.body}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

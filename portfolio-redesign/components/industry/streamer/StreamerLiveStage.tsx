"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { warsawNow } from "@/components/industry/StreamerConcept";

/**
 * Pierwszy ekran strony streamerow: okno strony kanalu "na zywo". Transmisja z licznikiem,
 * czat, alerty z modulow strony (sklep, sub, sponsor) i harmonogram tygodnia.
 * Dane przykladowe, kanal fikcyjny. Ruch wylacza prefers-reduced-motion.
 */

const LIME = "oklch(86% 0.19 135)";
const RED = "oklch(54% 0.22 25)";

const CHAT = [
  { n: "kubek_kawy", c: "oklch(78% 0.14 60)", t: "o której jutro?" },
  { n: "mod_ania", c: LIME, t: "harmonogram na stronie, w Twoim czasie" },
  { n: "pixelwilk", c: "oklch(75% 0.13 250)", t: "bluza z dropu już jest??" },
  { n: "rakieta22", c: "oklch(78% 0.15 330)", t: "ten klip z wczoraj XD" },
  { n: "mod_ania", c: LIME, t: "klipy w zakładce, ładują się po kliknięciu" },
  { n: "zielony_lis", c: "oklch(80% 0.15 150)", t: "jest discord?" },
  { n: "bartek_gg", c: "oklch(78% 0.12 200)", t: "wzięte L, BLIK w 10 sekund" },
  { n: "kubek_kawy", c: "oklch(78% 0.14 60)", t: "GG" },
];

const ALERTS = [
  { k: "Sklep", t: "bartek_gg kupił Bluzę Respawn", s: "189 zł · Paczkomat" },
  { k: "Sub", t: "pixelwilk subskrybuje od 6 miesięcy", s: "dziękuję!" },
  { k: "Współpraca", t: "Nowe zapytanie od marki", s: "trafiło na Twój mail" },
];

const WEEK = [
  { d: 1, l: "pon", h: "20:00" },
  { d: 2, l: "wt", h: "" },
  { d: 3, l: "śr", h: "20:00" },
  { d: 4, l: "czw", h: "18:00" },
  { d: 5, l: "pt", h: "21:00" },
  { d: 6, l: "sob", h: "18:00" },
  { d: 0, l: "nd", h: "" },
];

export function StreamerLiveStage() {
  const [step, setStep] = useState(0);
  const [viewers, setViewers] = useState(1284);
  const [today, setToday] = useState<number | null>(null);
  const [motion, setMotion] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(!reduce);
    setToday(warsawNow().day);
    if (reduce) {
      setStep(4);
      return;
    }
    const id = window.setInterval(() => {
      setStep((s) => s + 1);
      setViewers((v) => v + Math.round(Math.random() * 9 - 2));
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const shown = Array.from({ length: 7 }, (_, i) => CHAT[(step + i) % CHAT.length]);
  const alert = ALERTS[Math.floor(step / 3) % ALERTS.length];
  const alertKey = Math.floor(step / 3);

  return (
    <div className="relative" aria-label="Przykład strony kanału na żywo: transmisja, czat, alerty i harmonogram" role="img">
      {/* poswiata pod oknem */}
      <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 opacity-70 blur-3xl" style={{ background: "radial-gradient(60% 50% at 60% 40%, oklch(45% 0.2 300 / 0.45), transparent 70%), radial-gradient(40% 40% at 20% 80%, oklch(70% 0.17 135 / 0.18), transparent 70%)" }} />

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[oklch(12%_0.02_280)] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)]">
        {/* pasek przegladarki */}
        <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <i className="size-2.5 rounded-full bg-white/15" />
            <i className="size-2.5 rounded-full bg-white/15" />
            <i className="size-2.5 rounded-full bg-white/15" />
          </span>
          <span className="flex-1 truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-ink-mute">twojkanal.tv</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_13.5rem]">
          {/* transmisja */}
          <div className="relative aspect-video overflow-hidden bg-black">
            <Image src="/branze/streamerzy/klip-1.webp" alt="" fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 55%, rgba(0,0,0,0.8) 100%)" }} />
            <div className="absolute left-3 top-3 flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white" style={{ background: RED }}>
                <i className={`size-1.5 rounded-full bg-white ${motion ? "animate-pulse" : ""}`} /> na żywo
              </span>
              <span className="rounded bg-black/55 px-2 py-1 font-mono text-[11px] tabular-nums text-white/90">{viewers.toLocaleString("pl-PL")} widzów</span>
            </div>

            {/* alert z modulu strony */}
            <div key={alertKey} className="absolute left-3 top-12 w-[min(15rem,70%)] sm:left-auto sm:right-3 sm:top-3 rounded-lg border border-white/10 bg-[oklch(16%_0.03_280/0.92)] p-3 shadow-xl backdrop-blur-sm" style={motion ? { animation: "lsalert 600ms cubic-bezier(0.16,1,0.3,1)" } : undefined}>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: LIME }}>{alert.k}</span>
              <span className="mt-1 block text-[13px] leading-snug text-white">{alert.t}</span>
              <span className="block text-[11px] text-white/60">{alert.s}</span>
            </div>

            <div className="absolute inset-x-3 bottom-3 hidden text-white sm:block">
              <span className="block text-[15px] font-semibold leading-tight sm:text-[17px]">Wieczór z widzami: plan na sezon</span>
              <span className="mt-1 block text-[11px] text-white/70">Twitch · YouTube · Kick, jeden adres</span>
            </div>
          </div>

          {/* czat */}
          <div className="hidden flex-col border-l border-white/[0.07] sm:flex" aria-hidden>
            <span className="border-b border-white/[0.07] px-3 py-2 text-[11px] text-ink-mute">Czat</span>
            <ul className="flex flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-3">
              {shown.map((m, i) => (
                <li key={`${step}-${i}`} className="text-[12px] leading-snug text-white/85" style={motion && i === 6 ? { animation: "lschat 450ms ease-out" } : undefined}>
                  <b className="font-semibold" style={{ color: m.c }}>{m.n}</b> {m.t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* harmonogram */}
        <div className="grid grid-cols-7 border-t border-white/[0.07]">
          {WEEK.map((w) => {
            const on = today === w.d;
            return (
              <div key={w.l} className={`px-1 py-2.5 text-center ${on ? "bg-white/[0.06]" : ""}`}>
                <span className={`block text-[10px] uppercase tracking-[0.12em] ${on ? "text-white" : "text-ink-faint"}`}>{w.l}</span>
                <span className="mt-0.5 block font-mono text-[12px] tabular-nums" style={{ color: w.h ? (on ? LIME : "oklch(82% 0.01 280)") : "oklch(66% 0.01 280)" }}>{w.h || "wolne"}</span>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`@keyframes lsalert{from{opacity:0;transform:translateY(-8px) scale(.97)}to{opacity:1;transform:none}}@keyframes lschat{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

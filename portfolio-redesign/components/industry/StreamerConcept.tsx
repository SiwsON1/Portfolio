"use client";

import Image from "next/image";
import { Anton } from "next/font/google";
import { useEffect, useState } from "react";
import { DemoAction, Panels, useTabs } from "@/components/industry/streamer/tabs";

/**
 * Koncepcja strony streamera na fikcyjnym kanale WIECZNY RESPAWN (gry, FPS). Pokazuje
 * moduly z oferty: status na zywo z komunikatem zastepczym, harmonogram w czasie
 * polskim, klipy ladowane po kliknieciu, drop merchu z koszykiem, strefa dla sponsorow. Bez danych z API.
 * Zdjecia: Unsplash (licencja Unsplash), public/branze/streamerzy.
 */

const TABS = ["start", "plan", "klipy", "sklep", "sponsor"] as const;
const LABELS: Record<(typeof TABS)[number], string> = {
  start: "Start",
  plan: "Harmonogram",
  klipy: "Klipy",
  sklep: "Sklep",
  sponsor: "Współpraca",
};

/** Tydzien: dzien (0 = niedziela), godzina startu w czasie polskim. */
const SCHEDULE = [
  { day: 1, label: "Pon", time: "19:00", hour: 19, dur: 3, topic: "Ranked do skutku", platform: "Twitch" },
  { day: 3, label: "Śr", time: "20:00", hour: 20, dur: 2, topic: "Nowa gra, pierwsze wrażenia", platform: "Twitch" },
  { day: 4, label: "Czw", time: "18:00", hour: 18, dur: 2, topic: "Q&A z widzami", platform: "YouTube" },
  { day: 5, label: "Pt", time: "21:00", hour: 21, dur: 3, topic: "Turniej społeczności", platform: "Twitch" },
  { day: 0, label: "Nd", time: "16:00", hour: 16, dur: 3, topic: "Speedrun i luźna rozmowa", platform: "Kick" },
];
/** Wiersze rozpiski od poniedzialku; os godzin 14:00-24:00. */
const WEEK_ROWS = [[1, "Pon"], [2, "Wt"], [3, "Śr"], [4, "Czw"], [5, "Pt"], [6, "Sob"], [0, "Nd"]] as const;
const H0 = 14;
const HSPAN = 10;

const FORMATS = [
  { id: "lok", name: "Lokowanie produktu", desc: "Produkt w kadrze i krótka wzmianka na żywo" },
  { id: "ov", name: "Overlay i komenda", desc: "Logo na ekranie, komenda !marka na czacie" },
  { id: "odc", name: "Odcinek sponsorowany", desc: "Cały stream wokół Twojej gry lub sprzętu" },
  { id: "tur", name: "Nagroda w turnieju", desc: "Twoja nagroda dla zwycięzcy turnieju widzów" },
];

const CLIPS = [
  { title: "Clutch 1 na 4 w ostatniej rundzie", len: "0:42", img: "/branze/streamerzy/klip-1.webp" },
  { title: "Czat wybiera build, ja cierpię", len: "1:18", img: "/branze/streamerzy/klip-2.webp" },
  { title: "Najgorszy skok w historii kanału", len: "0:27", img: "/branze/streamerzy/klip-3.webp" },
  { title: "Finał turnieju społeczności", len: "2:05", img: "/branze/streamerzy/klip-4.webp" },
];

const ACCENT = "oklch(86% 0.19 135)";
const INK = "oklch(14% 0.02 280)";

const anton = Anton({ weight: "400", subsets: ["latin", "latin-ext"], display: "swap", preload: false });

/** Drop merchu: ceny przykladowe, limit serii. */
const MERCH = [
  { id: "bluza", name: "Bluza Respawn", price: 189, sizes: ["S", "M", "L", "XL"], color: "oklch(30% 0.09 300)" },
  { id: "tee", name: "Koszulka GG", price: 89, sizes: ["S", "M", "L", "XL"], color: "oklch(22% 0.02 280)" },
  { id: "mata", name: "Podkładka XL", price: 79, sizes: [], color: "oklch(40% 0.14 145)" },
];
const DROP_LIMIT = 150;

/** Sylwetki produktow (SVG), bez zdjec. */
function MerchShape({ kind, color }: { kind: string; color: string }) {
  const print = <text x="50" y={kind === "mata" ? 52 : 50} textAnchor="middle" fontSize="7" fontWeight="700" letterSpacing="1.5" fill={ACCENT} fontFamily="ui-monospace, monospace">RESPAWN</text>;
  if (kind === "mata")
    return (
      <svg viewBox="0 0 100 100" className="h-[70%] w-auto">
        <rect x="6" y="30" width="88" height="40" rx="5" fill={color} />
        <rect x="6" y="30" width="88" height="40" rx="5" fill="none" stroke={ACCENT} strokeOpacity="0.5" />
        {print}
      </svg>
    );
  const hood = kind === "bluza";
  return (
    <svg viewBox="0 0 100 100" className="h-[78%] w-auto">
      <path
        d={hood
          ? "M38 14 Q50 4 62 14 L80 22 L94 50 L84 56 L76 42 L76 92 L24 92 L24 42 L16 56 L6 50 L20 22 Z"
          : "M38 14 Q50 22 62 14 L80 22 L94 40 L82 48 L76 40 L76 92 L24 92 L24 40 L18 48 L6 40 L20 22 Z"}
        fill={color}
        stroke="rgba(255,255,255,0.14)"
      />
      {hood && <path d="M40 15 Q50 30 60 15" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth="2" />}
      {print}
    </svg>
  );
}
const DROP_SOLD = 113;
/** Nicki z czatu w hero, kupujacy z dropu (dane przykladowe). */
const BUYERS = [
  { n: "bartek_gg", c: "oklch(78% 0.12 200)" },
  { n: "pixelwilk", c: "oklch(75% 0.13 250)" },
  { n: "kubek_kawy", c: "oklch(78% 0.14 60)" },
  { n: "zielony_lis", c: "oklch(80% 0.15 150)" },
];

export function warsawNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Warsaw",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

function nextStream() {
  const now = warsawNow();
  let best: { slot: (typeof SCHEDULE)[number]; inMin: number } | null = null;
  for (const slot of SCHEDULE) {
    let diff = ((slot.day - now.day + 7) % 7) * 1440 + slot.hour * 60 - now.minutes;
    if (diff <= 0) diff += 7 * 1440;
    if (!best || diff < best.inMin) best = { slot, inMin: diff };
  }
  return best!;
}

function fmtIn(min: number) {
  const d = Math.floor(min / 1440);
  const h = Math.floor((min % 1440) / 60);
  const m = min % 60;
  if (d > 0) return `za ${d} d ${h} h`;
  if (h > 0) return `za ${h} h ${m} min`;
  return `za ${m} min`;
}

export function StreamerConcept() {
  const { active, tab } = useTabs(TABS, "nk");
  const [next, setNext] = useState<ReturnType<typeof nextStream> | null>(null);
  const [today, setToday] = useState<number | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [size, setSize] = useState<Record<string, string>>({ bluza: "M", tee: "M" });
  const [formats, setFormats] = useState<Set<string>>(new Set(["ov"]));
  const [dropLeft, setDropLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      setNext(nextStream());
      const now = warsawNow();
      setToday(now.day);
      // drop konczy sie w niedziele o 23:59 czasu polskiego
      setDropLeft(((7 - now.day) % 7) * 1440 + 1439 - now.minutes);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const start = (
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => setPlaying((p) => (p === 2 ? null : 2))}
          aria-pressed={playing === 2}
          className="group relative block aspect-video overflow-hidden rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peach"
        >
          <Image
            src="/branze/streamerzy/klip-3.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 90vw, 600px"
            className={`object-cover transition duration-700 group-hover:scale-[1.03] ${playing === 2 ? "blur-sm brightness-50" : ""}`}
          />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
          <span className="absolute left-4 top-4 rounded-sm px-2 py-1 text-[11px] font-bold uppercase text-black" style={{ background: ACCENT }}>
            Klip tygodnia
          </span>
          {playing === 2 ? (
            <span className="absolute inset-0 grid place-items-center p-4 text-center text-[13px] text-white">Tu ładuje się odtwarzacz. Dopiero teraz, po kliknięciu.</span>
          ) : (
            <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
              <span className={`${anton.className} block text-[clamp(1.5rem,1rem+1.6vw,2.4rem)] uppercase leading-[0.95] text-white`}>Najgorszy skok w historii kanału</span>
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full text-black transition-transform duration-300 group-hover:scale-110" style={{ background: ACCENT }}>
                <svg viewBox="0 0 24 24" className="size-5 translate-x-px fill-current"><path d="M7 4.5v15l12-7.5z" /></svg>
              </span>
            </span>
          )}
        </button>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 3].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPlaying((p) => (p === i ? null : i))}
              aria-pressed={playing === i}
              aria-label={`${CLIPS[i].len}, klip: ${CLIPS[i].title}`}
              className="group relative aspect-video overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-peach"
            >
              <Image src={CLIPS[i].img} alt="" fill sizes="200px" className={`object-cover transition duration-500 group-hover:scale-105 ${playing === i ? "blur-sm brightness-50" : ""}`} />
              <span aria-hidden className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/0" />
              <span className="absolute bottom-1.5 right-1.5 rounded-sm bg-black/70 px-1.5 py-0.5 font-mono text-[10px] text-white">{CLIPS[i].len}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="rounded-xl p-5 text-black" style={{ background: ACCENT }}>
          <p className="text-[13px] font-semibold">Następny stream</p>
          <p className={`${anton.className} mt-1 text-[clamp(2.6rem,1.6rem+3vw,4.2rem)] uppercase leading-[0.9]`}>
            {next ? `${next.slot.label} ${next.slot.time}` : "\u00a0"}
          </p>
          <p className="mt-2 text-[15px] font-medium">{next ? next.slot.topic : "\u00a0"}</p>
          <p className="mt-0.5 text-[13px] opacity-75">{next ? `${fmtIn(next.inMin)}, Twój czas` : "\u00a0"}</p>
        </div>
        <DemoAction
          note="U Ciebie: link do Twojego serwera."
          className="w-full rounded-xl px-5 py-4 text-left text-[15px] font-semibold text-white transition hover:brightness-110"
          style={{ background: "oklch(52% 0.2 275)" }}
        >
          Wbijaj na Discorda <span aria-hidden>→</span>
        </DemoAction>
        <ul className="grid grid-cols-2 gap-2 text-[13px]">
          {[
            ["Twitch", "nadaję"],
            ["YouTube", "VOD-y i shorty"],
            ["Kick", "niedziele"],
            ["TikTok", "klipy"],
          ].map(([n, d]) => (
            <li key={n} className="rounded-lg border border-white/10 px-3 py-2.5">
              <span className="block font-semibold text-white">{n}</span>
              <span className="block text-[12px] text-white/55">{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const plan = (
    <div>
      <div className="mb-3 grid grid-cols-[2.75rem_1fr] gap-x-3 sm:grid-cols-[3.5rem_1fr]">
        <span />
        <div className="relative h-4 text-[11px] text-ink-faint">
          {[14, 16, 18, 20, 22].map((h) => (
            <span key={h} className={`absolute -translate-x-1/2 tabular-nums first:translate-x-0 ${h % 4 ? "max-sm:hidden" : ""}`} style={{ left: `${((h - H0) / HSPAN) * 100}%` }}>{h}:00</span>
          ))}
        </div>
      </div>
      <ul className="space-y-2">
        {WEEK_ROWS.map(([d, label]) => {
          const s = SCHEDULE.find((x) => x.day === d);
          const isToday = today === d;
          return (
            <li key={d} className="grid grid-cols-[2.75rem_1fr] items-center gap-x-3 sm:grid-cols-[3.5rem_1fr]">
              <span className={`${anton.className} text-2xl uppercase leading-none sm:text-3xl`} style={{ color: isToday ? ACCENT : s ? "white" : "oklch(40% 0.02 280)" }}>
                {label}
              </span>
              <div className="relative h-14 overflow-hidden rounded-md bg-white/[0.04]" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 20%)" }}>
                {s ? (
                  <div
                    className="absolute inset-y-1 flex min-w-0 items-center gap-3 rounded px-3"
                    style={{ left: `${((s.hour - H0) / HSPAN) * 100}%`, width: `${(s.dur / HSPAN) * 100}%`, background: isToday ? ACCENT : "oklch(30% 0.03 280)", color: isToday ? "black" : "white" }}
                  >
                    <span className={`${anton.className} shrink-0 text-xl leading-none`}>{s.time}</span>
                    <span className="hidden min-w-0 lg:block">
                      <span className="block truncate text-[13px] font-semibold leading-tight">{s.topic}</span>
                      <span className="block text-[11px] opacity-70">{s.platform}{isToday ? ", dziś" : ""}</span>
                    </span>
                  </div>
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-[12px] text-ink-faint">wolne</span>
                )}
              </div>
              {s && <span className="col-start-2 mt-1 truncate text-[12px] text-ink-mute lg:hidden">{s.topic}, {s.platform}</span>}
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <p className="max-w-[44ch] text-[13px] text-ink-mute">Czas polski. Rozpiskę zmieniasz w panelu, bez robienia nowej grafiki.</p>
        <DemoAction
          note="U Ciebie: plik do kalendarza widza z godzinami w jego strefie."
          className="min-h-11 rounded-full px-5 text-[13px] font-semibold text-black transition hover:brightness-110"
          style={{ background: ACCENT }}
        >
          Dodaj do kalendarza
        </DemoAction>
      </div>
    </div>
  );

  const klipy = (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {CLIPS.map((c, i) => (
        <button
          key={c.title}
          type="button"
          onClick={() => setPlaying((p) => (p === i ? null : i))}
          aria-pressed={playing === i}
          className="group text-left rounded-lg overflow-hidden border border-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-peach"
        >
          <span className="relative block aspect-video bg-bg-elev overflow-hidden">
            <Image
              src={c.img}
              alt=""
              fill
              sizes="(max-width: 640px) 90vw, 420px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {playing === i ? (
              <span className="absolute inset-0 grid place-items-center bg-black/20">
                <span className="grid size-11 place-items-center rounded-full text-black" style={{ background: ACCENT }} aria-hidden>
                  <svg viewBox="0 0 24 24" className="size-4 fill-current"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
                </span>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                  <span className="block h-full origin-left motion-safe:animate-[rspclip_linear_forwards]" style={{ background: ACCENT, animationDuration: `${c.len.split(":").reduce((a, n) => a * 60 + Number(n), 0)}s` }} />
                </span>
              </span>
            ) : (
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110" aria-hidden>
                  <svg viewBox="0 0 24 24" className="size-4 translate-x-px fill-current"><path d="M7 4.5v15l12-7.5z" /></svg>
                </span>
              </span>
            )}
            <span className="absolute right-2 bottom-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-white">{c.len}</span>
          </span>
          <span className="block px-3 py-2.5 text-[13px] text-ink">{c.title}</span>
        </button>
      ))}
    </div>
  );

  const inCart = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = MERCH.reduce((sum, m) => sum + (cart[m.id] ?? 0) * m.price, 0);
  const left = DROP_LIMIT - DROP_SOLD - inCart;

  const sklep = (
    <div className="grid gap-6 lg:grid-cols-[1fr_17rem]">
      <div>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-lg text-ink">Drop „Sezon 4”, seria limitowana</p>
          <p className="font-mono text-[11px] text-ink-mute">
            zostało <span style={{ color: ACCENT }}>{left}</span> z {DROP_LIMIT}
          </p>
        </div>
        <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden>
          <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${((DROP_LIMIT - left) / DROP_LIMIT) * 100}%`, background: ACCENT }} />
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {MERCH.map((m) => (
            <li key={m.id} className="flex flex-col rounded-lg border border-line p-3">
              <span aria-hidden className="relative mb-3 grid aspect-[16/9] place-items-center overflow-hidden rounded-md bg-white/[0.04] sm:aspect-[4/3]">
                <MerchShape kind={m.id} color={m.color} />
              </span>
              <span className="text-[14px] text-ink">{m.name}</span>
              <span className="font-mono text-[12px] text-ink-mute">{m.price} zł</span>
              {m.sizes.length > 0 && (
                <span className="mt-2 flex gap-1" role="group" aria-label={`Rozmiar: ${m.name}`}>
                  {m.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      aria-pressed={size[m.id] === sz}
                      onClick={() => setSize((o) => ({ ...o, [m.id]: sz }))}
                      className={`min-h-8 min-w-8 rounded border text-[11px] transition-colors ${size[m.id] === sz ? "border-transparent bg-ink text-bg" : "border-line text-ink-mute hover:text-ink"}`}
                    >
                      {sz}
                    </button>
                  ))}
                </span>
              )}
              <button
                type="button"
                onClick={() => setCart((c) => ({ ...c, [m.id]: (c[m.id] ?? 0) + 1 }))}
                disabled={left <= 0}
                className="mt-3 min-h-10 rounded text-[13px] font-medium text-bg transition hover:brightness-110 disabled:opacity-40"
                style={{ background: ACCENT }}
              >
                Do koszyka{cart[m.id] ? ` (${cart[m.id]})` : ""}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid gap-3 sm:grid-cols-[auto_1fr]">
          <div className="rounded-lg border border-line px-4 py-3">
            <p className="text-[12px] text-ink-mute">Drop kończy się za</p>
            <p className={`${anton.className} mt-1 text-3xl uppercase leading-none tabular-nums text-white`} aria-live="off">
              {dropLeft === null ? "…" : `${dropLeft >= 1440 ? `${Math.floor(dropLeft / 1440)} d ` : ""}${Math.floor((dropLeft % 1440) / 60)} h ${dropLeft % 60} min`}
            </p>
          </div>
          <div className="flex flex-col justify-center rounded-lg border border-line px-4 py-3">
            <p className="text-[12px] text-ink-mute">Kupili już w tym dropie</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {BUYERS.map((b) => (
                <li key={b.n} className="flex items-center gap-1.5 rounded-full bg-white/[0.05] py-1 pl-1 pr-2.5 text-[12px] text-ink">
                  <span aria-hidden className="grid size-5 place-items-center rounded-full text-[10px] font-bold uppercase text-bg" style={{ background: b.c }}>{b.n[0]}</span>
                  {b.n}
                </li>
              ))}
              <li className="py-1 text-[12px] text-ink-mute">i {DROP_SOLD - BUYERS.length} innych</li>
            </ul>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-ink-faint">Ceny przykładowe.</p>
      </div>
      <div className="flex flex-col rounded-lg border border-line p-5">
        <p className="mb-3 text-[13px] text-ink-mute">Koszyk</p>
        <p className="text-2xl text-ink" aria-live="polite">{total} zł</p>
        <p className="mt-1 text-[12px] text-ink-faint">{inCart ? `${inCart} szt.` : "pusty"}</p>
        <dl className="mt-4 space-y-1.5 text-[12px] text-ink-mute">
          <div className="flex justify-between"><dt>Realizacja</dt><dd className="text-ink">druk na żądanie</dd></div>
          <div className="flex justify-between"><dt>Wysyłka</dt><dd className="text-ink">z drukarni do widza</dd></div>
        </dl>
        <DemoAction
          note="U Ciebie: sklep na usłudze druku na żądanie, bez własnego magazynu. Płatności i dostawę sprawdzam przed wdrożeniem."
          className="mt-5 w-full min-h-11 rounded px-3 text-center font-medium text-bg transition hover:brightness-110"
          style={{ background: ACCENT }}
        >
          Zamawiam
        </DemoAction>
      </div>
    </div>
  );

  const picked = FORMATS.filter((f) => formats.has(f.id));
  const sponsor = (
    <div>
      <p className={`${anton.className} text-3xl uppercase leading-none text-white sm:text-4xl`}>Media kit</p>
      <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
        {[
          ["1 240", "średnio na żywo"],
          ["310 tys.", "wyświetleń klipów w miesiącu"],
          ["72%", "widzów ma 18–34 lata"],
        ].map(([v, l]) => (
          <div key={l} className="rounded-lg border border-line p-3 sm:p-4">
            <dd className={`${anton.className} text-xl leading-none sm:text-4xl`} style={{ color: ACCENT }}>{v}</dd>
            <dt className="mt-1.5 text-[11px] leading-snug text-ink-mute sm:text-[12px]">{l}</dt>
          </div>
        ))}
      </dl>
      <div className="mt-6 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-3 text-[13px] text-ink-mute">Wybierz formaty współpracy</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {FORMATS.map((f) => {
              const on = formats.has(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setFormats((o) => {
                      const n = new Set(o);
                      if (n.has(f.id)) n.delete(f.id);
                      else n.add(f.id);
                      return n;
                    })
                  }
                  className="rounded-lg border p-3 text-left transition-colors"
                  style={{ borderColor: on ? ACCENT : "rgba(255,255,255,0.1)", background: on ? "oklch(86% 0.19 135 / 0.1)" : "transparent" }}
                >
                  <span className="flex items-center justify-between gap-2 text-[14px] font-semibold text-white">
                    {f.name}
                    <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full text-[12px] text-black" style={{ background: on ? ACCENT : "rgba(255,255,255,0.12)" }}>
                      {on ? "✓" : ""}
                    </span>
                  </span>
                  <span className="mt-1 block text-[12px] leading-snug text-ink-mute">{f.desc}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col rounded-lg border border-line p-5">
          <p className="text-[13px] text-ink-mute">Zapytanie od marki</p>
          <p className="mt-2 text-[15px] font-semibold text-white" aria-live="polite">
            {picked.length ? picked.map((f) => f.name).join(", ") : "Nic nie wybrano"}
          </p>
          <div className="mt-auto pt-5">
            <DemoAction
              note="U Ciebie: zapytanie z wybranymi formatami trafia na Twój e-mail."
              className="min-h-11 w-full rounded-full px-3 text-center text-[14px] font-semibold text-black transition hover:brightness-110"
              style={{ background: ACCENT }}
            >
              Wyślij zapytanie
            </DemoAction>
          </div>
          <p className="text-[11px] text-ink-faint">Liczby o widowni pokazujesz tylko te, które zatwierdzisz.</p>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ background: INK }}>
      <div className="relative overflow-hidden px-5 pb-4 pt-6 md:px-8" style={{ background: ACCENT }}>
        <span aria-hidden className={`${anton.className} pointer-events-none absolute -right-4 -top-6 select-none text-[9rem] leading-none text-black/[0.07] md:text-[13rem]`}>GG</span>
        <div className="relative flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
          <p className={`${anton.className} text-[clamp(2.4rem,1.2rem+4.4vw,5rem)] uppercase leading-[0.85] text-black`}>
            Wieczny<br />Respawn
          </p>
        <div role="tablist" aria-label="Podstrony strony kanału Wieczny Respawn" className="grid w-full grid-cols-3 gap-1 sm:flex sm:w-auto">
          {TABS.map((t, i) => (
            <button
              key={t}
              {...tab(t, i)}
              className={`min-h-11 sm:min-h-9 rounded-full px-3 sm:px-3.5 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
                active === t ? "bg-black text-white" : "text-black/70 hover:bg-black/10 hover:text-black"
              }`}
            >
              {LABELS[t]}
            </button>
          ))}
        </div>
        </div>
      </div>
      <style>{`@keyframes rspclip{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
      <Panels
        active={active}
        prefix="nk"
        className="px-5 md:px-8 py-7 md:py-9"
        panels={[
          { id: "start", node: start },
          { id: "plan", node: plan },
          { id: "klipy", node: klipy },
          { id: "sklep", node: sklep },
          { id: "sponsor", node: sponsor },
        ]}
      />
    </div>
  );
}

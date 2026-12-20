import Image from "next/image";
import Link from "next/link";
import { siDiscord, siKick, siTwitch, siYoutube } from "simple-icons";
import { StreamerConcept } from "@/components/industry/StreamerConcept";
import { projects } from "@/lib/projects";

const PLATFORMS = [siTwitch, siYoutube, siKick, siDiscord];

const NOTES = [
  { pos: "left-[-13.5rem] top-[14%]", tag: "Status kanału", text: "na żywo albo komunikat, gdy jesteś offline", delay: "0s" },
  { pos: "right-[-13.5rem] top-[30%]", tag: "Panel", text: "harmonogram zmieniasz sam, bez nowych grafik", delay: "1.2s" },
  { pos: "left-[-13.5rem] bottom-[22%]", tag: "Klipy", text: "odtwarzacz ładuje się dopiero po kliknięciu", delay: "0.6s" },
  { pos: "right-[-13.5rem] bottom-[6%]", tag: "Sponsorzy", text: "formaty współpracy i formularz dla marek", delay: "1.8s" },
];

/** Pokaz koncepcji strony streamera zaraz pod naglowkiem landingu. */
export function StreamerShowcase() {
  return (
    <section id="podglad" className="scroll-mt-24 relative overflow-hidden px-6 py-24 md:px-10 md:py-32 border-t border-line">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14 md:mb-20">
        <aside className="md:col-span-3">
          <p className="eyebrow mb-2">00 — Projekt pokazowy</p>
          <p className="text-ink-faint text-sm font-mono">Makieta jest interaktywna, kliknij zakładki.</p>
        </aside>
        <div className="md:col-span-9">
          <h2 className="display text-h1 text-ink">
            Cały kanał pod <em>jednym adresem</em>
          </h2>
          <p className="mt-6 max-w-2xl text-ink-mute text-lg leading-relaxed">
            Tak może wyglądać Twoja strona: status transmisji, odliczanie do kolejnego streamu, harmonogram, klipy i strefa dla sponsorów. Kanał NOKTURN jest fikcyjny, a dane przykładowe. W Twojej stronie te same moduły podłączam do Twoich platform i do panelu.
          </p>
        </div>
      </div>

      <div className="relative mx-auto max-w-[68rem] 2xl:max-w-[58rem] [perspective:1800px]">
        {/* Poswiata za ramka */}
        <div aria-hidden className="pointer-events-none absolute -inset-x-[10%] -inset-y-[18%] -z-0 opacity-80"
          style={{
            background:
              "radial-gradient(40% 45% at 22% 35%, oklch(45% 0.2 300 / 0.55), transparent 70%), radial-gradient(35% 40% at 82% 70%, oklch(70% 0.2 135 / 0.28), transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="relative transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:[transform:rotateX(5deg)] motion-reduce:transform-none">
          <StreamerConcept />
        </div>

        {NOTES.map((n) => (
          <div
            key={n.tag}
            aria-hidden
            className={`absolute ${n.pos} hidden 2xl:block w-48 rounded-xl border border-border-strong bg-bg-elev/90 p-4 backdrop-blur-md shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] motion-safe:animate-[lkfloat_6s_ease-in-out_infinite]`}
            style={{ animationDelay: n.delay }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-peach mb-1.5">{n.tag}</p>
            <p className="text-[13px] leading-snug text-ink">{n.text}</p>
          </div>
        ))}
      </div>

      {/* Lista modulow na mniejszych ekranach (zamiast latajacych opisow) */}
      <ul className="2xl:sr-only mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {NOTES.map((n) => (
          <li key={n.tag} className="rounded-xl border border-line p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-peach mb-1">{n.tag}</p>
            <p className="text-[14px] text-ink-mute">{n.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex flex-col sm:flex-row gap-3 sm:gap-6 sm:items-center">
        <Link
          href="/kontakt"
          className="inline-flex min-h-12 items-center justify-center gap-3 bg-peach px-8 font-mono text-xs uppercase tracking-[0.22em] text-bg hover:bg-peach-deep transition-colors"
        >
          Chcę taką stronę dla kanału <span aria-hidden>→</span>
        </Link>
        <a href="#dowod" className="inline-flex min-h-12 items-center font-mono text-[12px] uppercase tracking-[0.2em] text-ink-mute hover:text-peach transition-colors">
          Zobacz, co już zbudowałem <span aria-hidden className="ml-2">↓</span>
        </a>
      </div>

      <div className="mt-14 md:mt-20 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 border-t border-line pt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint md:w-56 shrink-0">
          Platformy, z którymi łączę stronę
        </p>
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-5">
          {PLATFORMS.map((p) => (
            <li key={p.slug} className="group flex items-center gap-3 text-ink-mute">
              <svg viewBox="0 0 24 24" className="size-6 transition-colors duration-500" aria-hidden>
                <path d={p.path} className="fill-current group-hover:fill-[var(--brand)]" style={{ ["--brand" as string]: `#${p.hex}` }} />
              </svg>
              <span className="text-[15px] group-hover:text-ink transition-colors">{p.title}</span>
            </li>
          ))}
        </ul>
      </div>

      <style>{`@keyframes lkfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}`}</style>
    </section>
  );
}

const MODULES = [
  { module: "Panel do harmonogramu", slug: "galabau-darius", how: "panel admina z logowaniem", you: "sam zmieniasz plan streamów i linki" },
  { module: "Dane z zewnętrznego API", slug: "kantorymapa", how: "codzienna automatyczna aktualizacja danych", you: "status kanału i klipy pobierane same" },
  { module: "Elementy na żywo", slug: "chat-with-friends", how: "czat w czasie rzeczywistym na WebSocket", you: "licznik widzów, alerty, odliczanie" },
  { module: "Merch", slug: "shirt-personalizer", how: "wybór koloru i rozmiaru z podglądem na żywo", you: "koszulki i bluzy kanału z podglądem" },
];

/** Karty: modul strony streamera i projekt, w ktorym juz go zbudowalem. */
export function StreamerModuleProof() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-line border border-line">
      {MODULES.map((m) => {
        const p = projects.find((x) => x.slug === m.slug);
        if (!p) return null;
        return (
          <Link key={m.slug} href={`/projekty/${p.slug}`} className="group block bg-bg p-5 md:p-6 hover:bg-bg-elev transition-colors duration-500" data-cursor="CASE">
            <div className="relative aspect-[16/9] overflow-hidden bg-bg-elev mb-5">
              <Image
                src={p.image}
                alt={`${p.client}: ${p.title}`}
                fill
                sizes="(max-width: 640px) 100vw, 40vw"
                className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-peach mb-2">{m.module}</p>
            <p className="font-display italic text-ink text-xl leading-tight group-hover:text-peach transition-colors">
              {p.client === "Lab" ? p.title : p.client}
            </p>
            <p className="mt-1.5 text-[14px] text-ink-mute">
              {m.how}
              {p.client === "Lab" ? " · projekt własny" : ""}
            </p>
            <p className="mt-3 border-t border-line pt-3 text-[14px] text-ink">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint mr-2">U Ciebie</span>
              {m.you}
            </p>
          </Link>
        );
      })}
    </div>
  );
}

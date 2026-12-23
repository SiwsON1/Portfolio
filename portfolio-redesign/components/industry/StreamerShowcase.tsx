import Image from "next/image";
import Link from "next/link";
import { siDiscord, siKick, siTwitch, siYoutube } from "simple-icons";
import { ConceptSwitcher } from "@/components/industry/streamer/ConceptSwitcher";
import { projects } from "@/lib/projects";

const PLATFORMS = [siTwitch, siYoutube, siKick, siDiscord];

/** Pokaz koncepcji strony streamera zaraz pod naglowkiem landingu. */
export function StreamerShowcase() {
  return (
    <section id="podglad" className="scroll-mt-24 relative overflow-hidden px-6 py-24 md:px-10 md:py-32 border-t border-line">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-14 md:mb-20">
        <aside className="md:col-span-3">
          <p className="eyebrow mb-2">00 — Cztery koncepcje</p>
          <p className="text-ink-faint text-sm font-mono">Fikcyjne kanały, makiety do klikania.</p>
        </aside>
        <div className="md:col-span-9">
          <h2 className="display text-h1 text-ink">
            Cały kanał pod <em>jednym adresem</em>
          </h2>
          <p className="mt-6 max-w-2xl text-ink-mute text-lg leading-relaxed">
            Cztery strony dla czterech rodzajów kanałów: gry, sety DJ z winyli, podróże IRL i nauka szachów. Każda ma inny wygląd i inny moduł, który działa po kliknięciu. Kanały wymyśliłem, a dane są przykładowe. W Twojej stronie te same moduły podłączam do Twoich platform i do panelu.
          </p>
        </div>
      </div>

      <ConceptSwitcher />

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

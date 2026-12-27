"use client";

import Image from "next/image";
import Link from "next/link";
import { Panels, useTabs } from "./tabs";

/**
 * Sklep z merchem: pięć wariantów sprzedaży dla streamera. Teksty to wyjątki z danych
 * strony (poradnik, wycena, FAQ), dowody to projekty z lib/projects.ts.
 */

const IDS = ["sklep", "druk", "wsparcie", "wlasny", "zamowienie"] as const;
type Id = (typeof IDS)[number];

const LABELS: Record<Id, string> = {
  sklep: "Masz już sklep",
  druk: "Druk na żądanie",
  wsparcie: "Napiwki i wsparcie",
  wlasny: "Własny sklep z magazynem",
  zamowienie: "Rozwiązanie na zamówienie",
};

const Shirt = ({ cls }: { cls: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden className={`fill-current ${cls}`}>
    <path d="M11 5l-6 4 2.5 4.5L10 12v15h12V12l2.5 1.5L27 9l-6-4c-1 2-3 3-5 3s-4-1-5-3z" />
  </svg>
);

/** Prosty przebieg: kroki od lewej do prawej, na telefonie jeden pod drugim. */
function Flow({ steps }: { steps: { k: string; t: string; peach?: boolean }[] }) {
  return (
    <ol className="grid gap-1.5 sm:gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-stretch">
      {steps.map((s, i) => (
        <li key={s.k} className="contents">
          {i > 0 && (
            <span aria-hidden className="self-center justify-self-center text-ink-faint sm:px-1">
              <span className="sm:hidden">↓</span>
              <span className="hidden sm:inline">→</span>
            </span>
          )}
          <span
            className={`flex flex-col justify-between gap-3 rounded-lg border px-3.5 py-3 sm:py-3.5 ${
              s.peach ? "border-peach/50 bg-peach/[0.07]" : "border-white/[0.09] bg-white/[0.03]"
            }`}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">{s.k}</span>
            <span className={`text-sm leading-snug ${s.peach ? "text-peach" : "text-ink"}`}>{s.t}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function Proof({
  href,
  img,
  alt,
  pos = "center",
  title,
  body,
  meta,
}: {
  href: string;
  img: string;
  alt: string;
  pos?: string;
  title: string;
  body: string;
  meta: string;
}) {
  return (
    <Link href={href} className="group block min-w-0">
      <span className="relative block aspect-[16/10] overflow-hidden rounded-lg border border-white/[0.09] bg-white/[0.03]">
        <Image
          src={img}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ objectPosition: pos }}
        />
      </span>
      <span className="mt-3 block text-ink underline decoration-white/20 underline-offset-4 transition-colors group-hover:decoration-peach">
        {title}
      </span>
      <span className="mt-1 block text-sm leading-relaxed text-ink-mute">{body}</span>
      <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">{meta}</span>
    </Link>
  );
}

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="max-w-[60ch] leading-relaxed text-ink-mute">{children}</p>
);

const inlineLink = "text-ink underline decoration-peach/60 underline-offset-4 hover:decoration-peach";

export function StreamerMerch() {
  const { active, tab } = useTabs(IDS, "merch", true);

  const panels: { id: Id; node: React.ReactNode }[] = [
    {
      id: "sklep",
      node: (
        <div className="space-y-8">
          <P>
            Możesz już korzystać z zewnętrznej platformy sprzedażowej. W takiej sytuacji strona streamera może
            prezentować wybrane produkty i kierować widza do gotowego sklepu.
          </P>
          <div aria-hidden className="max-w-xl rounded-xl border border-white/10 bg-[oklch(12%_0.02_280)] p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] text-ink-faint">twojkanal.tv/merch</span>
              <span className="rounded-full border border-peach/50 px-2.5 py-1 font-mono text-[10px] text-peach">
                do sklepu ↗
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["text-[oklch(55%_0.12_300)]", "text-white/40", "text-[oklch(60%_0.14_145)]"].map((c) => (
                <span key={c} className="space-y-2 rounded-md bg-white/[0.04] p-2">
                  <span className="grid aspect-square place-items-center rounded bg-white/[0.04]">
                    <Shirt cls={`size-12 sm:size-16 ${c}`} />
                  </span>
                  <span className="block h-1.5 w-3/4 rounded-full bg-white/15" />
                  <span className="block h-1.5 w-1/3 rounded-full bg-peach/50" />
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "druk",
      node: (
        <div className="space-y-8">
          <P>
            Produkty są wtedy realizowane przez zewnętrznego dostawcę zgodnie z zasadami wybranej usługi, na przykład
            Printful. Nie trzeba od razu przygotowywać własnego magazynu ani budować systemu do zarządzania zapasami.
            Trzeba jednak sprawdzić obsługę produktów, składanie zamówień, płatności, dostawy i przekazywanie
            statusów.
          </P>
          <Flow
            steps={[
              { k: "Twoja strona", t: "Widz wybiera produkt" },
              { k: "Realizacja", t: "Druk na żądanie", peach: true },
              { k: "Wysyłka", t: "Z drukarni do widza" },
            ]}
          />
          <p className="text-sm text-ink-faint">
            Tak wygląda zakładka Sklep w koncepcji{" "}
            <a href="#podglad" className={inlineLink}>
              Wieczny Respawn
            </a>
            .
          </p>
        </div>
      ),
    },
    {
      id: "wsparcie",
      node: (
        <div className="space-y-8">
          <P>
            Jeśli korzystasz już z odpowiedniego operatora, mogę przygotować czytelny przycisk prowadzący do tej
            usługi. Nie ma sensu odtwarzać całego mechanizmu płatności na własnej stronie tylko po to, żeby widz mógł
            przejść do znanego mu rozwiązania.
          </P>
          <Flow
            steps={[
              { k: "Twoja strona", t: "Przycisk wsparcia", peach: true },
              { k: "Przejście", t: "Serwis operatora" },
              { k: "Wpłata", t: "U operatora, którego widz zna" },
            ]}
          />
        </div>
      ),
    },
    {
      id: "wlasny",
      node: (
        <div className="space-y-8">
          <P>
            Pełny sklep z własnym magazynem, wysyłką i rozbudowaną obsługą zamówień to osobny zakres prac. Buduję{" "}
            <Link href="/uslugi/sklepy-internetowe-woocommerce" className={inlineLink}>
              sklepy WooCommerce
            </Link>
            , na przykład te dwa:
          </P>
          <div className="grid gap-6 sm:grid-cols-2">
            <Proof
              href="/projekty/lumikids"
              img="/projects-fresh/lumikids-card.webp"
              alt="Sklep LumiKids z odzieżą dziecięcą"
              title="LumiKids"
              body="Sklep WooCommerce z odzieżą. Wyprzedane rozmiary pozostają widoczne, ale są wyszarzone i nie można ich wybrać."
              meta="WooCommerce · sklep klienta"
            />
            <Proof
              href="/projekty/kosmoteka"
              img="/projects-fresh/kosmoteka-card.webp"
              alt="Sklep Kosmoteka z teleskopami"
              title="Kosmoteka"
              body="Karty produktów z markami i parametrami, zdjęcia z przezroczystym tłem, katalog hurtowni przez BaseLinker."
              meta="WooCommerce · sklep klienta"
            />
          </div>
        </div>
      ),
    },
    {
      id: "zamowienie",
      node: (
        <div className="space-y-8">
          <P>
            Gdy zakres odpowiada bardziej{" "}
            <Link href="/uslugi/aplikacje-nextjs" className={inlineLink}>
              aplikacji Next.js
            </Link>{" "}
            z niestandardowymi integracjami, wyceniam go osobno, a typowy termin wynosi 6-12 tygodni. Własne
            mechanizmy sklepu pisałem w tych projektach:
          </P>
          <div className="grid gap-6 sm:grid-cols-2">
            <Proof
              href="/projekty/shirt-personalizer"
              img="/projects/Portfolio11.png"
              alt="Personalizator T-shirta z wyborem rozmiaru i koloru"
              pos="50% 30%"
              title="Personalizator T-shirta"
              body="Dobór koloru i rozmiaru z podglądem obrazka i ceny na żywo."
              meta="React · projekt własny"
            />
            <Proof
              href="/projekty/great-shirt-app"
              img="/projects/Portfolio1.png"
              alt="Sklep z koszulkami z koszykiem i zamówieniami"
              pos="50% 100%"
              title="Sklep Full-Stack"
              body="Aplikacja e-commerce z koszykiem, zamówieniami i bazą MySQL."
              meta="NestJS, React, MySQL · projekt własny"
            />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-24 border-t border-line pt-16 md:mt-32 md:pt-20">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-14">
        <div className="md:col-span-4">
          <h3
            className="display text-ink"
            style={{ fontSize: "clamp(1.7rem, 1.1rem + 1.6vw, 2.6rem)", letterSpacing: "-0.02em", lineHeight: 1.05 }}
          >
            Sklep z merchem
          </h3>
          <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-ink-mute">
            Przed wyceną zapytam, czy masz już sklep, czy chcesz dopiero rozpocząć sprzedaż i jakie usługi planujesz
            wykorzystać. Dzięki temu dobiorę integrację zamiast proponować niepotrzebną infrastrukturę.
          </p>
          <div role="tablist" aria-orientation="vertical" aria-label="Sposoby sprzedaży merchu" className="mt-8 flex flex-col border-t border-line">
            {IDS.map((id, i) => (
              <button
                key={id}
                {...tab(id, i)}
                className={`flex items-center gap-3 border-b border-line py-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peach ${
                  active === id ? "text-ink" : "text-ink-mute hover:text-ink"
                }`}
              >
                <span
                  aria-hidden
                  className={`size-1.5 shrink-0 rounded-full transition-colors duration-200 ${active === id ? "bg-peach" : "bg-white/15"}`}
                />
                {LABELS[id]}
              </button>
            ))}
          </div>
        </div>
        <Panels active={active} prefix="merch" panels={panels} className="md:col-span-8 md:pt-1" />
      </div>
    </div>
  );
}

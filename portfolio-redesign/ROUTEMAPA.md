# ROUTEMAPA marcinsiwonia.pl

Czytaj na starcie każdej sesji przy tym projekcie.
Utworzona 2026-08-24. Dane rynkowe i źródła: `C:\Users\mahin\Desktop\research-zarobki\`.

Serwis ma dziś 13 usług w `lib/services.ts` plus landingi branżowe w `/branze/[branza]`.
Poniżej dwa nowe kierunki zarobkowe, w kolejności wynikającej z siły dowodu rynkowego.

---

## KIERUNEK 1: Dostępność cyfrowa WCAG (priorytet)

Dlaczego pierwszy: to jedyna usługa, którą klient **musi** kupić.
Obowiązek od 28.06.2025, podstawa: ustawa z 26 kwietnia 2024, Dz.U. 2024 poz. 731,
wdrażająca dyrektywę 2019/882. Zwolnieni są **mikroprzedsiębiorcy świadczący usługi**,
czyli firmy zatrudniające mniej niż 10 osób **oraz** mające obrót lub sumę bilansową
do 2 mln euro. Oba warunki muszą być spełnione naraz, a zwolnienie obejmuje usługi,
nie produkty. Wymagany standard to **WCAG 2.1 na poziomie AA** przez normę
zharmonizowaną EN 301 549 V3.2.1. Kara: do 10-krotności przeciętnego wynagrodzenia,
w 2026 około 89 000 zł, nie więcej niż 10% obrotu, poprzedzona wezwaniem do działań
naprawczych.

> **Korekta z 25.08.2026.** Wcześniejsza wersja tej sekcji zawierała trzy błędy, które
> trafiłyby na stronę sprzedażową:
> 1. Kary 10 000 zł i 5 000 zł należą do **ustawy z 2019 o podmiotach publicznych**,
>    nie do EAA. Dla firm prywatnych obowiązuje kara opisana wyżej.
> 2. Próg był podany odwrotnie: obowiązek dotyczy firm **powyżej** progu mikroprzedsiębiorcy,
>    a nie „powyżej 10 osób lub 2 mln euro" jako warunku zwolnienia.
> 3. „Deklaracja dostępności" to obowiązek podmiotów publicznych. Firma prywatna podaje
>    **informację o dostępności usługi w regulaminie**.
>
> Liczba „średnia cena audytu 9750 zł" pochodziła z content farmy. Realne ceny rynkowe
> to **499 zł do 10 000 zł**, wojna cenowa jest faktem.

**Uwaga o konkurencji (ustalone 2026-08-24).** Rynek NIE jest pusty. Dedykowane domeny:
audytwcag.pl, wcag-audyt.pl, audyt-dostepnosci.pl, audytdostepnosciwcag.pl,
dostepnastrona.pl, wcaghelper.pl, plus agencje (Logonet, Empressia, Evostudio)
i narzędzie DockWCAG z API i monitoringiem. **Wojna cenowa już trwa: audyt WCAG 2.2 AA
od 999 zł** przy średniej rynkowej 9750 zł. Dziesięciokrotny rozstrzał znaczy,
że dół rynku się commodityzuje.

Wniosek: **nie wchodzimy jako kolejny audytor**, bo w tej roli przegramy z ceną 999 zł.
Wchodzimy jako **audyt plus wdrożenie poprawek sprzedawane jako jeden wynik**,
z pozyskiwaniem przez skan wychodzący zamiast czekania na leada. Audytor za 999 zł
nie naprawi strony, a klient i tak musi znaleźć dewelopera. Jesteśmy obiema stronami
tej transakcji i to jest cała przewaga.

### 1.1. Money page `/uslugi/audyt-dostepnosci-wcag/`

- Audyt 4000-6000 zł, audyt plus wdrożenie 6000-10 000 zł, deklaracja osobno
- **Przewaga do wyeksponowania: audytuję i naprawiam.** Firmy audytorskie
  oddają raport i znikają, klient zostaje z listą 60 błędów i szuka dewelopera
- Schema Service plus FAQPage, sprawdzić kanibalizację z `sklepy-internetowe-woocommerce`

### 1.2. Narzędzie `/sprawdz-dostepnosc/` jako lead magnet

Strona z jednym polem na URL. Endpoint `app/api/scan-wcag/route.ts`
pobiera HTML i sprawdza deterministycznie, **bez przeglądarki i bez LLM**:
fetch, cheerio, własne checki, wynik z severity i konkretnym fixem per check.

Checki wykonalne ze statycznego HTML, czyli mieszczące się w limicie 10 s na Vercelu:
- brak `lang` na `<html>` (oblewa to 22,5 proc. polskich dokumentów)
- brak albo pusty `<title>`
- obrazki bez `alt`, obrazki z altem będącym nazwą pliku
- pola formularza bez `<label for>` albo `aria-label`
- linki i przyciski bez dostępnej nazwy (puste, „tutaj", „czytaj więcej")
- porządek nagłówków: brak H1, przeskoki poziomów
- zduplikowane atrybuty `id`
- `<iframe>` bez `title`
- tabele bez `<th>` i bez powiązań nagłówków
- `user-scalable=no` albo `maximum-scale=1` w viewport (blokada zoomu)
- autoodtwarzane audio i wideo
- puste albo błędne role ARIA

**Czego skan NIE sprawdzi i trzeba to napisać wprost:** kontrastu (wymaga
policzenia stylów), obsługi klawiaturą, pułapek fokusa, kolejności czytania,
sensowności opisów alternatywnych.

**To ograniczenie jest argumentem sprzedażowym, nie wadą.** Narzędzia automatyczne
wykrywają wyłącznie problemy podstawowe i dokładnie dlatego audyt kosztuje na rynku
prawie 10 tys. zł, mimo że skanery są darmowe. Płaci się za ocenę człowieka
i za podpis pod deklaracją. Komunikat na wyniku:

> Automatycznie wykryłem 23 błędy. To ta część kryteriów WCAG, którą da się
> sprawdzić maszynowo. Większości maszyna nie sprawdzi, bo wymagają testu
> klawiaturą i oceny człowieka. Pełny audyt obejmuje jedno i drugie.

**Nigdy nie pisz, że zielony wynik oznacza zgodność z ustawą.** To ryzyko prawne.

**Bramka na e-mail:** na ekranie wyniku pokazujesz wynik punktowy, liczby błędów
po severity i **trzy konkretne przykłady z linią kodu**. Reszta listy plus PDF
idzie na maila. Podpiąć pod istniejący `app/api/contact/route.ts`, Resend już
skonfigurowany i domena zweryfikowana. Jedno dodatkowe pole: adres sklepu.

**Drugie zastosowanie, ważniejsze od formularza:** ten sam silnik puszczasz
na liście cudzych sklepów, zamiast czekać, aż ktoś sam wejdzie. Skanujesz 100
sklepów z branży, dostajesz posortowaną listę tych z największą liczbą błędów
krytycznych i wiesz, do kogo napisać i co pokazać w pierwszym zdaniu maila.
Nie czekasz na leada, przychodzisz z dowodem.

### 1.3. Płatny audyt, czyli co klient dostaje za 4000-6000 zł

Uruchamiane lokalnie, nie na Vercelu: axe-core plus Playwright
(jest `playwright-skill`), przejście klawiaturą, test czytnikiem ekranu,
ocena kontrastów, ocena sensowności altów, raport z priorytetami
i kosztorysem naprawy, na końcu deklaracja dostępności.

### 1.4. Wpisy blogowe zasilające

- „Czy mój sklep musi spełniać WCAG" (kalkulator obowiązku: liczba osób i obrót)
- „Ile kosztuje dostosowanie sklepu do WCAG" (fraza cenowa, wysoka intencja)
- „Deklaracja dostępności dla sklepu internetowego, wzór i obowiązki"
- „Najczęstsze błędy dostępności w WooCommerce"

---

## KIERUNEK 2: E-commerce operacyjny, BaseLinker i Allegro

Pełny plan: `research-zarobki/plan/oferta-marcinsiwonia.md`.
Strona `/uslugi/integracja-baselinker-allegro/`, dwa pakiety.

**Ratunkowy 300-500 zł**, naprawa awarii w 24 h. Nie produkt zarobkowy,
tylko kanał pozyskania. Frazy: „BaseLinker nie pobiera zamówień", duplikaty
zamówień ze zdublowanych webhooków, wygasłe tokeny Allegro, rozjechane stany.

**Wdrożenie 2500-4000 zł plus opieka 500-900 zł/mc.** Konfiguracja, integracje,
porządek w katalogu (EAN, SKU, nazwy) przed włączeniem automatyzacji,
opisy i tytuły ofert, optymalizacja pod Trafność.

Dorzucić **porządkowanie danych GPSR** (1500-3000 zł jednorazowo). Brak danych
GPSR blokuje wystawianie ofert na Allegro, a sprzedawcy z setkami marek
duplikują je ręcznie między kontami.

**To jest ten sam klient co kierunek 1.** Sklep zatrudniający 15 osób ma
jednocześnie obowiązek WCAG i rozjechane integracje. Jeden lead, dwie usługi,
dlatego oba kierunki idą razem.

---

## Kolejność działań

**Najbliższy tydzień**
1. Potwierdzenie widełek cenowych obu kierunków
2. Decyzja o VAT i wystawienie faktury TrustLunie (wisi od 11.08)

**Tydzień 2-3**
3. Silnik skanu WCAG: endpoint plus strona `/sprawdz-dostepnosc/`
4. Money page `/uslugi/audyt-dostepnosci-wcag/`

**Tydzień 4**
5. Money page `/uslugi/integracja-baselinker-allegro/`
6. Dwa wpisy blogowe: „ile kosztuje dostosowanie do WCAG" i fraza ratunkowa BaseLinkera
7. Skan puszczony na liście 100 sklepów, pierwsze maile z dowodem

## Status

- 2026-12-20: **`/tworzenie-stron-dla-streamerow` bez „jeszcze żadnej”** (decyzja usera: streamerzy wchodzą, strona ma ich przyciągać). Interaktywny podgląd koncepcji na fikcyjnym kanale NOKTURN (`components/industry/StreamerConcept.tsx`: status na żywo z offline, odliczanie do streamu w czasie polskim, harmonogram, klipy po kliknięciu, strefa sponsorów) w sekcji 04 przez `inProgress.concept`. W pasku faktów link do podglądu. Tekst (Mistrz Kategorii, brief `plans/streamerzy-2026-12-20/brief.txt`): uczciwe zdanie, że to koncepcja, plus mosty do Galabau, Kantorymapy, czatu WebSocket, personalizatora koszulki, LumiKids. Potem (ta sama data) projekt pokazowy przeniesiony pod nagłówek strony (`StreamerShowcase`: przechylona ramka, poświata, karteczki modułów, logotypy Twitch/YouTube/Kick/Discord), a sekcja 04 to karty „moduł → projekt” ze zrzutami (Galabau, Kantorymapa, czat, personalizator). Potem audyt Fable (`plans/streamerzy-2026-12-20/audyt-fable.md`) i wdrożone pkt 1-10: zdjęcia Unsplash w odtwarzaczu i klipach (`public/branze/streamerzy/`), uczciwsze opisy („dane przykładowe”), przycisk „Chcę taką stronę dla kanału”, ARIA zakładek ze strzałkami, zakładki 2×2 na telefonie, karty „U Ciebie: …” przed tekstem. Odłożone: pole `trust` dla pasku zaufania (pkt 11), nagłówek „Ile kosztuje” bez liczb (pkt 12, tekst przez ChatGPT). Następny krok: pełna strona demo streamera (osobny projekt). Influencerzy wciąż na starym „jeszcze żadnej”.
- 2026-11-15: **CENY na `/uslugi/opieka-wordpress` (decyzja usera, wyjątek od zasady z 01.09):** 249 zł strona firmowa, 449 zł sklep,
  od 749 zł sklep z integracjami, godzina ponad pakiet 150 zł; ceny końcowe (zwolnienie z VAT). Czasy reakcji: 1 dzień roboczy /
  ten sam dzień roboczy / 4 h w dni robocze 9-17. Sekcja `pricing` w typie `Service` (karty + schema Offer), inne usługi dalej bez cen.
  Niszowe frazy (autocomplete `plans/nisze-2026-11-15/`, `plans/migracje-2026-11-15/`, GSC): kolejka stron: migracja z Shopera do Woo,
  migracja z PrestaShop do Woo (zatwierdzone), „BaseLinker nie pobiera zamówień” (najwięcej podpowiedzi), integracja WooCommerce z Allegro
  (GSC 32 wyśw., poz. 34), Subiekt GT/nexo tylko jeśli user ma doświadczenie.
- 2026-11-15: **strona lokalna `/sklepy-woocommerce-wroclaw`** (szablon branży z `local`, jak strona WordPress Wrocław). Powód: GSC 3 mies.
  „tworzenie sklepów woocommerce wrocław” 34, „sklepy wordpress wrocław” 30, „sklepy woocommerce wrocław” 8, pozycje 10-24 na ogólnej usłudze;
  w SERP same lokalne landingi agencji + reklamy. Top 3 (artso, universaltech, ameti): 500-700 słów, bez liczb, bez BaseLinkera/Allegro,
  bez porównania z Shoperem, dwa z trzech mają biuro poza Wrocławiem. Tekst: Mistrz Kategorii (brief `plans/wroclaw-sklepy/brief.txt`),
  realizacje Jaworscy, Kosmoteka, LumiKids. FAQ strony WordPress Wrocław o sklepach linkuje teraz tutaj (rozdział intencji strona/sklep).
  Sprawdzić w GSC ok. 15.12. Ustalenia z GSC tego dnia: hotele (2300 słów) i opieka (rozbudowana) NIE do przepisywania, pozycje 20-30
  to brak autorytetu, nie treści; opiece brakuje tylko ceny i czasu reakcji (decyzja usera).
- 2026-11-12: **strona lokalna `/strony-wordpress-wroclaw`** (ca414c9) na szablonie branży z polem `local` (poza hubem /branze i listą branż w llms, jest w sitemap). Tekst: Mistrz Kategorii, brief `plans/wroclaw/brief.txt`. Realizacje: Złota Grota, Jaworscy, Piontek. Link z usługi tworzenie-stron-wordpress. Tytuły usług ogólnopolskich bez Wrocławia (decyzja usera). Sprawdzić w GSC za 3-4 tyg. frazy „strony wordpress wrocław”, „wordpress wrocław”.
- 2026-11-12: **poprawki skanera z 15.09 wdrożone** (14c9407, 17 testów). **E5 zrobione:** `scripts/skan-listy.mjs <lista.json> <katalog>`
  skanuje strony główne listy sklepów i daje ranking z akapitem dowodu (tylko testy ≥ 85% precyzji: html-lang, document-title,
  image-alt, link-name, meta-viewport). Pierwszy przebieg: 114 sklepów, 97 z błędami, wynik w
  `Desktop\research-zarobki\data\outreach-wcag-2026-11-12\ranking.md`. Przed mailem sprawdzić wielkość firmy (mikro zwolnione).
  Tego samego dnia: „Wrocław” dodany i COFNIĘTY z tytułów usług (user: nie ryzykować pozycji ogólnopolskich, ewentualnie osobna strona lokalna),
  headless pod „migracja WordPress na Next.js”, Części Jaworscy jako przykład Allegro na `/uslugi/integracje-woocommerce`.
  Uwaga z GSC: zapytania o meble (289 wyświetleń, pozycje 1-7, 0 kliknięć) i długie pytania w stylu czatu wyglądają na ruch narzędzi, nie ludzi.
- 2026-09-15: **pomiar trafności skanera względem axe-core** na 295 stronach 110 sklepów
  (`scripts/benchmark-wcag-scan.mjs`, raport `plans/skaner-wcag-trafnosc-2026-09-15.md`). Obrazki bez alt
  57% → 85% precyzji (nazwa z `title`/`aria-label`, pomijanie elementów ukrytych w HTML i honeypotów).
  Nowe testy: zagnieżdżone elementy w przyciskach, błędne listy (17 testów). Odrzucone po pomiarze:
  aria-hidden-focus i listitem. W mailu do sklepu jako przykłady pokazywać najpierw testy ≥ 85% precyzji.
  Wdrożone 12.11. Dalej: skan kilku stron sklepu (E4) i wsadowy skan listy pod outreach (E5),
  plan `plans/skaner-wcag-rozwoj-2026-09-15.md`.
- 2026-09-13 (cz. 3): **narzędzie `/sprawdz-dostepnosc` (punkt 1.2)**: 15 testów statycznego HTML
  (`lib/wcag-scan/`), ochrona SSRF z testami (także IPv6 osadzone i NAT64), limity: 5 skanów/10 min na IP,
  maile raportu 2/h na IP i 2/doba na odbiorcę, adres strony w mailu bez hiperłącza (ochrona przed phishingiem
  z naszej domeny). Pełny raport na e-mail + powiadomienie o leadzie. Limity są w pamięci instancji, więc
  przy większym ruchu przenieść do Upstash/Vercel KV. Test: `node scripts/test-wcag-scan.mjs`.
  Tego samego silnika można użyć do skanu listy sklepów pod outreach (1.2, „drugie zastosowanie”).
  Przy okazji: `/polityka-prywatnosci` (baner linkował do 404), GA4 nie było skonfigurowane na produkcji
  (brak `NEXT_PUBLIC_GA_ID`), poprawiona zgoda, poziome przewijanie całego serwisu na 375 px (e-mail w stopce).
- 2026-09-13 (cz. 2): **wpis `/blog/dostepnosc-woocommerce`** na własnych danych: skan axe 110 polskich
  sklepów WooCommerce, 301 stron (kontrast 96%, linki bez nazwy 85%, krytyczne 70%). Dane surowe
  z nazwami sklepów, w tym lista najsłabszych do outreachu z punktu 1.2: `Desktop\research-zarobki\data\skan-woocommerce-2026-09-13\`.
  Wpisy „czy mój sklep musi spełniać WCAG” i „ile kosztuje dostosowanie do WCAG” **odrzucone**: kanibalizują
  `/audyt-wcag` i wpis WCAG 2.1 AA, drugi dodatkowo łamie decyzję o braku cen.
  **Usługa `/uslugi/integracja-woocommerce-z-baselinker`** (kierunek 2): fraza z SERP ma intencję usługową,
  dowód to powiązania magazynów w Kosmotece. Bez cen. Pakiet ratunkowy opisany w FAQ, bez osobnej strony.
  Plan: `plans/wpis-dostepnosc-woocommerce-2026-09-13.md`.
- 2026-09-13: **wdrożone zaległe zmiany z 01.09** (produkcja do 13.09 wciąż pokazywała ceny i 404 na wpisie WCAG).
  Wydajność mobile: element LCP na każdej podstronie był literą z ekranu ładowania, teraz intro tylko
  na `/`; Fraunces przycięty 494 → 156 KB; `/projekty` 27 MB obrazów → 240 KB, CLS 0,81 → 0.
  LCP mobile usług 4,7 → 2,0 s. Schema: jedna encja `/#person`, ProfilePage, ContactPage, og:image
  na wpisach/branżach/WCAG, prawdziwe `lastmod`, bio autora pod wpisami, `llms-full.txt` bez kwot.
  Plany: `plans/wydajnosc-2026-09-13.md`, `plans/schema-geo-2026-09-13.md`.
  **Do decyzji usera:** wpis `ile-kosztuje-strona-na-next-js` mówi „projekty, które realizuję:
  15-30 tys. zł” (to cennik, nie rynek); brak strony `/polityka-prywatnosci`, do której linkuje baner cookies.
- 2026-08-24: routemapa utworzona, nic jeszcze nie zaimplementowane
- 2026-09-01: **DECYZJA: na stronach sprzedażowych nie ma żadnych cen.** Widełki podane
  wcześniej pochodziły z researchu cenników konkurencji, a nie ze stawek Marcina, i były
  zawyżone (strona kancelarii 5-9 tys. zł przy realnej stawce rzędu 3 tys.). Usunięte z:
  8 landingów branżowych, 13 stron usług, `/audyt-wcag`, huba `/branze`, `llms.txt`
  oraz ze schematów JSON-LD (`offers`, `priceSpecification`). Zostają: czasy realizacji
  i kwoty kar ustawowych w `lib/wcag.ts`, bo to fakty prawne, nie cennik. Blog nietknięty.
  Plan: `plans/usuniecie-cen-2026-09-01.md`. **Nie przywracać cen bez decyzji usera.**
  Widełki wypisane w sekcjach wyżej w tym dokumencie są nieaktualne jako treść na stronę.
- 2026-09-01: pod WCAG zostaje **jedna strona usługowa** `/audyt-wcag`. Zamiast podstron
  usługowych powstał wpis `/blog/wcag-2-1-aa` (fraza informacyjna „WCAG 2.1 AA”), który
  linkuje do money page. Plan: `plans/wpis-wcag-2-1-aa-2026-09-01.md`.
- 2026-08-25: **money page numer 1 zbudowana: `/audyt-wcag/`**, plan SEO w `plans/seo-audyt-wcag.md`.
  Adres na roocie, nie pod `/uslugi/`, bo na money page URL ma być frazą. Zweryfikowane, że
  statyczna trasa wygrywa z dynamicznym segmentem `[branza]`. Wpięta w sitemap, llms.txt,
  stopkę i mega menu. Kontrola axe: 0 naruszeń WCAG A i AA na 1440 i 375 px.
  Poprawione fakty prawne w tym dokumencie, patrz korekta wyżej.
- 2026-08-25: **uwaga o adresach landingów branżowych** — ten dokument pisał wcześniej
  o `/branze/[branza]`, a realna implementacja to root-level `/[branza]`. Hub stoi pod `/branze`.
- 2026-08-25: **token `--ink-faint` podniesiony** z `oklch(48%)` na `oklch(63%)` w `app/globals.css`.
  Poprzednia wartość dawała kontrast 3,04:1 przy wymaganych 4,5:1 i generowała 123 naruszenia
  kryterium 1.4.3 **na każdej podstronie serwisu**, bo token siedzi w `.eyebrow`, w stopce
  i w ekranie ładowania. Zmiana dotyczy całego serwisu, nie tylko nowej strony.

---

## KIERUNEK 3: Migracja sklepu z gwarancją zachowania widoczności

Dodany 2026-08-25. Trzeci pakiet, ten sam klient co kierunki 1 i 2.

`/uslugi/migracja-sklepu-internetowego/`

**Ceny:** do 1000 produktów od 3000 zł, do 10 000 od 8000 zł,
duże z historią zamówień i integracjami od 15 000 zł.

**Przewaga:** migracja pęka po stronie SEO, nie danych. Deweloper przeniesie
dane i nie zauważy nadpisanych meta, agencja SEO zrobi przekierowania
i nie ruszy wariantów w bazie. Robimy obie połowy.

**Na stronie wypisać wprost typowe awarie**, bo klient, który raz się sparzył,
rozpozna każdą: brak mapy przekierowań albo wszystko na stronę główną,
meta nadpisane szablonem nowej platformy, warianty scalone albo rozbite
(każda platforma modeluje je inaczej), zamówienia bez historii statusów
i powiązania z bramką płatności, produkty dodane w trakcie migracji przepadają,
za wczesne wyłączenie starego sklepu.

**Do zrobienia poza stroną:** odezwać się do Shopera, który ma własną stronę
„Przenieś sklep internetowy na nowe oprogramowanie" i aktywnie chce migracji
przychodzących. To jest rozmowa o przepływie leadów.

**Narzędzie do mapowania 301 budujemy na własny użytek**, jako przewagę
kosztową przy wycenie, nie jako produkt (Redirect PRO Mapper już istnieje).
- 2026-12-23: **`/tworzenie-stron-dla-streamerow`: cztery koncepcje zamiast „projektu pokazowego”** (prośba usera: nie nazywać „projekt pokazowy”, więcej koncepcji, ładniejsza diagnoza). Przełącznik `components/industry/streamer/ConceptSwitcher.tsx` z 4 fikcyjnymi kanałami: NOKTURN (gry), Igła i Rowek (DJ z winyli, setlista z głosowaniem, Fraunces 900, bo Caprasimo nie ma polskiego „ł”), Ostatni Peron (IRL, mapa trasy SVG i czas lokalny przez Intl), Gambit po godzinach (szachy, mat w 1 z klawiaturą, koszyk kursów). Nieaktywne koncepcje przez `next/dynamic` (ssr: false), doczytywane po wejściu sekcji w kadr. Wspólne zakładki z Home/End i panelami w jednej komórce siatki (`streamer/tabs.tsx`, od sm bez skoku wysokości), przyciski-atrapy z dymkiem „U Ciebie: …”, plakietka „fikcyjny kanał” zawsze widoczna. Diagnoza streamerów jako karty „Teraz / Na Twojej stronie” z ilustracjami przed i po (`streamer/StreamerPains.tsx`, tekst bez zmian, dzielony na zdania). Nazwy kanałów: patrz wpis niżej (NOKTURN i Ostatni Peron okazały się zajęte). Kierunek: Fable, referencje Awwwards (Frank Elstner, Daddy Yankee). Zrzuty i testy: `qa/streamerzy/koncepcje.cjs`, `qa/streamerzy/interakcje.cjs`, `plans/streamerzy-2026-12-23/`.
- 2026-12-23 (runda 2): **streamerzy, sprzedaż i jakość.** Przyciski w pierwszym ekranie (tylko streamerzy): „Wyceń stronę dla kanału” → /kontakt i „Zobacz cztery koncepcje” → #podglad; na telefonie bez ogólnej ilustracji hero. Nazwy sprawdzone skryptem `qa/streamerzy/nazwy-check.cjs` (Twitch, YouTube @handle, DNS .tv/.pl): NOKTURN (istnieje na Twitchu i YouTube) → Wieczny Respawn, Ostatni Peron (istnieje na YouTube) → Nocny Skład; Igła i Rowek, Gambit po godzinach wolne. Setlista: przycisk „+1” dodaje 1 (wcześniej 8). Zapytanie z formularza ma w mailu linię „Na stronie: koncepcja X” (`addLeadNote` w lib/leadContext.ts, tylko pamięć karty). Przegląd kodu (agent, Codex miał limit do 26.12): poprawione aria-controls tylko dla aktywnej zakładki, strzałki góra/dół tylko w pionowym menu, panele zakładek dorenderowane dopiero po pierwszym kliknięciu (bez CLS). Sekcje szablonu branż poniżej pierwszego ekranu mają `cv-auto` (content-visibility). Kontrast ilustracji „przed”: dostępność Lighthouse 97 → 100. Wydajność: Lighthouse mobile na żywo 63-71 (influencerzy bez zmian 78), czyli szablon branż sam nie trzyma 90+, a strona obiecuje „cel 90+”: osobne zadanie. Audyt AI slop (`plans/streamerzy-2026-12-23/audyt-slop/raport.md`): 10 z 11 błędów to szablon (kursywa w nagłówkach z editorialHeading, numeracja, etykiety mono), decyzja usera.
- 2026-12-23 (runda 3): **streamerzy, hero i merch.** W pierwszym ekranie (od 1024 px) wachlarz czterech miniatur koncepcji zamiast ogólnej ilustracji; klik wybiera koncepcję w przełączniku (zdarzenie `kc:select`) i przewija do #podglad. Wieczny Respawn ma zakładkę „Sklep”: drop limitowanej serii z licznikiem, rozmiary, koszyk z sumą, BLIK i Paczkomat, ceny przykładowe. Research (Gemini/agy, 33 linki do Reddita, nieweryfikowane cytaty): `plans/streamerzy-2026-12-23/research/agy-wynik.md`. Najczęstsze bóle: prowizje i abonamenty platform merchowych, rozproszenie linków i blokady link-in-bio, strefy czasowe w harmonogramie, VAT i cło (od 1.07.2026 opłata 3 EUR od paczki spoza UE), utrata widowni po banie (lista mailowa), media kit dla sponsorów, w Polsce brak BLIK-a i Paczkomatów w zagranicznych sklepach dla twórców. Tekst sekcji pod to: do napisania przez ChatGPT z briefu, nie ruszany. Do zrobienia: dopracować cztery koncepcje, żeby robiły wrażenie (prośba usera 23.12).
- 2026-12-23 (runda 4): **hero streamerów od nowa** (user: „hero ma urywać d… streamerom”, wachlarz miniatur odrzucony). `StreamerLiveStage`: okno strony kanału na żywo, zdjęcie sprzętu (klip-1), licznik widzów, alerty z modułów strony co ok. 6 s (zakup w sklepie, sub, zapytanie sponsora), płynący czat, harmonogram tygodnia z dzisiejszym dniem w czasie polskim. Układ 5/7 kolumn od 1024 px, poniżej okno pod przyciskami. Ruch wyłączony przy prefers-reduced-motion. Wachlarz (StreamerHeroFan) usunięty.
- 2026-12-24 (runda 5): **streamerzy, podstrony koncepcji.** Pozostałe zakładki koncepcji były szkieletem (lista i pusta połowa panelu, bo panele mają wysokość najwyższej zakładki). Igła i Rowek: ciemny nagłówek z paskami z lat 70., ramię gramofonu („Podnieś igłę”), karta lidera głosowania na stronie startowej, okładki płyt z figur SVG, setlista z paskami głosów, archiwum z wysuwaną płytą, odtwarzaczem i rozpiską seta, kalendarz wolnych terminów zamiast formularza. Gambit: siatka tygodnia, „Wyślij partię do analizy”, miniatury kursów z figurą, lekcja indywidualna z wyborem poziomu i terminu, cyfry w kroju bezszeryfowym (w Instrument Serif „1” wyglądało jak „l”), zakładki 4 w rzędzie na telefonie. Wieczny Respawn: rozpiska godzinowa jak program TV, klipy z paskiem odtwarzania zamiast notatki, media kit z wyborem formatów współpracy. Nocny Skład: dziennik jako pocztówki z sylwetkami miast, plecak z wagą sprzętu, wolne odcinki dla partnerów na następnym etapie, nagłówek bez dwóch kolorów. Kontrola: `qa/streamerzy/wszystkie.cjs` (każda zakładka, 1440/768/375, wystawanie elementów, błędy konsoli).
- 2026-12-27 (runda 6): **streamerzy, sekcja zakresu i sklep.** „Czego wymaga strona streamera” (na telefonie 4 ekrany tekstu) to teraz `StreamerScope`: schemat strony kanału z miniaturami, podświetla miejsce wybranego punktu; od md schemat przyklejony obok listy, na telefonie w otwartym punkcie; tekst z `ind.mustHave` bez zmian, tylko dla streamerów (`isStreamer`). Sklep w Respawnie: odliczanie do końca dropu, „kupili już” z nickami z czatu; notka bez niesprawdzonych BLIK/Paczkomat/alertu (druk na żądanie, jak w treści strony). Wydajność: długie zadanie bez skryptu (pierwsze malowanie) jest też na stronie influencerów, więc dotyczy szablonu; pomiary na tym komputerze za bardzo się wahają (`qa/streamerzy/longtask.cjs`), bez zmian w ciemno. Nowe narzędzia: `przewin.cjs` (zrzuty po przewinięciu, bo `content-visibility` psuje pełny zrzut), `arkusz.cjs` (arkusz miniatur), `zakres.cjs`.
- 2026-12-27 (runda 7): **streamerzy, blok „Sklep z merchem”** (`StreamerMerch`, na końcu sekcji 03, bez nowego numeru i nadtytułu). Pięć zakładek: masz już sklep, druk na żądanie, napiwki i wsparcie, własny sklep (LumiKids, Kosmoteka), rozwiązanie na zamówienie (personalizator koszulki, sklep full-stack). Teksty to wyjątki z poradnika `seoBlocks` i wyceny, bez nowych obietnic. Hero: czat i alert bez BLIK-a i Paczkomatu. Zrzuty: `qa/streamerzy/merch.cjs`. Do decyzji: osobna podstrona o sklepach z merchem dla twórców (research fraz + tekst z ChatGPT).

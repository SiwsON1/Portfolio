# Audyt landingu /tworzenie-stron-dla-streamerow (2026-12-20)

Zakres: `app/[branza]/page.tsx`, `components/industry/StreamerShowcase.tsx`, `components/industry/StreamerConcept.tsx`, wpis streamerów w `lib/industries.ts` (1568-1777), zrzuty `qa/streamerzy-1220/`.

**Czego nie sprawdziłem:** zrzutów zakładek (`tab-1440-Klipy.png`, `tab-375-Harmonogram.png`, `tab-375-Współpraca.png`, `tab-768-Start.png`) nie ma w folderze, jest tylko skrypt `taby.mjs`. Zakładki Harmonogram, Klipy i Współpraca oceniłem wyłącznie z kodu. Hero strony też nie ma na zrzutach. Nic nie uruchamiałem w przeglądarce.

Kontrast policzyłem tylko dla pary `ink-faint` na tle strony (`globals.css:12-24`): ok. 5,7:1, przechodzi; tam problemem jest rozmiar 10-11 px. Nie liczyłem białego tekstu 10 px z kryciem 70% na niebieskim bloku Discorda (`StreamerConcept.tsx:196`) ani białego na czerwonej plakietce „na żywo” (`:147`); oba wyglądają na graniczne dla AA i trzeba je zmierzyć.

## Priorytet wysoki

### 1. „Moduły są prawdziwe” i „to naprawdę działa” obiecują więcej, niż pokazuje makieta (H, uczciwość)
- **Problem:** lead mówi „Kanał NOKTURN jest fikcyjny, moduły są prawdziwe”, a nad nim „Kliknij, to naprawdę działa”. W makiecie nie ma API, panelu ani formularza: status przełącza się przyciskiem, pola formularza sponsora to `div`-y, „Dołącz na Discordzie” to `div` bez akcji. Karteczka „Twitch API: status na żywo” sugeruje gotową integrację z Twitchem, a w `lib/projects.ts` słowo „twitch” nie pada ani razu.
- **Dowód:** `StreamerShowcase.tsx:23`, `:30`, `:10`; `StreamerConcept.tsx:8` („Bez danych z API”), `:194-197`, `:276-283`.
- **Poprawka:** lead: „Kanał NOKTURN jest fikcyjny, a dane przykładowe. W Twojej stronie te same moduły podłączam do API platformy i panelu.” Eyebrow: „Kliknij zakładki, makieta jest interaktywna.” Karteczka „Twitch API” → tag „Status” z tekstem „na żywo albo komunikat, kiedy wracasz”.

### 2. Odtwarzacz i klipy to puste gradienty: tu zdjęcia dadzą najwięcej (H, wygląd)
- **Problem:** najważniejszy kadr strony to fioletowa plama. Na 768 px pusty prostokąt ma ok. 350 px wysokości, czat jest ukryty poniżej `lg`. Klipy to cztery płaskie gradienty. Całość wygląda jak szkielet, nie jak strona kanału.
- **Dowód:** `podglad-768.png`, `podglad-1440.png`; `StreamerConcept.tsx:142-144`, `:238-241`.
- **Poprawka (zdjęcia z Unsplash, bez twarzy, bez logotypów sprzętu, bez widocznego interfejsu gier):**
  1. **Odtwarzacz, zakładka Start, 16:9, ok. 1280×720:** ciemne stanowisko zza pleców lub z boku, poświata monitorów, mikrofon na ramieniu, postać najwyżej jako sylwetka. Na zdjęciu gradient `linear-gradient(to top, rgba(0,0,0,.75), transparent 55%)`, żeby plakietki i podpis były czytelne. Ładowane leniwie, z rozmytym podglądem (`placeholder="blur"`).
  2. **Stan offline, ten sam kadr:** `grayscale` + `brightness(.45)` w CSS, bez drugiego pliku.
  3. **Cztery miniatury klipów, 16:9, ok. 640×360:** (a) klawiatura RGB z bliska, (b) pad w dłoniach, (c) mikrofon z pop-filtrem, (d) słuchawki na stojaku lub biurko z góry. Obecny `hue` zostawić jako kolorową nakładkę `mix-blend-mode: color`, żeby miniatury trzymały paletę.
  4. **Tło końcowego CTA, 21:9, krycie 15-20%:** biurko z podświetleniem LED, mocno rozmyte, pod obecnym gradientem brzoskwiniowym (`page.tsx:652-660`). Wymaga pola w danych branży, żeby nie wpłynąć na inne landingi.
  5. **Obraz OG, 1200×630 (niski priorytet):** istnieje generowany `app/[branza]/opengraph-image.tsx` (nie czytałem jego treści). Streamer wklei link na Discordzie, więc warto rozważyć wariant ze zrzutem makiety NOKTURN i podpisem „projekt pokazowy”.
- Wszystko przez `next/image` z `sizes`, AVIF, poniżej pierwszego ekranu leniwie. W makiecie wystarczy istniejący podpis „fikcyjny kanał”.

### 3. Po obejrzeniu makiety nie ma żadnego przycisku (H, konwersja)
- **Problem:** moment największego zainteresowania kończy się paskiem platform. Pierwszy przycisk kontaktu jest dopiero za sekcją 04. Hero w szablonie też nie ma przycisku; na telefonie ratuje to przyklejony pasek „Wyceń projekt”, na desktopie zostaje tylko link „Kontakt” w nagłówku.
- **Dowód:** `StreamerShowcase.tsx:71-85`, `page.tsx:126-213`, `:446`; `podglad-1440.png`.
- **Poprawka:** pod figurą dwa przyciski: „Chcę taką stronę dla kanału →” (`/kontakt`, brzoskwiniowy jak w `page.tsx:669`) i „Zobacz, co już zbudowałem ↓” (`#dowod`). W hero, tylko dla `concept === "streamer"`: „Zobacz działający podgląd ↓” (`#podglad`).

### 4. Sekcja „Dowód”: ściana tekstu przed kartami, nagłówek i etykiety lekko naciągają (H, konwersja i uczciwość)
- **Problem:** (a) na 375 px jest ok. 1000 px tekstu przed pierwszą kartą, a tekst powtarza to, co mówią karty. (b) Nagłówek „Moduły, które już zbudowałem dla innych”, a dwie z czterech kart to „projekt własny”. (c) Etykieta „Dane z API platform” stoi przy Kantorymapie, która korzysta z API NBP. (d) Miniatura strony z płotem pod „Panel do harmonogramu” nic streamerowi nie mówi.
- **Dowód:** `dowod-375.png`, `dowod-1440.png`; `industries.ts:1770-1773`; `StreamerShowcase.tsx:92-97`.
- **Poprawka:** nagłówek „Moduły, które już działają w moich projektach”. Tekst skrócić do dwóch zdań (brak strony streamera w portfolio + zapowiedź kart), resztę przenieść do kart. Etykieta „Dane z zewnętrznego API”, opis „kursy z API NBP, aktualizacja co dzień”. W każdej karcie dodać wiersz „U Ciebie: …” (np. „U Ciebie: harmonogram edytowany w panelu”). Miniatury docelowo podmienić na zrzut samego modułu (ekran panelu Galabau zamiast strony głównej). Teksty przez ChatGPT według zasad projektu.

### 5. Zakładki makiety: niepełny wzorzec ARIA i brak obsługi klawiatury (H, dostępność)
- **Problem:** jest `role="tablist"`, `role="tab"` i `aria-selected`, ale brakuje `id` i `aria-controls` na zakładkach, `aria-labelledby` i `tabIndex={0}` na panelu, przechodzenia strzałkami oraz `tabIndex={-1}` na nieaktywnych. Czytnik ogłosi zakładki, a klawiatura zachowa się jak przy zwykłych przyciskach.
- **Dowód:** `StreamerConcept.tsx:121-139`.
- **Poprawka:** `id={`nk-tab-${t.id}`}`, `aria-controls="nk-panel"`, `tabIndex={tab === t.id ? 0 : -1}`, `onKeyDown` dla strzałek lewo/prawo oraz Home/End z przeniesieniem fokusu; panel `id="nk-panel" aria-labelledby={`nk-tab-${tab}`} tabIndex={0}`. Prostsza alternatywa: zdjąć role i zostawić przyciski z `aria-pressed`.

## Priorytet średni

### 6. Elementy wyglądające na klikalne są martwe (M, konwersja)
- **Problem:** „Dołącz na Discordzie”, pigułki platform, pola formularza i „Wyślij zapytanie” nie reagują. Streamer klika odruchowo i trafia w pustkę tuż pod napisem, że wszystko działa.
- **Dowód:** `StreamerConcept.tsx:187-197`, `:276-283`.
- **Poprawka:** jeden stan `hint` i krótki dymek po kliknięciu („W Twojej stronie: zaproszenie na Twój serwer”, „Zapytanie trafia na Twój e-mail”). Elementy zamienić na `<button type="button">`. Formularza nie robić z prawdziwych pól, żeby nikt nie wpisał danych.

### 7. Na 375 px czwarta zakładka jest ucięta, a cele dotyku za małe (M, mobile)
- **Problem:** „Współpraca”, czyli strefa sponsorów i jeden z głównych argumentów, znika za maską. Zakładki mają ok. 32 px wysokości, przełącznik stanu offline ok. 30 px, przy zalecanych 44 px.
- **Dowód:** `podglad-375.png`; `StreamerConcept.tsx:121`, `:129`, `:201`.
- **Poprawka:** poniżej `sm` zakładki w siatce 2×2 na całą szerokość (cztery równe kolumny po ok. 70 px nie zmieszczą słowa „Harmonogram”); maska i przewijanie stają się zbędne. `min-h-11` na zakładkach i przełączniku.

### 8. Karteczki modułów są niewidoczne dla czytników od 1280 px (M, dostępność, błąd)
- **Problem:** pływające karteczki mają `aria-hidden`, a ich tekstowy odpowiednik ma `xl:hidden`, czyli `display:none`. Na dużym ekranie czytnik nie dostaje tej treści wcale.
- **Dowód:** `StreamerShowcase.tsx:48-58`, `:62`.
- **Poprawka:** lista `xl:sr-only` zamiast `xl:hidden`.
- **Drugi błąd w tym samym miejscu (z kodu, nie ze zrzutu):** karteczki stoją na `left/right-[-13.5rem]` względem ramki `max-w-[58rem]`, a sekcja ma `overflow-hidden` i `px-10` (`:10-13`, `:19`, `:35`). Przy 1280 px ramka zaczyna się 176 px od krawędzi, karteczka 216 px przed nią, więc ok. 40 px jest ucięte; mieszczą się dopiero od ok. 1360 px. Dotyczy laptopów 1280 i 1366 px. Poprawka: karteczki od `2xl`, do tego progu lista pod makietą.

### 9. Animacja czatu odgrywa się poza ekranem; na zrzucie widać jedną wyblakłą wiadomość (M, do sprawdzenia)
- **Problem:** `lkchat` startuje przy montowaniu, czyli zanim użytkownik przewinie do sekcji. Na `podglad-1440.png` widać tylko „kuba_gg”, półprzezroczyste, zamiast czterech wiadomości, choć skrypt `sekcje.mjs` robi zrzut ponad 4,5 s po załadowaniu, a animacja powinna skończyć się po ok. 2 s. Przyczyny nie ustaliłem (możliwe opóźnienie montowania przez intro strony albo inna animacja wejścia).
- **Dowód:** `StreamerConcept.tsx:155-165`, `:290`; `podglad-1440.png`.
- **Poprawka:** sprawdzić w przeglądarce po 5 s. Start animacji przez `IntersectionObserver` (klasa dodawana, gdy figura wchodzi w kadr). Czat pokazać też poniżej `lg` jako 2 wiadomości, bo tam kadr jest pusty.

### 10. Pochylenie ramki prostuje się pod kursorem (M, wygląd)
- **Problem:** `rotateX(7deg)` wraca do zera po najechaniu, więc cele kliknięcia przesuwają się w chwili, gdy użytkownik w nie celuje. Tekst w perspektywie jest lekko rozmyty. Na ekranach dotykowych ≥1024 px ramka zostaje pochylona na stałe.
- **Dowód:** `StreamerShowcase.tsx:44`.
- **Poprawka:** wyprostować raz, gdy sekcja wejdzie w kadr (ten sam obserwator co w pkt 9), bez zależności od hovera; albo zmniejszyć do 3deg i ograniczyć do `@media (hover:hover)`.

### 11. Pasek zaufania mówi o WordPressie i o „wycenie”, której nie ma (M, konwersja, szablon)
- **Problem:** „od 2020 stawiam strony na WordPressie” i „25+ wdrożeń WordPress i WooCommerce” na stronie, gdzie stos to Next.js. Obok „zanim doczytasz do wyceny”, a cen celowo nie ma.
- **Dowód:** `page.tsx:423-427`, `:444`.
- **Poprawka:** opcjonalne pole `trust` w danych branży, szablon bierze je zamiast domyślnych. Dla streamerów z faktów już obecnych na stronie: „60 dni gwarancji i poprawek”, „2 tury poprawek projektu”, „90+ Lighthouse na mobile”. Zdanie: „Masz pytanie o integrację z Twoją platformą? Napisz…”.

### 12. Nagłówek „Ile kosztuje strona dla streamera” bez żadnej liczby (M, konwersja)
- **Problem:** nagłówek i pierwsze pytanie FAQ obiecują odpowiedź, a czytelnik dostaje „po briefie”. Ceny są ukryte celowo, więc nie powinno się ich zapowiadać.
- **Dowód:** `industries.ts:1733`, `:1645`, `:1649`; `page.tsx:575-581`.
- **Poprawka:** nagłówek „Od czego zależy wycena strony streamera”. Pod spodem trzy zakresy bez cen, z terminami już podanymi w FAQ: strona z linkami i harmonogramem; z klipami i strefą sponsorów (2-4 tygodnie); aplikacja z integracjami (6-12 tygodni). Frazę „ile kosztuje” zostawić w FAQ dla SEO.

## Priorytet niski

### 13. Skok wysokości przy zmianie zakładki (L, mobile)
- **Problem:** Start ma na telefonie ok. 600 px, Harmonogram ok. 300 px. Po kliknięciu treść pod makietą podjeżdża do góry.
- **Dowód:** `StreamerConcept.tsx:139`; `podglad-375.png`.
- **Poprawka:** panele w jednej komórce siatki (`grid`, wszystkie `col-start-1 row-start-1`, nieaktywne `invisible` + `inert`), wtedy wysokość jest stała.

### 14. Znak „▶” może wyświetlić się jako emoji (L, błąd)
- **Problem:** U+25B6 bez selektora tekstowego bywa na Androidzie i iOS kolorowym emoji w kwadracie. Klip po kliknięciu nie ma też stanu dla czytnika ani powrotu.
- **Dowód:** `StreamerConcept.tsx:248-250`, `:235`.
- **Poprawka:** trójkąt jako SVG; `aria-pressed={playing === i}`; drugie kliknięcie zamyka (`setPlaying(playing === i ? null : i)`).

### 15. Niespójności makiety i drobiazgi (L)
- „Na żywo” zawsze pokazuje „Ranked do skutku”, a „Najbliższy stream” w niedzielę wieczorem to samo, „za 20 h” (`podglad-1440.png`; `StreamerConcept.tsx:166-168`, `:182`). Tytuł transmisji na żywo brać z innego wpisu niż `next.slot`.
- Makiecie brakuje znaków kanału: awatara obok „NOKTURN”, paska celu, wiersza „Partnerzy kanału” z pustymi miejscami. Dodałyby streamingowego charakteru bez udawania realizacji.
- Obrys fokusu zakładek może być przycięty w pionie przez `overflow-x-auto` (`StreamerConcept.tsx:121`); dodać `py-1`.
- Kontakt: adres w domenie gmail.com wygląda słabiej niż adres w domenie własnej, a „Napisz brief” to wysoki próg dla streamera (`page.tsx:672-680`). Pytanie do właściciela: czy chce podać kontakt przez Discorda albo formularz z jednym polem „link do kanału”.

## Hydracja
Niezgodności nie widzę: `next` i `today` startują od `null` i ustawiają się w `useEffect` (`StreamerConcept.tsx:81-93`), a serwer i klient renderują ten sam stan początkowy. Znaczniki `<style>` z keyframes w obu komponentach są poprawne w React 19.

## Kolejność wdrożenia
1 (teksty) → 2 (zdjęcia) → 3 (przyciski) → 5, 7, 8 (dostępność i telefon) → 4 → reszta.

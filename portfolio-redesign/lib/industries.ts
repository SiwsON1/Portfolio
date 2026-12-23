/**
 * Landingi branżowe pod frazy typu tworzenie stron dla X (URL = fraza) — usługa opisana od strony odbiorcy,
 * nie od strony technologii (tym zajmuje się lib/services.ts).
 * Plan: plans/seo-fala-1-branze.md
 */

export type Industry = {
  slug: string;
  /** Strona lokalna (miasto), nie branża: bez numeracji i nawigacji między branżami, poza hubem /branze. */
  local?: { city: string };
  title: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  intro: string[];
  pains: { title: string; body: string }[];
  mustHave: { title: string; body: string }[];
  stack: { label: string; body: string }[];
  pricing: { time: string; note: string };
  headings: { pains: string; mustHave: string; cases: string; stack: string; pricing: string; faq: string };
  /** Co wchodzi w cenę wdrożenia w tej konkretnej branży. */
  deliverables?: { label: string; body: string }[];
  /** Pięć kroków współpracy, konkretnych dla tej branży. */
  process: { step: string; title: string; body: string }[];
  /** Kogo świadomie odsyłam, żeby nie tracić czasu obu stron. */
  notFor: string[];
  faq: { q: string; a: string }[];
  cta: string;
  /** Wdrożenie w toku, którego nie ma jeszcze w realizacjach (bez nazwy klienta). */
  inProgress?: { label: string; heading: string; body: string[]; concept?: "streamer" };
};

/**
 * Realizacje podpięte pod branżę. Wyłącznie projekty, które faktycznie do niej
 * pasują: influencerzy i streamerzy nie mają żadnej i tak zostaje.
 */
export const INDUSTRY_CASES: Record<string, { projectSlug: string; note: string }[]> = {
  "tworzenie-stron-dla-kancelarii-prawnych": [
    {
      "projectSlug": "kancelaria-mpiontek",
      "note": "Kancelaria adwokacka z Łodzi: pięć obszarów prawa opisanych tak, żeby klient sam rozpoznał swoją sprawę."
    },
    {
      "projectSlug": "cenynotarialne",
      "note": "Portal cen transakcyjnych nieruchomości na Next.js, z widocznością na tysiącach lokalizacji."
    }
  ],
  "tworzenie-stron-dla-gabinetow-i-klinik": [
    {
      "projectSlug": "queen-scarlet",
      "note": "Klinika kosmetologii: zabiegi opisane językiem pacjentki, nie ulotką producenta sprzętu."
    }
  ],
  "tworzenie-stron-dla-producentow-mebli": [
    {
      "projectSlug": "multikon",
      "note": "Producent akcesoriów meblowych, nóg i stelaży: katalog pisany pod hurtownie i zakłady produkcyjne."
    },
    {
      "projectSlug": "stys-glass",
      "note": "Hartowanie szkła, balustrady i lustra na wymiar: produkt konfigurowalny, więc strona prowadzi do zapytania, nie do koszyka."
    }
  ],
  "tworzenie-stron-dla-hoteli-i-pensjonatow": [
    {
      "projectSlug": "apartamenty-zlota-grota",
      "note": "Apartamenty z jacuzzi we Wrocławiu: rezerwacja bezpośrednia i samodzielne zameldowanie zamiast prowizji dla portalu."
    },
    {
      "projectSlug": "maciejanka",
      "note": "Trzygwiazdkowy pensjonat pod Kobylą Górą: pobyty, udogodnienia i organizacja imprez na jednej stronie."
    }
  ],
  "tworzenie-stron-dla-firm-budowlanych": [
    {
      "projectSlug": "galabau-darius",
      "note": "Konfigurator ogrodzeń liczący wycenę na żywo, z galerią realizacji i panelem administracyjnym."
    },
    {
      "projectSlug": "dom-bez-wad",
      "note": "Termomodernizacja, ocieplenia i pompy ciepła: usługa dotowana, więc strona tłumaczy proces zanim klient zadzwoni."
    }
  ],
  "tworzenie-sklepow-internetowych-dla-marek-odziezowych": [
    {
      "projectSlug": "lumikids",
      "note": "Sklep z odzieżą dziecięcą: karty produktów z tabelami rozmiarów i składem, landingi kolekcji, równoległa sprzedaż na Allegro."
    },
    {
      "projectSlug": "kosmoteka",
      "note": "WooCommerce z autorskim designem kart produktów i integracją z hurtownią."
    }
  ],
  "tworzenie-stron-dla-influencerow": [],
  "tworzenie-stron-dla-streamerow": [],
  "sklepy-woocommerce-wroclaw": [
    { "projectSlug": "czesci-jaworscy", "note": "Sklep WooCommerce z ponad 11 tysiącami części do busów: dobór po marce, modelu i generacji, numer OEM, BaseLinker i Allegro, przeniesienie na nowy serwer." },
    { "projectSlug": "kosmoteka", "note": "Sklep z teleskopami: karty produktów z markami i parametrami, zdjęcia z przezroczystym tłem, katalog hurtowni przez BaseLinker." },
    { "projectSlug": "lumikids", "note": "Odzież dziecięca sprzedawana też na Allegro: porzucone koszyki, opinie po zakupie, feed do Zakupów Google, warianty rozmiarów ze stanem." }
  ],
  "strony-wordpress-wroclaw": [
    { "projectSlug": "apartamenty-zlota-grota", "note": "Apartamenty z jacuzzi na Starym Mieście we Wrocławiu: strona WordPress z rezerwacją bezpośrednią i samodzielnym zameldowaniem." },
    { "projectSlug": "czesci-jaworscy", "note": "Sklep WooCommerce z ponad 11 tysiącami części do busów, BaseLinkerem i Allegro, przeniesiony na nowy serwer." },
    { "projectSlug": "kancelaria-mpiontek", "note": "Strona WordPress kancelarii adwokackiej z Łodzi, cała współpraca prowadzona zdalnie." }
  ],
  "tworzenie-sklepu-internetowego-z-czesciami-samochodowymi": [
    {
      "projectSlug": "czesci-jaworscy",
      "note": "Części do busów Renault, Ford, Opel, Nissan i Fiat: ponad 11 tysięcy produktów, dobór po marce, modelu i generacji, numer OEM i VIN, BaseLinker i Allegro bez zmian."
    }
  ]
};

/** Usługi technologiczne powiązane z branżą. */
export const INDUSTRY_SERVICES: Record<string, string[]> = {
  "sklepy-woocommerce-wroclaw": [
    "sklepy-internetowe-woocommerce",
    "integracja-woocommerce-z-baselinker",
    "google-merchant-center-woocommerce"
  ],
  "strony-wordpress-wroclaw": [
    "tworzenie-stron-wordpress",
    "sklepy-internetowe-woocommerce",
    "tworzenie-wtyczek-wordpress"
  ],
  "tworzenie-sklepu-internetowego-z-czesciami-samochodowymi": [
    "sklepy-internetowe-woocommerce",
    "integracja-woocommerce-z-baselinker",
    "google-merchant-center-woocommerce"
  ],
  "tworzenie-stron-dla-kancelarii-prawnych": [
    "tworzenie-stron-wordpress",
    "nowoczesna-strona-firmowa-2026",
    "opieka-wordpress"
  ],
  "tworzenie-stron-dla-gabinetow-i-klinik": [
    "tworzenie-stron-wordpress",
    "nowoczesna-strona-firmowa-2026",
    "przyspieszanie-stron-wordpress"
  ],
  "tworzenie-stron-dla-producentow-mebli": [
    "tworzenie-stron-wordpress",
    "headless-wordpress",
    "sklepy-internetowe-woocommerce"
  ],
  "tworzenie-stron-dla-hoteli-i-pensjonatow": [
    "tworzenie-stron-wordpress",
    "nowoczesne-strony-internetowe",
    "opieka-wordpress"
  ],
  "tworzenie-stron-dla-firm-budowlanych": [
    "tworzenie-stron-wordpress",
    "nowoczesna-strona-firmowa-2026",
    "aplikacje-nextjs"
  ],
  "tworzenie-sklepow-internetowych-dla-marek-odziezowych": [
    "sklepy-internetowe-woocommerce",
    "przyspieszanie-stron-wordpress",
    "opieka-wordpress"
  ],
  "tworzenie-stron-dla-influencerow": [
    "nowoczesne-strony-internetowe",
    "strony-jamstack",
    "sklepy-internetowe-woocommerce"
  ],
  "tworzenie-stron-dla-streamerow": [
    "strony-jamstack",
    "nowoczesne-strony-internetowe",
    "aplikacje-nextjs"
  ]
};

export const industries: Industry[] = [
  {
    slug: "tworzenie-stron-dla-kancelarii-prawnych",
    title: "Kancelarie prawne",
    keyword: "tworzenie stron dla kancelarii prawnych",
    metaTitle: "Tworzenie stron dla kancelarii prawnych: etyka i kontakt",
    metaDescription: "Tworzenie stron dla kancelarii prawnych. Zaprojektuję specjalizacje, profile prawników i bezpieczny kontakt zgodnie z etyką zawodową. Termin 4-6 tygodni.",
    h1: "Tworzenie stron dla kancelarii prawnych",
    lead: "Zaprojektuję stronę dla Twojej kancelarii, na której klient rozpozna swoją sprawę, pozna prawników i łatwo znajdzie sposób kontaktu. Pracuję z Wrocławia, zdalnie z kancelariami z całej Polski i z Niemiec.",
    intro: [
      "Osoba szukająca pomocy prawnej nie zawsze wie, czy jej problem dotyczy prawa cywilnego, rodzinnego czy administracyjnego. Chce przede wszystkim sprawdzić, czy zajmujesz się podobnymi sprawami i jak może się z Tobą skontaktować. Dlatego tworzenie stron dla kancelarii prawnych zaczynam od uporządkowania zakresu usług, a nie od wyboru kolorów i zdjęć. Projektuję osobne podstrony specjalizacji, profile prawników i prostą drogę do kontaktu. Dbam też o to, żeby treści miały informacyjny charakter, bez porównywania kancelarii i obiecywania wyników postępowań. Stronę zbuduję w ramach usługi [tworzenie stron WordPress](/uslugi/tworzenie-stron-wordpress), z indywidualnym projektem i panelem do samodzielnej edycji.",
      "Tak pracowałem przy stronie [Kancelaria Maria Piontek](/projekty/kancelaria-mpiontek), prowadzonej przez adwokat w Łodzi. Zakres pomocy podzieliłem na pięć obszarów: prawo karne, cywilne, rodzinne, administracyjne i gospodarcze. Zamiast jednego długiego wykazu dziedzin prawa powstały opisy, które pomagają odwiedzającemu rozpoznać rodzaj swojej sprawy. Podobną strukturę mogę przygotować dla Twojej kancelarii, niezależnie od tego, czy prowadzisz indywidualną praktykę, czy pracujesz z zespołem. Od pierwszej rozmowy po uruchomienie strony kontaktujesz się bezpośrednio ze mną, bo sam projektuję i piszę kod."
    ],
    pains: [
      {
        title: "Klient nie wie, czy prowadzisz jego sprawę",
        body: "Na stronie wymieniasz prawo cywilne, karne i rodzinne, ale nie wyjaśniasz, jakie problemy mieszczą się w tych obszarach. Osoba szukająca pomocy musi sama dopasować swoją sytuację do prawniczych pojęć. Jeśli nie znajdzie odpowiedzi, może zakończyć przeglądanie. Rozpiszę zakres praktyki językiem zrozumiałym dla klienta, zachowując precyzję informacji, które zatwierdzisz."
      },
      {
        title: "Pierwszy kontakt wymaga zbyt wielu kroków",
        body: "Numer telefonu jest schowany na podstronie kontaktowej, adres e-mail trudno znaleźć na telefonie, a przycisk prowadzący do formularza pojawia się dopiero na końcu strony. Klient, który chce umówić konsultację, musi szukać sposobu kontaktu. Zaprojektuję widoczne dane kontaktowe i czytelne przyciski przy najważniejszych treściach, również na małym ekranie."
      },
      {
        title: "Formularz zachęca do przesyłania szczegółów sprawy",
        body: "Duże pole z prośbą o dokładny opis problemu może skłonić odwiedzającego do wpisania danych osób trzecich, informacji wrażliwych lub szczegółów dokumentów. Nie są one potrzebne do samego nawiązania kontaktu. Uporządkuję formularz tak, aby pierwszy kontakt nie wymagał ujawniania całej historii sprawy, a zasady przekazywania informacji były zrozumiałe."
      },
      {
        title: "Strona brzmi jak reklama, której nie chcesz podpisywać",
        body: "Hasła o najlepszej kancelarii, gwarantowanej skuteczności czy przewadze nad innymi prawnikami nie pasują do profesjonalnego przedstawiania praktyki i mogą budzić zastrzeżenia etyczne. Zastąpię je konkretnymi informacjami o zakresie pomocy, kwalifikacjach i organizacji współpracy. Ty zatwierdzisz treści pod kątem zasad właściwych dla Twojego zawodu."
      }
    ],
    mustHave: [
      {
        title: "Osobna podstrona każdej specjalizacji",
        body: "Przyjmuję zasadę: jedna dziedzina prawa to jedna podstrona. Każda otrzymuje własny adres, nagłówek, opis rodzaju spraw i możliwość przejścia do kontaktu. Dzięki temu osoba zainteresowana prawem rodzinnym nie musi przeglądać całej oferty, żeby znaleźć właściwe informacje. Taki podział pozwala też rozwijać poszczególne specjalizacje bez przebudowy strony głównej."
      },
      {
        title: "Profile prawników z rzeczywistym zakresem praktyki",
        body: "Przygotuję osobne prezentacje członków zespołu, uwzględniające kwalifikacje zawodowe, obszary praktyki, doświadczenie oraz języki obsługi, jeśli są istotne. Połączę profile z właściwymi specjalizacjami. Nie będę dopisywał osiągnięć ani deklaracji, których nie potwierdzisz. Strona dla adwokata lub radcy prawnego ma przedstawiać rzeczywistą osobę, nie anonimowy zespół ze zdjęcia katalogowego."
      },
      {
        title: "Kontakt z minimalnym zakresem danych",
        body: "Formularz ograniczę do danych niezbędnych do obsługi zapytania, na przykład imienia, adresu e-mail i krótkiej wiadomości. Zastosuję szyfrowane połączenie HTTPS i umieszczę informację RODO przygotowaną lub zatwierdzoną przez Ciebie. Nie będę wymagał dołączenia dokumentów procesowych ani szczegółowego opisu sytuacji prawnej przy pierwszym kontakcie."
      },
      {
        title: "Dostępność także dla osób z ograniczeniami",
        body: "Uwzględnię zasady WCAG podczas projektowania nawigacji, formularzy, kontrastów i obsługi klawiaturą. Zadbam o czytelne etykiety pól, widoczny stan aktywnego elementu i logiczną strukturę nagłówków. Jeżeli masz już witrynę i chcesz ustalić zakres potrzebnych zmian, mogę też przeprowadzić audyt dostępności WCAG."
      },
      {
        title: "Dane kancelarii zrozumiałe dla wyszukiwarek",
        body: "Uporządkuję nazwę kancelarii, adres, telefon i informacje o lokalizacji, a następnie wdrożę odpowiednie dane strukturalne schema.org, w tym LocalBusiness lub LegalService. Pomagają one wyszukiwarkom i systemom korzystającym z tych danych rozpoznawać podmiot oraz jego dane kontaktowe. Nie oznacza to gwarancji wyróżnienia w Google ani cytowania strony przez AI."
      },
      {
        title: "Domena i poczta pod kontrolą kancelarii",
        body: "Strona internetowa kancelarii powinna działać pod adresem należącym do Twojej działalności. Pomogę ustalić konfigurację domeny, hostingu i zawodowych skrzynek e-mail, takich jak sekretariat w domenie kancelarii. Dostęp administracyjny i informacje o odnowieniach powinny pozostać po Twojej stronie, żeby późniejsza zmiana wykonawcy nie oznaczała utraty kontroli nad usługami."
      }
    ],
    stack: [
      {
        label: "WordPress",
        body: "Wdrażam WordPress z autorskim motywem i polami ACF. Specjalizacje, profile prawników i artykuły edytujesz w panelu zgodnie z zatwierdzonym projektem. Nie korzystam z Elementora, Divi ani Avady, a układ strony nie zależy od gotowego kreatora. To rozwiązanie do samodzielnego rozwijania treści bez ingerencji w kod."
      },
      {
        label: "Next.js",
        body: "Przy rozbudowanych serwisach prawnych mogę zastosować Next.js. Rozważam go, gdy projekt obejmuje niestandardową wyszukiwarkę, dane z wielu lokalizacji albo funkcje wykraczające poza typową stronę usługową. Nie proponuję tej technologii tylko dlatego, że jest bardziej rozbudowana. Dobieram ją do funkcjonalności, które rzeczywiście zamierzasz wykorzystać."
      },
      {
        label: "schema.org",
        body: "W kodzie strony umieszczam dane strukturalne opisujące kancelarię i jej lokalizację. W zależności od zawartości serwisu uwzględniam także informacje o prawnikach oraz publikacjach. Właściwości i typy danych dobieram do rzeczywistych informacji na stronie, żeby nie tworzyć oznaczeń niezgodnych z jej treścią."
      },
      {
        label: "Search Console",
        body: "Podłączam Google Search Console przy wdrożeniu, przesyłam mapę witryny i sprawdzam, czy Google może indeksować właściwe podstrony. Narzędzie pozwala później obserwować zapytania, wyświetlenia, kliknięcia i problemy techniczne. Nie obiecuję określonych pozycji, ale przygotowuję stronę do monitorowania jej obecności w wyszukiwarce."
      }
    ],
    pricing: {
      time: "4-6 tygodni",
      note: "Stronę usługową kancelarii przygotowuję zazwyczaj w 4-6 tygodni, a największy wpływ na koszt ma liczba specjalizacji i profili prawników, które muszę zaprojektować oraz wdrożyć. Znaczenie mają także wersje językowe, zakres opracowania treści i migracja starej witryny, dlatego po krótkiej rozmowie i briefie przedstawię Ci wycenę z zakresem oraz terminem."
    },
    faq: [
      {
        q: "Ile kosztuje stworzenie strony dla kancelarii prawnej?",
        a: "Głównym czynnikiem kosztu jest liczba specjalizacji i profili prawników, które trzeba zaprojektować, opisać i wdrożyć. Dodatkowe wersje językowe, migracja oraz baza wiedzy mogą rozszerzyć zakres prac. Po krótkiej rozmowie i briefie przygotuję wycenę z wyszczególnionymi elementami i terminem."
      },
      {
        q: "Ile trwa tworzenie strony dla kancelarii?",
        a: "Typowy termin dla strony usługowej to 4-6 tygodni. Obejmuje ustalenie struktury, projekt w Figmie, wdrożenie i testy. Dokładny harmonogram ustalimy po określeniu zakresu i sprawdzeniu dostępności materiałów. Po kolejnych etapach otrzymasz link do wersji testowej."
      },
      {
        q: "Czy mogę na stronie kancelarii pisać o wygranych sprawach?",
        a: "Taką publikację trzeba najpierw ocenić w świetle zasad etyki zawodowej właściwych dla Twojego zawodu, zasad poufności i ochrony danych. Opis rozstrzygnięcia nie powinien wprowadzać odbiorcy w błąd ani sugerować, że podobny wynik jest gwarantowany w jego sprawie. Nie rozstrzygam samodzielnie dopuszczalności takich publikacji. Mogę przygotować odpowiedni układ treści, jeśli zatwierdzisz możliwość ich udostępnienia i ostateczną formę."
      },
      {
        q: "Czy kancelaria może mieć bloga z poradami?",
        a: "Tak, mogę przygotować blog lub bazę wiedzy z kategoriami, szablonami artykułów i powiązaniami ze specjalizacjami. Możesz publikować wyjaśnienia zagadnień prawnych, odpowiedzi na częste pytania i informacje o zmianach w prawie. Treści merytoryczne przygotowujesz lub zatwierdzasz Ty, a ja odpowiadam za ich prezentację i wdrożenie."
      },
      {
        q: "Czy strona dla adwokata różni się od strony dla radcy prawnego?",
        a: "Zależy to przede wszystkim od rzeczywistego zakresu praktyki i odbiorców. Strona dla adwokata może koncentrować się na określonych rodzajach spraw, a strona dla radcy prawnego na obsłudze przedsiębiorców lub klientów indywidualnych. Nie narzucam jednego schematu. Uwzględniam też odmienne zasady informowania o działalności, które powinieneś zweryfikować zgodnie ze swoim samorządem zawodowym."
      },
      {
        q: "Jak zabezpieczysz formularz kontaktowy kancelarii?",
        a: "Ograniczę liczbę pól do niezbędnego minimum, zastosuję szyfrowane połączenie HTTPS i umieszczę informację RODO dostarczoną lub zatwierdzoną przez Ciebie. Nie będę zachęcał odwiedzających do przesyłania pełnych akt sprawy przez zwykły formularz pierwszego kontaktu. Zakres dalszych zabezpieczeń dobiorę do sposobu obsługi wiadomości."
      },
      {
        q: "Czy będę mógł samodzielnie zmieniać specjalizacje i profile prawników?",
        a: "Tak. W WordPressie przygotuję autorski motyw i edytowalne pola ACF. Możesz zmieniać opisy, dane zespołu oraz ustalone elementy podstron bez korzystania z kreatora wizualnego. Podczas szkolenia online pokażę Ci obsługę panelu i sposób aktualizowania treści."
      },
      {
        q: "Czy przeniesiesz obecną stronę kancelarii na nową?",
        a: "Tak, po ustaleniu zakresu mogę przenieść istniejące podstrony, profile i artykuły. Jeśli zmieniają się adresy URL, przygotuję przekierowania 301. Zaplanuję migrację tak, żeby przerwa w działaniu była jak najkrótsza, choć przy zmianie DNS może wystąpić krótka niedostępność. Nie gwarantuję utrzymania dotychczasowych pozycji w Google."
      },
      {
        q: "Kto przygotuje teksty i dokumenty prawne na stronę?",
        a: "Możesz dostarczyć gotowe teksty albo notatki, z których ułożę treść podstron. Opisy zagadnień prawnych, informacje dotyczące wykonywania zawodu oraz dokumenty takie jak polityka prywatności wymagają Twojego przygotowania lub zatwierdzenia. Nie zastępuję prawnika w ocenie obowiązków prawnych i zgodności komunikacji z zasadami etyki."
      },
      {
        q: "Czy strona kancelarii będzie dostępna dla osób z niepełnosprawnościami?",
        a: "Projektuję interfejs z uwzględnieniem zasad WCAG, w tym kontrastu, obsługi klawiaturą, czytelnej struktury i etykiet formularzy. Samo uwzględnienie tych zasad nie oznacza automatycznie potwierdzonej zgodności z określonym poziomem WCAG. Jeśli potrzebujesz formalnej weryfikacji, ustalimy osobny zakres audytu."
      },
      {
        q: "Czy mogę mieć stronę i pocztę we własnej domenie kancelarii?",
        a: "Tak. Pomogę dobrać konfigurację domeny, hostingu i poczty, tak aby strona działała pod adresem kancelarii, a zespół korzystał z zawodowych adresów e-mail. Domena i usługi powinny pozostawać pod kontrolą Twojej kancelarii. Dostawcę, liczbę skrzynek i potrzebne dostępy ustalimy przed wdrożeniem."
      },
      {
        q: "Czy strona kancelarii będzie widoczna w Google i odpowiedziach AI?",
        a: "Przygotuję strukturę nagłówków, mapę witryny, dane strukturalne LocalBusiness lub LegalService i konfigurację Google Search Console. Dzięki temu wyszukiwarki mogą łatwiej odczytywać informacje o kancelarii, lokalizacji i specjalizacjach. Nie gwarantuję jednak konkretnej pozycji, rozszerzonego wyniku ani obecności w odpowiedziach generowanych przez AI."
      }
    ],
    cta: "Prześlij mi brief swojej kancelarii, a przygotuję zakres, termin i wycenę nowej strony.",
    deliverables: [
      {
        label: "Indywidualny projekt w Figmie",
        body: "Otrzymasz makiety najważniejszych widoków strony, w tym wersji mobilnej. Przewiduję dwie tury poprawek i Twoją akceptację przed rozpoczęciem kodowania, dzięki czemu nie podejmuję decyzji dotyczących układu dopiero podczas wdrożenia."
      },
      {
        label: "Edytowalne szablony treści",
        body: "Przygotuję szablony do publikowania specjalizacji, biogramów i artykułów. W panelu WordPress ustawisz treść przewidzianych pól bez samodzielnego układania każdej nowej podstrony od początku. Zachowasz przy tym spójny wygląd serwisu."
      },
      {
        label: "Techniczne przygotowanie do publikacji",
        body: "Wdrożę strukturę nagłówków, mapę XML i podstawowe ustawienia indeksowania. Przed oddaniem sprawdzę wydajność mobilną w Lighthouse, celując w wynik 90+ i LCP poniżej 2,5 sekundy. Rzeczywiste pomiary wykonam na gotowej stronie."
      },
      {
        label: "Pomiar kontaktów i konfiguracja zgód",
        body: "Skonfiguruję pomiar wysyłanych formularzy oraz mechanizm zgód, jeśli jest potrzebny przy użytych narzędziach. Google Analytics 4 uruchomię dopiero po uzyskaniu odpowiedniej zgody na cookies. Ustalimy również, które działania odwiedzających chcesz analizować."
      },
      {
        label: "Szkolenie i wsparcie po starcie",
        body: "Pokażę Ci online, jak edytować treści, dodawać nowe publikacje i aktualizować dane kancelarii. Po uruchomieniu otrzymasz 60 dni gwarancji i bezpłatnych poprawek. Dalszą opiekę mogę zapewnić w miesięcznym abonamencie bez umowy na rok."
      }
    ],
    headings: {
      pains: "Co nie działa na stronach kancelarii prawnych",
      mustHave: "Czego wymaga strona kancelarii prawnej",
      cases: "Strony dla kancelarii, które zrobiłem",
      stack: "Jak tworzę strony dla kancelarii prawnych",
      pricing: "Ile kosztuje strona dla kancelarii prawnej",
      faq: "Tworzenie stron dla kancelarii prawnych: pytania"
    },
    process: [
      {
        step: "01",
        title: "Brief i zakres kancelarii",
        body: "Zaczynam od rozmowy online. Pytam o specjalizacje, liczbę prawników, grupy klientów, lokalizacje i sposób umawiania konsultacji. Ustalamy też, kto zatwierdzi opisy usług i informacje wymagające oceny zgodności z etyką zawodową. Na tej podstawie przygotowuję zakres projektu oraz wycenę."
      },
      {
        step: "02",
        title: "Struktura i materiały",
        body: "Rozpisuję mapę strony, powiązania między specjalizacjami i prawnikami oraz układ informacji kontaktowych. Możesz przesłać gotowe teksty albo materiały robocze, z których przygotuję czytelne opisy do Twojej akceptacji. Ustalamy też, jakie zdjęcia i dane zespołu będą potrzebne."
      },
      {
        step: "03",
        title: "Projekt graficzny",
        body: "Przygotowuję makiety w Figmie, uwzględniając czytelność dłuższych tekstów prawniczych, nawigację i widoki na telefonie. Pokazuję projekt przed kodowaniem. Masz dwie tury poprawek, a po zatwierdzeniu układu przechodzę do wdrożenia. Po etapie udostępniam Ci link do wersji testowej."
      },
      {
        step: "04",
        title: "Kodowanie i testy",
        body: "Wdrażam stronę, konfiguruję CMS, formularz, zabezpieczenie połączenia i dane strukturalne. Sprawdzam działanie na urządzeniach mobilnych, obsługę klawiaturą, poprawność linków oraz wydajność. Jeśli zastępujemy starą witrynę, przygotowuję przekierowania 301 i plan migracji ograniczający ewentualną przerwę."
      },
      {
        step: "05",
        title: "Publikacja i przekazanie",
        body: "Po Twojej akceptacji uruchamiam stronę na domenie kancelarii i kontroluję jej działanie. Pokazuję panel podczas szkolenia online, przekazuję niezbędne informacje administracyjne i sprawdzam konfigurację Search Console. Od uruchomienia obowiązuje 60 dni gwarancji i bezpłatnych poprawek."
      }
    ],
    notFor: [
      "Jeśli oczekujesz strony opartej na agresywnych hasłach reklamowych, porównywaniu kancelarii i obietnicach wygranej, nie podejmę się takiego sposobu prezentacji usług prawnych.",
      "Jeśli potrzebujesz wykonawcy działającego wyłącznie przez wieloosobowy dział obsługi lub rozbudowany komitet projektowy, mój model bezpośredniej współpracy może Ci nie odpowiadać.",
      "Jeśli warunkiem zlecenia jest gwarancja pierwszej pozycji w Google albo określonej liczby klientów, nie będę składał obietnic, których nie da się rzetelnie zapewnić."
    ]
  },
  {
    slug: "tworzenie-stron-dla-gabinetow-i-klinik",
    title: "Gabinety i kliniki",
    keyword: "tworzenie stron dla gabinetów i klinik",
    metaTitle: "Tworzenie stron dla gabinetów i klinik: rejestracja",
    metaDescription: "Tworzę strony dla gabinetów i klinik z cennikiem zabiegów, profilami specjalistów i rejestracją online. WordPress, szybkie działanie i łatwa edycja.",
    h1: "Tworzenie stron dla gabinetów i klinik",
    lead: "Projektuję strony dla gabinetów i klinik, na których pacjent sprawdzi cenę i czas zabiegu, pozna specjalistę i przejdzie do rezerwacji bez szukania numeru recepcji. Pracuję z Wrocławia, zdalnie z placówkami z całej Polski i z Niemiec.",
    intro: [
      "Pacjent wchodzi na stronę Twojego gabinetu, bo chce sprawdzić konkretny zabieg. Interesuje go cena, czas trwania, przeciwwskazania i najbliższy możliwy termin. Jeśli tych informacji nie znajdzie, zadzwoni do recepcji albo będzie szukał dalej. Przy tworzeniu stron dla gabinetów i klinik układam ofertę tak, żeby odpowiedzi były pod ręką. Każdy zabieg może mieć osobną podstronę z cennikiem, przygotowaniem do wizyty i przyciskiem „Umów wizytę”. Przycisk łączę z systemem rezerwacji, którego już używasz, na przykład Booksy, Versum lub ZnanyLekarz, jeśli pozwala na takie przejście. Stronę buduję na [WordPressie z własnym motywem](/uslugi/tworzenie-stron-wordpress), dzięki czemu możesz później samodzielnie zmieniać ceny i opisy.",
      "W 2024 roku przygotowałem stronę WordPress dla kliniki kosmetologii Queen Scarlet. Oferta obejmowała między innymi kriolipolizę i laserową stymulację kolagenu. Zaprojektowałem układ prezentacji zabiegów, profili specjalistów i zapisów, żeby osoba odwiedzająca stronę mogła poznać usługę i znaleźć drogę do rejestracji. Zobacz [Projekt Queen Scarlet](/projekty/queen-scarlet). Podobnie mogę uporządkować stronę gabinetu kosmetycznego, fizjoterapeutycznego, stomatologicznego lub małej kliniki. Po uruchomieniu witryny oferuję również [opiekę nad WordPressem](/uslugi/opieka-wordpress), jeśli wolisz powierzyć mi aktualizacje, kopie zapasowe i techniczne utrzymanie strony."
    ],
    pains: [
      {
        title: "Pacjenci dzwonią, żeby zapytać o cenę",
        body: "Gdy cennik zabiegów jest schowany w pliku PDF albo w ogóle go nie ma, recepcja musi odpowiadać na te same pytania. Uporządkuję usługi w kategorie, pokażę ceny przy zabiegach i przygotuję cennik do samodzielnej edycji. Pacjent sprawdzi podstawowe informacje bez wykonywania telefonu."
      },
      {
        title: "Rejestracja zaczyna się od szukania kontaktu",
        body: "Pacjent przeczytał opis zabiegu, ale nie wie, gdzie sprawdzić wolne terminy. Musi wracać do menu, szukać telefonu albo otwierać osobny portal. Umieszczę przycisk „Umów wizytę” przy konkretnej usłudze i połączę go z dostępnym sposobem rezerwacji. Bez zbędnego krążenia między podstronami."
      },
      {
        title: "Oferta nie pomaga wybrać właściwego zabiegu",
        body: "Same nazwy zabiegów niewiele mówią osobie, która pierwszy raz odwiedza gabinet. Zaprojektuję podstrony wyjaśniające wskazania, przeciwwskazania, przygotowanie, czas trwania i cenę. Dodam też profile specjalistów z kwalifikacjami. Dzięki temu pacjent łatwiej ustali, o jaką usługę chce zapytać lub którą zarezerwować."
      },
      {
        title: "Strona na telefonie działa zbyt wolno",
        body: "Ciężkie zdjęcia gabinetu, rozbudowane galerie i niepotrzebne skrypty wydłużają ładowanie strony. Zoptymalizuję fotografie, ograniczę zbędny kod i sprawdzę działanie na urządzeniach mobilnych. Pacjent powinien móc szybko otworzyć cennik, znaleźć adres i przejść do zapisów."
      }
    ],
    mustHave: [
      {
        title: "Rejestracja online przy konkretnym zabiegu",
        body: "Przy opisie usługi umieszczę przycisk prowadzący do systemu rezerwacji, z którego już korzystasz. Może to być Booksy, Versum, ZnanyLekarz lub inne rozwiązanie. Sprawdzę, czy system pozwala otworzyć konkretny zabieg, czy tylko ogólny kalendarz. Jeśli nie korzystasz z takiego narzędzia, mogę przygotować prosty formularz kontaktowy. Nie tworzę od podstaw oprogramowania do zarządzania wizytami."
      },
      {
        title: "Cennik zabiegów, który łatwo aktualizujesz",
        body: "Podzielę ofertę na czytelne kategorie i połączę ceny z opisami usług. Każdy zabieg może mieć własną podstronę z ceną, czasem trwania, przygotowaniem i przeciwwskazaniami. W WordPressie przygotuję pola do edycji, żeby zmiana ceny albo dodanie nowej usługi nie wymagały poprawiania kodu."
      },
      {
        title: "Profile specjalistów i informacje o placówce",
        body: "Przygotuję miejsce na kwalifikacje, specjalizacje, zakres świadczonych usług oraz zdjęcia zespołu. Dodam też adres, godziny przyjęć, telefon i wskazówki dojazdu. Pacjent będzie mógł sprawdzić, kto wykonuje dany zabieg i gdzie odbywa się wizyta, zanim skontaktuje się z recepcją."
      },
      {
        title: "Galeria efektów publikowana za zgodą",
        body: "Zdjęcia przed i po zabiegu mogą być częścią oferty, jeśli masz odpowiednie zgody na ich publikację. Przygotuję galerię z miejscem na rzeczowe opisy procedur, bez sugerowania gwarantowanego efektu. Dobiorę też format i rozmiar fotografii, żeby rozbudowana galeria nie spowalniała strony."
      },
      {
        title: "Lokalizacja i uporządkowane informacje dla Google",
        body: "Zadbam o spójność nazwy placówki, adresu i godzin otwarcia z Profilem Firmy w Google. Przygotuję strukturę nagłówków, mapę strony, dane strukturalne opisujące placówkę oraz podłączenie Google Search Console. Dzięki temu informacje o gabinecie będą technicznie uporządkowane, bez obiecywania określonej pozycji w wyszukiwarce."
      },
      {
        title: "Szybka strona i pomiar zapisów",
        body: "Przed oddaniem sprawdzę witrynę w Lighthouse na telefonie. Moim celem jest wynik 90+ oraz LCP, czyli czas wyświetlenia głównego elementu strony, poniżej 2,5 sekundy. Mogę też skonfigurować GA4 uruchamiane po zgodzie na cookies i pomiar kliknięć w przyciski „Umów wizytę”. Zobaczysz, z których usług użytkownicy przechodzą do rezerwacji, choć samo kliknięcie nie oznacza jeszcze zapisu."
      }
    ],
    stack: [
      {
        label: "Booksy, Docplanner, Proassist",
        body: "Sprawdzam możliwości systemu, którego używasz, i łączę go ze stroną. Tam, gdzie to możliwe, przycisk przy zabiegu prowadzi bezpośrednio do właściwej usługi. Nie zastępuję Twojego kalendarza własnym systemem rezerwacji."
      },
      {
        label: "Profil Firmy w Google",
        body: "Ujednolicam nazwę, adres, telefon i godziny placówki. Dodaję czytelną lokalizację i mapę, aby pacjent przechodzący z Google mógł potwierdzić dane gabinetu i znaleźć sposób umówienia wizyty."
      },
      {
        label: "WordPress",
        body: "Tworzę autorski motyw z polami ACF do edycji zabiegów, cen i profili zespołu. Nie używam Elementora, Divi ani Avady w nowych projektach. Uzgodnione sekcje możesz aktualizować bez znajomości kodu."
      },
      {
        label: "RODO i SSL",
        body: "Wdrażam szyfrowane połączenie HTTPS i formularz zbierający tylko dane potrzebne do kontaktu, bez informacji o zdrowiu. Oddzielam zgody od pozostałych pól oraz przygotowuję miejsce na informacje o przetwarzaniu danych do zatwierdzenia przez placówkę."
      }
    ],
    pricing: {
      time: "4-6 tygodni",
      note: "Koszt strony zależy od liczby zabiegów, rozbudowania cennika, galerii efektów i sposobu podłączenia rezerwacji. Typowy czas realizacji strony gabinetu lub kliniki to 4-6 tygodni, a po rozmowie i briefie przygotuję wycenę z konkretnym zakresem oraz terminem."
    },
    faq: [
      {
        q: "Ile będzie kosztować strona mojego gabinetu lub kliniki?",
        a: "Cenę ustalam po rozmowie i briefie. Znaczenie ma liczba zabiegów, rozbudowanie cennika, galeria zdjęć oraz sposób integracji rezerwacji. Prosty przycisk do zewnętrznego kalendarza oznacza inny zakres niż bardziej zaawansowane połączenie. Przygotuję wycenę z opisem prac i terminem."
      },
      {
        q: "Ile potrwa przygotowanie strony mojej placówki?",
        a: "Typowa realizacja strony gabinetu lub kliniki trwa 4-6 tygodni. Harmonogram zależy od liczby podstron, sposobu podłączenia rezerwacji i gotowości materiałów. Dokładny termin ustalimy po briefie."
      },
      {
        q: "Jaki system rejestracji połączysz ze stroną mojego gabinetu?",
        a: "Najpierw sprawdzę, z czego już korzystasz, na przykład Booksy, Versum, ZnanyLekarz lub innego systemu. Następnie ustalę, czy można kierować pacjenta do konkretnego zabiegu, kalendarza czy tylko ogólnego profilu. Nie tworzę własnego systemu zapisów."
      },
      {
        q: "Czy formularz na stronie może zbierać dane o zdrowiu?",
        a: "Zwykły formularz pierwszego kontaktu ograniczam do danych potrzebnych do odpowiedzi i ewentualnego wyboru usługi. Nie dodaję pól na diagnozę, historię chorób ani szczegółowy wywiad medyczny. Informacje o przetwarzaniu danych i osobne zgody przygotowuję do zatwierdzenia przez placówkę."
      },
      {
        q: "Czy mogę pokazywać na stronie zdjęcia efektów zabiegów?",
        a: "Tak, jeśli masz odpowiednie zgody na publikację konkretnych fotografii. Przygotuję galerię i miejsce na rzeczowy opis zabiegu. Nie będę przedstawiał indywidualnego efektu jako rezultatu gwarantowanego każdemu pacjentowi."
      },
      {
        q: "Czy przygotujesz stronę pod lokalną widoczność w Google?",
        a: "Tak. Zadbam o nagłówki, adresy podstron, dane strukturalne, mapę strony i Google Search Console. Sprawdzę również spójność danych z Profilem Firmy w Google. Nie gwarantuję określonych pozycji w wynikach wyszukiwania."
      },
      {
        q: "Jaki hosting wybrać dla strony mojego gabinetu?",
        a: "Pomogę dobrać hosting do wielkości witryny, galerii zdjęć i wymagań technicznych. Możemy rozważyć na przykład Hostinger lub cyber_folks. Sprawdzę dostępne zasoby, kopie zapasowe, certyfikat SSL i możliwość sprawnej obsługi WordPressa."
      },
      {
        q: "Czy przeniesiesz starą stronę kliniki bez przerwy?",
        a: "Przygotuję nową wersję przed przełączeniem domeny i zaplanuję migrację tak, żeby przerwa była jak najkrótsza. Ustawię przekierowania 301 dla zmienionych adresów. Przy aktualizacji DNS może jednak wystąpić krótka niedostępność."
      },
      {
        q: "Czy przygotujesz stronę zgodnie z wymaganiami dostępności?",
        a: "Mogę wdrożyć uzgodnione wymagania, takie jak odpowiedni kontrast, obsługa klawiaturą, opisy pól formularzy i logiczna struktura nagłówków. Jeśli Twoją placówkę obowiązują szczególne przepisy, zakres prawny wymaga potwierdzenia po Twojej stronie."
      },
      {
        q: "Czy potrzebuję strony, skoro mam profil w portalu rezerwacyjnym?",
        a: "Portal może nadal obsługiwać terminy, ale własna strona daje Ci miejsce na szczegółowe opisy zabiegów, cennik, przygotowanie do wizyty i przedstawienie specjalistów. Nie musisz rezygnować z portalu. Połączę oba rozwiązania w jedną ścieżkę dla pacjenta."
      },
      {
        q: "Czy mogę samodzielnie edytować cennik zabiegów?",
        a: "Tak. Przygotuję pola w WordPressie do zmiany cen, czasu trwania i opisów usług. Nie będziesz potrzebować znajomości kodu ani edytora wizualnego. Podczas szkolenia pokażę Ci, jak wprowadzać zmiany."
      },
      {
        q: "Czy strona połączy się z Booksy albo innym systemem rezerwacji?",
        a: "Sprawdzę możliwości techniczne konkretnej platformy. W zależności od systemu mogę skierować pacjenta do wybranego zabiegu, osadzić udostępniony element rezerwacji lub dodać przejście do ogólnego profilu. Nie obiecuję funkcji, których dany system nie udostępnia."
      },
      {
        q: "Jakie materiały przygotować do strony gabinetu?",
        a: "Przydadzą się lista zabiegów, aktualny cennik, czas trwania usług, informacje o przeciwwskazaniach i przygotowaniu, dane kontaktowe, godziny pracy, kwalifikacje zespołu oraz zdjęcia z prawem do publikacji. Po briefie prześlę Ci listę dopasowaną do zakresu projektu."
      },
      {
        q: "Czy warto prowadzić bloga na stronie gabinetu?",
        a: "Tak, jeśli masz tematy odpowiadające na rzeczywiste pytania pacjentów i możliwość przygotowywania rzetelnych treści. Mogę zaprojektować sekcję poradnikową z kategoriami i edycją wpisów w WordPressie. Blog nie jest jednak obowiązkowy i sam w sobie nie gwarantuje widoczności w Google."
      }
    ],
    cta: "Opisz mi swój gabinet i sposób rejestracji, a przygotuję wycenę strony z zakresem prac i terminem.",
    deliverables: [
      {
        label: "Katalog zabiegów",
        body: "Przygotuję osobne podstrony usług z ceną, czasem trwania, wskazaniami, przeciwwskazaniami i przygotowaniem do wizyty. Wszystkie otrzymają spójny układ, aby pacjent mógł wygodnie porównywać zabiegi."
      },
      {
        label: "Zespół placówki",
        body: "Zaprojektuję profile specjalistów z kwalifikacjami, zakresem wykonywanych usług, miejscem przyjęć i możliwością przejścia do rejestracji. Aktualizację danych zespołu udostępnię w panelu WordPress."
      },
      {
        label: "Rejestracja wizyt",
        body: "Podłączę uzgodniony system zapisów lub prosty formularz. Umieszczę przyciski przy odpowiednich zabiegach i przetestuję przejścia na komputerze oraz telefonie, uwzględniając ograniczenia systemu rezerwacyjnego."
      },
      {
        label: "Informacje dla pacjenta",
        body: "Przygotuję cennik, dane kontaktowe, godziny, dojazd, zasady odwoływania wizyt oraz miejsce na dokumenty do pobrania. Rozmieszczę je tak, żeby ważne odpowiedzi nie ginęły w menu."
      },
      {
        label: "Kontrola wydajności",
        body: "Zoptymalizuję zdjęcia i kod, a przed publikacją sprawdzę witrynę w mobilnym Lighthouse. Celem jest wynik 90+ i LCP poniżej 2,5 s. Skontroluję też formularze, przyciski zapisów i wyświetlanie podstron."
      }
    ],
    headings: {
      pains: "Co nie działa na stronach gabinetów i klinik",
      mustHave: "Czego wymaga strona gabinetu",
      cases: "Strony dla gabinetów, które zrobiłem",
      stack: "Jak tworzę strony dla gabinetów i klinik",
      pricing: "Ile kosztuje strona dla gabinetu",
      faq: "Tworzenie stron dla gabinetów i klinik: pytania"
    },
    process: [
      {
        step: "01",
        title: "Brief i uporządkowanie oferty",
        body: "Zaczynam od rozmowy o Twoim gabinecie. Ustalamy listę zabiegów, cennik, informacje o specjalistach, godziny przyjęć i materiały do publikacji. Sprawdzam istniejącą stronę, jeśli ją masz, oraz ustalam, co pacjent powinien znaleźć przed kontaktem z recepcją."
      },
      {
        step: "02",
        title: "Ustalenie sposobu rejestracji",
        body: "Sprawdzam, jakiego systemu zapisów używasz i jakie możliwości połączenia udostępnia. Ustalamy, które zabiegi można rezerwować samodzielnie, a które wymagają kontaktu telefonicznego lub konsultacji. Na tej podstawie planuję przyciski i formularze."
      },
      {
        step: "03",
        title: "Projekt widoków w Figmie",
        body: "Przygotowuję makiety, zaczynając od telefonu. Pokazuję układ oferty, cennika, profili specjalistów i rejestracji. Masz dwie tury poprawek, a kodowanie rozpoczynam po zaakceptowaniu projektu. Pracujesz bezpośrednio ze mną, bez pośredników."
      },
      {
        step: "04",
        title: "Wdrożenie i testowanie",
        body: "Koduję stronę na WordPressie z własnym motywem i przygotowuję edycję treści. Podłączam rezerwację, konfiguruję formularz, optymalizuję zdjęcia oraz wdrażam uzgodnione elementy techniczne SEO. Po etapie udostępniam Ci wersję testową do sprawdzenia przed publikacją."
      },
      {
        step: "05",
        title: "Publikacja i szkolenie",
        body: "Uruchamiam stronę, sprawdzam działanie zapisów i podstawowe informacje o placówce. Jeśli zastępujemy starą witrynę, przygotowuję przekierowania 301 i planuję migrację z możliwie krótką przerwą. Pokazuję Ci online, jak edytować zabiegi i ceny. Po starcie zapewniam 60 dni gwarancji i bezpłatnych poprawek objętych jej zakresem."
      }
    ],
    notFor: [
      "Jeśli potrzebujesz systemu dokumentacji medycznej, kart pacjentów albo pełnego zarządzania placówką, nie zastąpię go stroną internetową ani nie będę pisał takiego oprogramowania w ramach tego zlecenia.",
      "Jeśli chcesz publikować fotografie pacjentów bez odpowiednich zgód lub przedstawiać efekty zabiegów jako gwarantowane, nie przygotuję strony opartej na takich materiałach i obietnicach.",
      "Jeśli zależy Ci wyłącznie na najniższej cenie i gotowym szablonie bez porządkowania oferty, rejestracji i testów, moja usługa prawdopodobnie nie będzie dla Ciebie odpowiednia."
    ]
  },
  {
    slug: "tworzenie-sklepow-internetowych-dla-marek-odziezowych",
    title: "Marki odzieżowe",
    keyword: "tworzenie sklepów internetowych dla marek odzieżowych",
    metaTitle: "Tworzenie sklepów internetowych dla marek odzieżowych",
    metaDescription: "Tworzę sklepy internetowe dla marek odzieżowych na WooCommerce. Rozmiary, kolory, stany magazynowe, Allegro i BaseLinker. Wdrożenie w 6-8 tygodni.",
    h1: "Tworzenie sklepów internetowych dla marek odzieżowych",
    lead: "Projektuję sklepy dla marek odzieżowych, w których klient bez zgadywania wybiera rozmiar i kolor, sprawdza dostępność i zamawia ubrania również na telefonie. Pracuję z Wrocławia, zdalnie z markami z całej Polski i z Niemiec.",
    intro: [
      "Sprzedajesz ubrania przez Instagram, Allegro albo własny sklep, ale klienci ciągle pytają o wymiary, dostępność kolorów i terminy wysyłki? Przy tworzeniu sklepów internetowych dla marek odzieżowych zaczynam od tego, co utrudnia zakupy i obsługę zamówień. Projektuję karty produktów z czytelnym wyborem rozmiaru, tabelą wymiarów i składem tkanin. Każdy wariant ma własny stan magazynowy, a klient widzi, co faktycznie może zamówić. Buduję sklepy na [WooCommerce](/uslugi/sklepy-internetowe-woocommerce), z własnym motywem i panelem, w którym samodzielnie zmienisz kolekcje, zdjęcia i opisy.",
      "W sklepie [LumiKids](/projekty/lumikids), który sprzedaje polską odzież dziecięcą i młodzieżową szytą w Turcji, poprawiałem między innymi wybór rozmiarów. Produkt wyświetlał się jako dostępny, chociaż wszystkie jego rozmiary miały zerowe stany. Przyczyną było odczytywanie dostępności produktu głównego zamiast poszczególnych wariantów. Zmieniłem tę logikę. Niedostępne rozmiary pozostały widoczne, ale są wyszarzone i przekreślone. Poprawiłem też wyszukiwarkę na telefonie oraz obsługę zamówień za pobraniem, których statusy cofała integracja z BaseLinkerem. Tak podchodzę do wdrożenia: sklep ma nie tylko dobrze wyglądać, ale też prawidłowo obsługiwać codzienną sprzedaż."
    ],
    pains: [
      {
        title: "Klient nie wie, który rozmiar wybrać",
        body: "Masz kilka fasonów, a każdy wypada trochę inaczej? Samo oznaczenie S, M czy L nie wystarczy, żeby ocenić wymiary ubrania. Projektuję karty produktów z tabelą rozmiarów, instrukcją mierzenia i miejscem na informację o kroju. Tabelę mogę przypisać do konkretnego produktu lub grupy ubrań, żeby klient nie musiał szukać wymiarów w wiadomościach na Instagramie."
      },
      {
        title: "Sklep pokazuje ubrania, których nie ma",
        body: "Klient wybiera bluzę, dodaje ją do koszyka, a później okazuje się, że jego rozmiar jest niedostępny. Taki błąd znalazłem w LumiKids. Konfiguruję warianty produktu tak, żeby dostępność wynikała ze stanu konkretnego rozmiaru i koloru, a nie tylko z ustawienia produktu głównego. Niedostępny wariant może pozostać widoczny, ale nie pozwala na zakup."
      },
      {
        title: "Allegro i sklep mają różne stany",
        body: "Ten sam komplet sprzedajesz na Allegro i we własnym sklepie. Jeśli systemy nie wymieniają poprawnie informacji, możesz przyjąć dwa zamówienia na ostatnią sztukę. Łączę WooCommerce z Allegro, również przez BaseLinker, i ustalam, skąd mają pochodzić stany, ceny oraz dane zamówień. Sprawdzam też, czy synchronizacja nie zmienia statusów w niewłaściwy sposób."
      },
      {
        title: "Zakupy na telefonie są niewygodne",
        body: "Klient trafia z Instagrama do sklepu, ale nie może wygodnie wyszukać produktu, otworzyć tabeli rozmiarów albo wybrać wariantu. W LumiKids wyszukiwarka mobilna ucinała pole wpisywania. Poprawiłem ją, żeby dało się normalnie szukać ubrań. Przy projektowaniu sprawdzam cały zakup na małym ekranie, od wejścia na kartę produktu do potwierdzenia zamówienia."
      }
    ],
    mustHave: [
      {
        title: "Rozmiary i kolory z rzeczywistymi stanami",
        body: "Konfiguruję warianty produktu osobno dla rozmiaru i koloru, z przypisanymi zdjęciami oraz stanem magazynowym każdego połączenia. Jeżeli czarna bluza w rozmiarze M jest wyprzedana, klient zobaczy tę informację, nawet gdy pozostałe rozmiary są dostępne. Sprawdzam również dodawanie produktów do koszyka. Komunikat „Dodano do koszyka” powinien pojawić się dopiero po rzeczywistym dodaniu wybranego wariantu, a nie po samym kliknięciu."
      },
      {
        title: "Tabela rozmiarów i skład tkanin",
        body: "Na karcie produktu umieszczam wymiary ubrania, sposób mierzenia, skład materiału i informacje o fasonie. Nie zakładam, że jedna tabela pasuje do sukienek, bluz i spodni. Jeżeli kolekcje różnią się krojem albo rozmiarówką, przygotowuję odpowiednie zestawy wymiarów. Klient może porównać je przed zakupem, bez szukania informacji w osobnej zakładce kontaktowej."
      },
      {
        title: "Strony kolekcji i rozmiarów",
        body: "Projektuję osobne strony kolekcji sezonowych, premier i grup produktów. W LumiKids przygotowałem architekturę kategorii dla dziewczynek, chłopców, typów ubrań i okazji, a także 12 stron rozmiarowych dla kompletów i spodni dziewczęcych w rozmiarach 134-164. Wynikało to z podpowiedzi Google dla konkretnych zapytań. Nie tworzę takich stron automatycznie dla całego katalogu, tylko tam, gdzie mają uzasadnienie w sposobie wyszukiwania ubrań."
      },
      {
        title: "Kategorie, które ułatwiają znalezienie ubrania",
        body: "Klient powinien łatwo przejść od kategorii do konkretnego modelu, rozmiaru i koloru. Układam kategorie, filtry i opisy wokół rzeczywistych grup produktów oraz fraz zakupowych. Dbam o unikalność opisów, adresy podstron, nagłówki i dane strukturalne produktów, czyli informacje o ofercie zapisane w formacie zrozumiałym dla wyszukiwarki. Przy wdrożeniu konfiguruję również mapę strony i Google Search Console."
      },
      {
        title: "Płatności, dostawy i wspólne zamówienia",
        body: "Podłączam uzgodnione metody płatności, na przykład Przelewy24 i BLIK, oraz dostawę przez InPost z wyborem Paczkomatu. Jeśli sprzedajesz również na Allegro, konfiguruję odpowiednią integrację z systemem obsługi zamówień. Sprawdzam cały proces na zamówieniach testowych, w tym przekazywanie informacji o płatności, wybranej dostawie i aktualizację dostępności produktów."
      },
      {
        title: "Szybki sklep i pomiar zakupów",
        body: "Zdjęcia ubrań są ważne, ale nie powinny blokować ładowania strony. Optymalizuję obrazy, kod i działanie sklepu na telefonie. Przed oddaniem celuję w wynik Lighthouse 90+ na urządzeniach mobilnych i LCP poniżej 2,5 sekundy, czyli szybkie wyświetlenie głównej zawartości strony. Konfiguruję też GA4, które po uzyskaniu zgody na cookies może rejestrować oglądanie produktów, dodawanie do koszyka i zakupy."
      }
    ],
    stack: [
      {
        label: "WooCommerce",
        body: "Buduję sklep z ubraniami WooCommerce na WordPressie, z własnym motywem bez Elementora, Divi i innych kreatorów. Panel edycji dopasowuję do kolekcji, produktów i treści, które będziesz zmieniać. Do edycji sekcji wykorzystuję ACF. Przy bardziej rozbudowanym katalogu lub sprzedaży na kilka rynków mogę rozważyć architekturę headless z Next.js, czyli osobny interfejs sklepu połączony z systemem obsługującym dane."
      },
      {
        label: "Allegro",
        body: "Łączę sklep z Allegro bezpośrednio albo przez BaseLinker, zależnie od Twojego sposobu sprzedaży. Ustalam, który system zarządza stanami, cenami, ofertami i zamówieniami. Konfiguruję synchronizację w zakresie obsługiwanym przez wybrane rozwiązanie i sprawdzam jej działanie na konkretnych wariantach produktów, żeby dane nie nadpisywały się w niewłaściwym kierunku."
      },
      {
        label: "InPost",
        body: "Konfiguruję dostawę do Paczkomatów oraz przekazywanie wybranego punktu odbioru do zamówienia. Klient może wskazać dogodną lokalizację podczas zakupów, a Ty otrzymujesz dane potrzebne do przygotowania przesyłki. Przed uruchomieniem testuję wybór punktu i zapis informacji o dostawie."
      },
      {
        label: "Przelewy24",
        body: "Podłączam bramkę płatności umożliwiającą szybkie przelewy i BLIK. Konfiguruję przekazywanie informacji o opłaceniu zamówienia do WooCommerce i sprawdzam zachowanie sklepu przy różnych wynikach płatności. Dzięki temu obsługa zamówień nie musi opierać się wyłącznie na ręcznym sprawdzaniu wpłat."
      }
    ],
    pricing: {
      time: "6-8 tygodni",
      note: "Koszt zależy przede wszystkim od liczby wariantów produktów i szablonów stron, integracji z systemami sprzedaży oraz zakresu migracji danych ze starego sklepu. Po rozmowie i briefie przygotowuję wycenę z zakresem prac oraz terminem."
    },
    faq: [
      {
        q: "Ile będzie kosztować sklep dla mojej marki odzieżowej?",
        a: "Wyceniam projekt po poznaniu katalogu i zakresu prac. Najwięcej zależy od liczby wariantów rozmiarów i kolorów, szablonów stron, integracji z Allegro lub BaseLinkerem oraz ewentualnej migracji danych. Po krótkiej rozmowie i briefie otrzymasz wycenę z zakresem i terminem."
      },
      {
        q: "Ile potrwa przygotowanie mojego sklepu odzieżowego?",
        a: "Mniejszy sklep WooCommerce zwykle przygotowuję w 6-8 tygodni. Przy większym katalogu, funkcjach B2B, wersjach językowych i migracji termin może wynosić 10-14 tygodni. Konkretny harmonogram ustalam po sprawdzeniu zakresu prac i dostępności materiałów."
      },
      {
        q: "Czy przeniesiesz mój sklep z Shopera albo Shopify?",
        a: "Tak, po sprawdzeniu, jakie dane możesz wyeksportować z obecnej platformy. Ustalam sposób przeniesienia produktów, wariantów, kategorii i pozostałych danych objętych projektem. Dla zmienionych adresów przygotowuję przekierowania 301. Planuję migrację tak, żeby przerwa była jak najkrótsza, ale nie obiecuję zachowania dotychczasowych pozycji w Google."
      },
      {
        q: "Czy mój sklep może synchronizować stany z Allegro?",
        a: "Tak, jeśli wybrane rozwiązanie obsługuje strukturę Twoich ofert i wariantów. Mogę połączyć WooCommerce z Allegro przez BaseLinker. Najpierw ustalam, który system jest głównym źródłem stanów, a następnie testuję synchronizację rozmiarów, kolorów i zamówień."
      },
      {
        q: "Kto wprowadzi produkty do mojego sklepu?",
        a: "Przed rozpoczęciem ustalamy liczbę produktów objętych wdrożeniem. Mogę przygotować szablon karty produktu, zaimportować uporządkowane dane i skonfigurować panel do samodzielnego dodawania kolejnych modeli. Przy większym katalogu planuję import zamiast ręcznego przepisywania każdej pozycji."
      },
      {
        q: "Czy przygotujesz zdjęcia produktów?",
        a: "Nie wykonuję sesji fotograficznych, ale mogę wskazać potrzebne ujęcia, proporcje i formaty plików. Otrzymane zdjęcia przygotuję do wykorzystania w sklepie, zoptymalizuję i przypiszę do odpowiednich produktów oraz wariantów kolorystycznych."
      },
      {
        q: "Jakie stałe koszty będzie miał mój sklep?",
        a: "Musisz uwzględnić domenę, hosting, opłaty operatorów płatności i dostaw oraz ewentualne płatne rozszerzenia. Pomogę dobrać hosting, na przykład Hostinger albo cyber_folks. Przed uruchomieniem wskażę, które elementy będą wymagały odnawiania lub regularnych opłat. Po 60 dniach gwarancji możesz też zdecydować się na opcjonalną opiekę miesięczną bez umowy na rok."
      },
      {
        q: "Czy wdrożysz obsługę zwrotów w moim sklepie?",
        a: "Tak, mogę przygotować formularz zgłoszenia, miejsce na procedurę zwrotu, dokument do pobrania i odpowiednie powiadomienia. Treść regulaminu i dokumentów prawnych przekazujesz mi po samodzielnym zatwierdzeniu albo konsultacji z prawnikiem."
      },
      {
        q: "Czy sklep poradzi sobie z większym ruchem podczas premiery?",
        a: "Projektuję i testuję sklep również pod kątem wydajności na telefonie. Przed oddaniem celuję w Lighthouse 90+ i LCP poniżej 2,5 sekundy. Wydajność podczas konkretnej premiery zależy też od hostingu, liczby użytkowników i obciążenia systemów zewnętrznych, dlatego dobór zasobów ustalam do planowanego scenariusza."
      },
      {
        q: "Czy WooCommerce nadaje się dla małej marki odzieżowej?",
        a: "Tak. WooCommerce obsługuje produkty z wariantami, kolekcje, kupony, płatności, dostawy i zamówienia. Polecam go szczególnie markom, które chcą mieć własny wygląd sklepu, kontrolę nad katalogiem i możliwość rozwijania funkcji bez uzależnienia od jednego zamkniętego dostawcy."
      },
      {
        q: "Jak ograniczyć zwroty w sklepie z ubraniami?",
        a: "Warto zacząć od usunięcia niejasności przed zakupem. Przygotowuję miejsce na dokładną tabelę wymiarów, instrukcję mierzenia, skład tkaniny, opis fasonu i informację o rozmiarze prezentowanym na modelce. Dbam też o zgodność zdjęć z wybranym kolorem produktu. Nie obiecuję konkretnego spadku liczby zwrotów."
      },
      {
        q: "Czy sklep może obsługiwać przedsprzedaż i dropy kolekcji?",
        a: "Tak. Mogę przygotować strony zapowiedzi kolekcji, daty premier, produkty w przedsprzedaży oraz powiadomienia o dostępności. Ustalam również, jak sklep ma obsługiwać zamówienia zawierające jednocześnie produkty dostępne i przedsprzedażowe, żeby klient znał zasady oraz termin wysyłki przed zakupem."
      },
      {
        q: "Czy mogę sprzedawać jednocześnie w sklepie i na Allegro?",
        a: "Tak. Mogę skonfigurować WooCommerce do sprzedaży równoległej z Allegro, bezpośrednio lub przez BaseLinker. W LumiKids oba kanały działają równolegle. Przy Twoim wdrożeniu ustalam źródło danych o stanach, cenach, produktach i zamówieniach oraz sprawdzam poprawność ich wymiany."
      },
      {
        q: "Jak pokazywać promocje zgodnie z dyrektywą Omnibus?",
        a: "Przy komunikowaniu obniżki przygotowuję miejsce na najniższą cenę produktu z 30 dni przed jej wprowadzeniem. Uwzględniam odpowiednią prezentację informacji na karcie produktu i w pozostałych uzgodnionych miejscach sklepu. Ostateczne komunikaty i dokumenty prawne przekazujesz mi po samodzielnym zatwierdzeniu albo konsultacji z prawnikiem."
      }
    ],
    cta: "Opisz swoją markę, kolekcje i kanały sprzedaży, a przygotuję wycenę Twojego sklepu odzieżowego.",
    deliverables: [
      {
        label: "Gotowy sklep WooCommerce",
        body: "Wdrażam responsywny sklep z własnym motywem, katalogiem, koszykiem, zakupem bez rejestracji, kontem klienta i wiadomościami transakcyjnymi. Otrzymujesz panel do edycji produktów, kolekcji i uzgodnionych treści, bez konieczności angażowania programisty do każdej zmiany zdjęcia czy opisu."
      },
      {
        label: "Katalog i warianty kolekcji",
        body: "Konfiguruję rozmiary, kolory, stany magazynowe, tabele wymiarów, skład tkanin i filtry produktów. Przygotowuję uzgodnione szablony kart produktów oraz stron kolekcji. Jeśli przenosisz sklep, sprawdzam dane do importu, odwzorowuję warianty i przygotowuję przekierowania 301 dla zmienionych adresów."
      },
      {
        label: "Płatności i wysyłka",
        body: "Podłączam uzgodnione metody płatności i dostawy, konfiguruję zasady wysyłki i testuję przechodzenie zamówień przez sklep. Jeśli korzystasz z Allegro lub BaseLinkera, przygotowuję również uzgodnione połączenie i sprawdzam przepływ stanów oraz danych zamówień."
      },
      {
        label: "Obsługa zwrotów",
        body: "Przygotowuję miejsce na zasady zwrotów, formularz zgłoszenia, dokument do pobrania i powiadomienie potwierdzające przyjęcie zgłoszenia. Układ interfejsu dopasowuję do ustalonej procedury. Regulamin i pozostałe dokumenty prawne dostarczasz po własnym zatwierdzeniu lub konsultacji z prawnikiem."
      },
      {
        label: "Testy, uruchomienie i szkolenie",
        body: "Przeprowadzam testowe zakupy na telefonie i komputerze, sprawdzam warianty, płatności, dostawy, wydajność i podstawy technicznego SEO. Konfiguruję pomiar GA4 z uwzględnieniem zgody na cookies oraz szkolę Cię online z obsługi sklepu. Po uruchomieniu masz 60 dni gwarancji i bezpłatnych poprawek, a późniejsza opieka jest opcjonalna."
      }
    ],
    headings: {
      pains: "Co nie działa w sklepach marek odzieżowych",
      mustHave: "Czego wymaga sklep marki odzieżowej",
      cases: "Sklepy dla marek odzieżowych, które zrobiłem",
      stack: "Jak tworzę sklepy dla marek odzieżowych",
      pricing: "Ile kosztuje sklep internetowy dla marki odzieżowej",
      faq: "Tworzenie sklepów dla marek odzieżowych: pytania"
    },
    process: [
      {
        step: "01",
        title: "Brief i poznanie kolekcji",
        body: "Zaczynam od rozmowy o Twojej marce, produktach i obecnych kanałach sprzedaży. Sprawdzam, ile masz modeli, jak wyglądają warianty rozmiarów i kolorów oraz gdzie prowadzisz magazyn. Pytam o Allegro, BaseLinkera, częstotliwość premier i materiały produktowe. Jeśli masz już sklep, analizuję możliwość przeniesienia katalogu, zamówień i adresów. Na tej podstawie ustalam zakres oraz termin wdrożenia."
      },
      {
        step: "02",
        title: "Architektura katalogu",
        body: "Układam strukturę kategorii, kolekcji, filtrów i kart produktów. Sprawdzam, jakie podstrony odpowiadają konkretnym typom ubrań, okazjom i rozmiarom. Ustalam również sposób prezentacji tabel wymiarów, stanów magazynowych oraz informacji o materiale. Jeżeli przenosisz sklep, przygotowuję mapowanie dotychczasowych adresów i plan przekierowań 301."
      },
      {
        step: "03",
        title: "Projekt wyglądu sklepu",
        body: "Przygotowuję makiety w Figmie, zaczynając od najważniejszych ekranów mobilnych. Projektuję stronę główną, listy produktów, karty ubrań, koszyk i proces zamówienia. Pokazuję, jak klient wybierze wariant, otworzy tabelę rozmiarów i sprawdzi dostępność. Przewiduję dwie tury poprawek. Po zaakceptowaniu projektu przechodzę do kodowania."
      },
      {
        step: "04",
        title: "Wdrożenie i integracje",
        body: "Koduję własny motyw WordPress, konfiguruję WooCommerce, warianty, płatności i dostawy. Podłączam uzgodnione integracje z Allegro lub BaseLinkerem. Testuję stany każdego wariantu i reakcję koszyka na niedostępny produkt. Przygotowuję dane strukturalne, techniczne elementy SEO i ustawienia panelu, abyś mógł samodzielnie zarządzać kolekcjami."
      },
      {
        step: "05",
        title: "Testy, start i pomiar",
        body: "Przechodzę pełną ścieżkę zakupu na telefonie i komputerze. Sprawdzam wyszukiwarkę, filtry, warianty, wiadomości o zamówieniach oraz synchronizację danych. Mierzę wydajność i konfiguruję GA4 uruchamiane po zgodzie użytkownika. Po każdym etapie udostępniam wersję testową. Przed startem ustalam sposób uruchomienia sklepu, a na koniec prowadzę szkolenie online z obsługi produktów i zamówień."
      }
    ],
    notFor: [
      "Jeśli oczekujesz ręcznego wprowadzenia kilku tysięcy produktów bez przygotowanych danych, najpierw potrzebujemy pliku do importu albo integracji, bo ręczne przepisywanie całego katalogu nie jest rozsądnym sposobem wdrożenia.",
      "Jeśli nie masz zdjęć produktów i nie planujesz ich przygotować, nie wykonam za Ciebie sesji fotograficznej, ale mogę określić potrzebne kadry, formaty i sposób prezentacji ubrań.",
      "Jeśli sprzedajesz wyłącznie na Allegro i nie planujesz rozwijać własnej marki ani niezależnego kanału sprzedaży, budowa osobnego sklepu może nie mieć teraz uzasadnienia."
    ]
  },
  {
    slug: "tworzenie-stron-dla-producentow-mebli",
    title: "Producenci mebli",
    keyword: "tworzenie stron dla producentów mebli",
    metaTitle: "Tworzenie stron dla producentów mebli: katalog B2B",
    metaDescription: "Tworzę strony dla producentów mebli z katalogiem online, filtrami, formularzem wyceny i strefą B2B. Uporządkuję produkty i przygotuję import danych.",
    h1: "Tworzenie stron dla producentów mebli",
    lead: "Projektuję strony dla producentów mebli, stolarni i dostawców akcesoriów, na których klient sprawdzi wymiary, porówna materiały i prześle informacje potrzebne do wyceny. Pracuję z Wrocławia, zdalnie z firmami z całej Polski i z Niemiec.",
    intro: [
      "Jeśli Twoja oferta mieści się dziś w kilku katalogach PDF, handlowiec pewnie regularnie odpowiada na te same pytania: jakie są dostępne wymiary, czym różnią się wykończenia i gdzie znaleźć rysunek techniczny. Przy tworzeniu stron dla producentów mebli zamieniam rozproszone informacje w katalog mebli online. Projektuję karty produktów, filtry po materiale i wymiarze oraz formularze, które zbierają konkretne dane zamiast samego numeru telefonu. Oddzielam też ścieżkę klienta detalicznego od katalogu B2B dla salonów, architektów i dystrybutorów. Jeśli produkty mają stałe ceny i można je zamówić bez indywidualnych ustaleń, mogę wdrożyć sprzedaż przez [WooCommerce](/uslugi/sklepy-internetowe-woocommerce).",
      "Znam tę branżę również z własnych projektów. Prowadzę Mebloweporady.pl, gdzie opublikowałem ponad 400 poradników o meblach i wnętrzach oraz przygotowałem siedem kalkulatorów w JavaScripcie. W 2023 roku przygotowałem na WordPressie [serwis Multikon](/projekty/multikon), producenta akcesoriów meblowych, nóg i stelaży krzeseł. W tym samym roku powstała moja [realizacja Stys-Glass](/projekty/stys-glass) dla firmy zajmującej się hartowaniem szkła, balustradami i lustrami na wymiar. Przy takiej ofercie samo zdjęcie nie wystarcza, ponieważ do zapytania potrzebne są wymiary. Te doświadczenia wykorzystuję, gdy projektuję stronę internetową dla producenta mebli, który chce uporządkować ofertę i sposób obsługi zapytań."
    ],
    pains: [
      {
        title: "Klient nie znajduje produktu w katalogu",
        body: "Masz kolekcje rozpisane w PDF-ach, a klient musi przewijać kolejne strony, żeby znaleźć odpowiedni model. Nie może szybko sprawdzić, które produkty występują w danym materiale albo pasują do potrzebnych wymiarów. Projektuję katalog z czytelnymi kategoriami i filtrami opartymi na rzeczywistych parametrach. Klient porównuje dostępne warianty bez otwierania kilku dokumentów, a handlowiec może odsyłać go bezpośrednio do właściwej karty produktu."
      },
      {
        title: "Zapytania przychodzą bez wymiarów i materiałów",
        body: "Wiadomość „proszę o wycenę szafy” nie wystarczy, żeby ocenić zakres pracy. Trzeba dopytać o szerokość, wysokość, głębokość, wykończenie i miejsce realizacji. Przygotowuję formularz wyceny mebli na wymiar z polami dobranymi do Twojej oferty. Klient może podać wymiary, wybrać materiał i dołączyć zdjęcie pomieszczenia lub szkic. Dzięki temu już pierwsza wiadomość zawiera informacje potrzebne do rozpoczęcia rozmowy o wycenie."
      },
      {
        title: "Handlowiec obsługuje wszystkich w ten sam sposób",
        body: "Klient detaliczny szuka zdjęć, kolorów i możliwości zamówienia. Architekt potrzebuje dokładnych wymiarów oraz modeli do projektu, a dystrybutor chce pobrać dokumentację i sprawdzić warunki współpracy. Jeśli wszyscy trafiają do tego samego formularza, część informacji trzeba przekazywać osobno. Rozdzielam te ścieżki i w razie potrzeby wdrażam strefę B2B, w której zatwierdzony kontrahent zobaczy ceny lub pobierze pliki po zalogowaniu."
      },
      {
        title: "Każda aktualizacja katalogu wymaga przepisywania danych",
        body: "Zmieniasz oznaczenie materiału albo dodajesz wariant i musisz poprawić arkusz, PDF oraz stronę. Łatwo wtedy o niezgodne nazwy lub nieaktualne parametry. Najpierw sprawdzam, gdzie przechowujesz dane produktów i czy można je uporządkować w jednym źródle. Następnie przygotowuję import z arkusza zamiast ręcznego wpisywania każdej pozycji. Jeśli korzystasz z systemu do zarządzania produktami lub firmą, sprawdzam również możliwości integracji."
      }
    ],
    mustHave: [
      {
        title: "Katalog z filtrami po materiale i wymiarze",
        body: "Projektuję katalog tak, żeby klient mógł zawęzić ofertę według cech, które naprawdę wpływają na jego wybór. Dla mebli mogą to być wymiary, materiał, wykończenie, kolekcja lub zastosowanie. Dla producenta nóg i stelaży ważniejsze mogą być parametry techniczne elementów. Filtry ustalam na podstawie Twoich danych, żeby nie tworzyć opcji, za którymi nie stoją konkretne produkty."
      },
      {
        title: "Karta produktu z kompletem parametrów",
        body: "Na jednej karcie umieszczam zdjęcia, wymiary, materiały, wykończenia, dostępne warianty i informacje o zastosowaniu. Dodaję też pliki do pobrania, na przykład kartę techniczną PDF, rysunek DWG lub model produktu, jeśli dysponujesz takimi materiałami. Klient nie musi szukać dokumentacji w osobnym katalogu ani pisać do handlowca z pytaniem o podstawowe dane."
      },
      {
        title: "Formularz wyceny dopasowany do produktu",
        body: "Strona dla stolarni potrzebuje innego formularza niż katalog gotowych krzeseł. Przy zabudowach na wymiar przygotowuję pola na szerokość, wysokość, głębokość, materiał, miejscowość oraz możliwość dodania zdjęcia lub szkicu. Przy produktach katalogowych mogę wdrożyć listę kilku pozycji z ilościami, wysyłaną jako jedno zapytanie. Nie zastępuje to pomiaru, ale pozwala wcześniej zebrać informacje potrzebne handlowcowi."
      },
      {
        title: "Osobna ścieżka dla kontrahentów B2B",
        body: "Przygotowuję część strony przeznaczoną dla salonów, architektów i dystrybutorów. Może zawierać katalogi, dokumentację techniczną, zasady współpracy i formularz zgłoszenia dostępu. Jeśli Twój model sprzedaży tego wymaga, wdrażam logowanie oraz ograniczam widoczność cen lub wybranych plików do zatwierdzonych kontrahentów. Nie musisz przy tym ukrywać całej oferty przed klientem detalicznym."
      },
      {
        title: "Wersje językowe dla Polski i Niemiec",
        body: "Przygotowuję osobne adresy, treści i metadane dla polskiej oraz niemieckiej wersji katalogu. Uwzględniam również tłumaczenia kategorii, parametrów produktów, formularzy i komunikatów. Możesz prezentować ofertę właściwą dla danego rynku bez zakładania dwóch niezależnych stron. Strukturę edycji planuję tak, żeby nowe produkty można było uzupełniać w obu językach."
      },
      {
        title: "Szybkie zdjęcia i uporządkowane dane dla wyszukiwarki",
        body: "Duże fotografie mebli nie muszą oznaczać powolnego katalogu. Dobieram formaty, rozmiary i sposób ładowania zdjęć, a przed oddaniem strony sprawdzam Lighthouse z celem 90+ punktów na telefonie i LCP poniżej 2,5 sekundy. LCP określa czas wyświetlenia największego elementu widocznej części strony. Przygotowuję także dane strukturalne produktów, mapę strony i Google Search Console. Analitykę GA4 uruchamiam po uzyskaniu zgody na cookies."
      }
    ],
    stack: [
      {
        label: "WooCommerce",
        body: "Wykorzystuję WooCommerce na WordPressie, gdy potrzebujesz katalogu z wariantami, kontami odbiorców lub sprzedaży produktów o ustalonych cenach. Mogę rozdzielić ofertę detaliczną od warunków B2B. Przygotowuję własny motyw WordPress z edycją przez ACF, bez gotowych kreatorów stron."
      },
      {
        label: "PIM i ERP",
        body: "Jeśli dane produktów przechowujesz w systemie PIM, czyli narzędziu do zarządzania informacjami produktowymi, albo ERP, czyli systemie zarządzania firmą, sprawdzam możliwości ich wykorzystania. Mogę też przygotować import z uporządkowanego arkusza. Chodzi o to, żeby nie przepisywać tych samych parametrów do każdej karty produktu."
      },
      {
        label: "Next.js",
        body: "Wybieram Next.js, gdy katalog potrzebuje indywidualnej logiki, rozbudowanych filtrów, konfiguratora wyceny albo własnego panelu administracyjnego. W projekcie Galabau Darius dla klienta z Niemiec przygotowałem w tej technologii konfigurator ogrodzeń, który oblicza cenę na żywo na podstawie wybranych parametrów. Podobny mechanizm można zaplanować dla mebli, jeśli wycena opiera się na stałych regułach."
      },
      {
        label: "PDF i DWG",
        body: "Organizuję dokumentację techniczną przy odpowiednich produktach i wariantach. Karta PDF może zawierać wymiary oraz materiały, a plik DWG rysunek potrzebny projektantowi. Zamiast osobnej listy nieopisanych dokumentów przygotowuję sekcję pobierania z czytelnymi nazwami plików."
      }
    ],
    pricing: {
      time: "6-8 tygodni",
      note: "Typowy czas realizacji mniejszego wdrożenia to 6-8 tygodni. Koszt ustalam na podstawie liczby produktów i wariantów, stanu danych do importu, złożoności filtrów, logowania kontrahentów oraz liczby wersji językowych. Po rozmowie i briefie przygotuję wycenę z określonym zakresem i terminem."
    },
    faq: [
      {
        q: "Ile kosztuje stworzenie strony dla producenta mebli?",
        a: "Zależy to przede wszystkim od liczby produktów i wariantów, sposobu importowania danych, filtrów, strefy B2B oraz wersji językowych. Inaczej wycenię prosty katalog kolekcji, a inaczej serwis z logowaniem kontrahentów i integracją z systemem firmowym. Po krótkiej rozmowie i briefie przygotuję konkretną wycenę z zakresem prac."
      },
      {
        q: "Ile trwa przygotowanie katalogu mebli online?",
        a: "Mniejsze wdrożenie o zakresie zbliżonym do sklepu WooCommerce zajmuje zwykle 6-8 tygodni. Jeśli potrzebujesz rozbudowanej strefy B2B, kilku języków lub migracji, harmonogram ustalę po sprawdzeniu zakresu. Na termin wpływa również kompletność danych produktowych."
      },
      {
        q: "Czy możesz pobierać produkty z mojej bazy danych?",
        a: "Tak, jeśli źródło danych pozwala na import lub integrację. Mogę przygotować pobieranie produktów z uporządkowanego arkusza albo sprawdzić możliwości połączenia z używanym przez Ciebie systemem PIM lub ERP. Najpierw analizuję format danych, dostępne pola i sposób aktualizacji."
      },
      {
        q: "Czy potrzebuję sklepu internetowego, czy wystarczy formularz wyceny?",
        a: "Sklep proponuję, gdy klient może wybrać wariant, poznać ostateczną cenę i samodzielnie złożyć zamówienie. Jeśli produkujesz meble na wymiar albo warunki ustalane są indywidualnie, lepszym rozwiązaniem może być katalog z formularzem wyceny. Możesz też połączyć oba modele na jednej stronie."
      },
      {
        q: "Czy przygotujesz polską i niemiecką wersję strony?",
        a: "Tak. Przygotuję osobne adresy, treści, metadane i strukturę kategorii dla Polski oraz Niemiec. Uwzględnię formularze i informacje dotyczące obsługi klientów na poszczególnych rynkach. Katalog będzie można aktualizować bez prowadzenia dwóch niezależnych serwisów."
      },
      {
        q: "Czy wykonujesz zdjęcia produktowe mebli?",
        a: "Nie prowadzę sesji fotograficznych. Mogę natomiast wskazać, jakich ujęć i proporcji potrzebuje katalog, a następnie przygotować dostarczone zdjęcia do publikacji. Zajmę się ich optymalizacją, żeby duże fotografie nie obciążały niepotrzebnie strony."
      },
      {
        q: "Czy będę mógł samodzielnie dodawać produkty?",
        a: "Tak. Mogę przygotować edycję produktów w panelu WordPress, import z arkusza albo aktualizację przez uzgodnioną integrację. Dobiorę sposób do liczby produktów i tego, gdzie przechowujesz dane. Po wdrożeniu pokażę Ci podczas szkolenia, jak wprowadzać zmiany."
      },
      {
        q: "Czy podczas zmiany strony zachowasz obecne adresy produktów?",
        a: "Jeśli nowa struktura katalogu na to pozwala, zachowam dotychczasowe adresy. W pozostałych przypadkach przygotuję przekierowania 301, które prowadzą ze starych adresów do nowych. Skonfiguruję też Google Search Console. Nie mogę zagwarantować zachowania dotychczasowych pozycji w Google."
      },
      {
        q: "Jaki hosting wybrać dla katalogu producenta mebli?",
        a: "Dobiorę go do technologii, liczby produktów oraz ilości zdjęć i dokumentów. Dla WordPressa mogę rozważyć hosting w Hostinger lub cyber_folks. Przy projekcie w Next.js mogę wykorzystać Vercel albo własny serwer VPS. Decyzję podejmuję po sprawdzeniu wymagań strony."
      },
      {
        q: "Czy galeria zdjęć wystarczy na stronie producenta mebli?",
        a: "Sama galeria pokazuje wygląd produktów, ale nie odpowiada na pytania o wymiary, materiały, warianty i sposób zamówienia. Dlatego łączę zdjęcia z opisami i danymi technicznymi. Przy stronie dla stolarni mogę dodatkowo przygotować opisy realizacji z informacją o zastosowanych materiałach i zakresie wykonanych prac."
      },
      {
        q: "Czy warto pokazywać ceny mebli na wymiar?",
        a: "Jeśli cena zależy od wymiarów, materiałów, wyposażenia i montażu, jedna kwota może nie oddawać rzeczywistego kosztu realizacji. Mogę przygotować formularz zbierający parametry albo konfigurator, który oblicza wycenę według ustalonych reguł. Sposób prezentowania cen dobiorę do Twojego modelu sprzedaży."
      },
      {
        q: "Jakie pola powinien zawierać formularz wyceny mebli na wymiar?",
        a: "Zazwyczaj warto zebrać rodzaj zabudowy, wymiary, preferowane materiały, miejscowość i oczekiwany termin. Klient powinien móc dołączyć zdjęcie pomieszczenia, szkic lub rzut. Ostateczny zestaw pól ustalę na podstawie tego, jakich informacji potrzebujesz do wstępnej oceny zlecenia."
      },
      {
        q: "Czy producent mebli potrzebuje osobnej strefy B2B?",
        a: "Nie zawsze. Jeśli architekci, salony i dystrybutorzy potrzebują przede wszystkim dokumentacji, wystarczy czasem osobna część strony z katalogami i zasadami współpracy. Jeśli chcesz udostępniać kontrahentom indywidualne materiały lub ceny, mogę wdrożyć logowanie i odpowiednie uprawnienia dostępu."
      },
      {
        q: "Czy duża liczba zdjęć spowolni katalog mebli?",
        a: "Nie musi. Przygotowuję zdjęcia w odpowiednich rozmiarach i formatach oraz ustawiam ich ładowanie w zależności od miejsca na stronie. Przed oddaniem projektu sprawdzam wydajność na telefonie w Lighthouse, dążąc do wyniku 90+ i LCP poniżej 2,5 sekundy. To cele optymalizacyjne, które weryfikuję pomiarami."
      }
    ],
    cta: "Prześlij mi katalog lub brief, a przygotuję zakres i wycenę Twojej strony dla producenta mebli.",
    deliverables: [
      {
        label: "Katalog kolekcji",
        body: "Przygotuję strukturę kategorii, kolekcji i filtrów odpowiadającą Twojej ofercie. Ustalę, które parametry mają być widoczne na liście produktów, a które dopiero na szczegółowej karcie. Zadbam o wygodne przeglądanie katalogu na telefonie i komputerze."
      },
      {
        label: "Karta produktu",
        body: "Zaprojektuję szablon z galerią, wymiarami, materiałami, wariantami wykończenia i dokumentacją do pobrania. Dodam właściwy sposób kontaktu lub zapytania o produkt. Przygotuję też strukturę danych produktu dla wyszukiwarki."
      },
      {
        label: "Strefa dla partnerów",
        body: "W zależności od potrzeb wdrożę osobną ścieżkę B2B lub część serwisu dostępną po zalogowaniu. Mogę ograniczyć dostęp do cen, plików technicznych i materiałów przeznaczonych dla zatwierdzonych kontrahentów."
      },
      {
        label: "Zapytania handlowe",
        body: "Przygotuję formularze zbierające wymiary, materiały, ilości i załączniki. Jeśli obsługujesz różne kolekcje lub regiony, zaplanuję kierowanie wiadomości do odpowiednich osób według uzgodnionych zasad."
      },
      {
        label: "Import danych",
        body: "Ustalimy strukturę pól, przygotuję import z arkusza lub obsługiwanego źródła danych i sprawdzę poprawność przypisania parametrów. Wskażę rekordy wymagające korekty. Pokażę Ci również, jak aktualizować ofertę po uruchomieniu strony."
      }
    ],
    headings: {
      pains: "Co nie działa na stronach producentów mebli",
      mustHave: "Czego wymaga strona producenta mebli",
      cases: "Strony dla producentów mebli, które zrobiłem",
      stack: "Jak tworzę strony dla producentów mebli",
      pricing: "Ile kosztuje strona dla producenta mebli",
      faq: "Tworzenie stron dla producentów mebli: pytania"
    },
    process: [
      {
        step: "01",
        title: "Brief i przegląd danych produktowych",
        body: "Zaczynam od rozmowy o Twojej ofercie i sposobie sprzedaży. Sprawdzam obecne PDF-y, arkusze, zdjęcia, warianty oraz dokumentację techniczną. Ustalam, czego potrzebują klienci detaliczni, handlowcy i partnerzy B2B. Na tej podstawie przygotowuję zakres prac oraz wycenę, zamiast zakładać, że każdemu producentowi wystarczy taki sam katalog."
      },
      {
        step: "02",
        title: "Struktura katalogu i ścieżki klientów",
        body: "Ustalam podział na kolekcje, kategorie i warianty oraz projektuję filtry wynikające z dostępnych danych. Rozpisuję osobne ścieżki dla odbiorców detalicznych i kontrahentów. Określam też, kiedy użytkownik powinien zobaczyć formularz, listę do wyceny, przycisk pobrania dokumentacji albo możliwość zakupu."
      },
      {
        step: "03",
        title: "Projekt wyglądu i kart produktów",
        body: "Przygotowuję makiety w Figmie, w tym widok kategorii, karty produktu, formularza i najważniejszych sekcji strony. Pokazuję, jak będą prezentowane wymiary, materiały, wykończenia i pliki. Masz dwie tury poprawek, a kodowanie rozpoczynam po akceptacji projektu. Dzięki temu możesz wcześniej sprawdzić, czy układ odpowiada temu, jak Twoi klienci szukają produktów."
      },
      {
        step: "04",
        title: "Wdrożenie katalogu i import danych",
        body: "Buduję zaakceptowane widoki, przygotowuję pola produktów, filtry, formularze i uzgodnioną strefę B2B. Importuję dane z przygotowanego źródła, konfiguruję wersje językowe i sprawdzam działanie poszczególnych wariantów. Po etapach udostępniam link do wersji testowej, na której możesz sprawdzać postępy i zgłaszać uwagi."
      },
      {
        step: "05",
        title: "Testy, uruchomienie i szkolenie",
        body: "Sprawdzam katalog na telefonie i komputerze, działanie filtrów, formularzy, logowania i importu danych. Testuję wydajność, konfiguruję elementy techniczne SEO, a przy migracji przygotowuję przekierowania 301. Po uruchomieniu przeprowadzam szkolenie online z edycji produktów i treści. Otrzymujesz 60 dni gwarancji i bezpłatnych poprawek, a później możesz wybrać opcjonalną opiekę."
      }
    ],
    notFor: [
      "Nie masz jeszcze zdjęć, nazw produktów ani podstawowych parametrów i oczekujesz, że kompletny katalog powstanie bez dostarczenia danych.",
      "Potrzebujesz rozbudowanego systemu B2B z indywidualnymi rabatami, kontami kontrahentów i integracjami, ale oczekujesz wdrożenia w dwa tygodnie.",
      "Chcesz przenieść zawartość katalogów PDF jeden do jednego, bez uporządkowania wymiarów, materiałów i wariantów potrzebnych do wyszukiwania produktów."
    ]
  },
  {
    slug: "tworzenie-stron-dla-hoteli-i-pensjonatow",
    title: "Hotele i pensjonaty",
    keyword: "tworzenie stron dla hoteli i pensjonatów",
    metaTitle: "Tworzenie stron dla hoteli i pensjonatów: rezerwacje",
    metaDescription: "Tworzenie stron dla hoteli i pensjonatów z integracją rezerwacji online, szybką galerią pokoi i wygodną edycją ofert. WordPress, realizacja 5-8 tygodni.",
    h1: "Tworzenie stron dla hoteli i pensjonatów",
    lead: "Projektuję strony dla hoteli, pensjonatów i apartamentów, na których gość sprawdzi pokoje, wybierze termin i przejdzie do rezerwacji bezpośredniej. Pracuję z Wrocławia, zdalnie z obiektami z całej Polski i z Niemiec.",
    intro: [
      "Gość znalazł Twój pensjonat na Booking.com, ale przed rezerwacją sprawdza jego nazwę w Google. Trafia na stronę, ogląda zdjęcia i chce sprawdzić wolny termin. Jeśli widzi tylko numer telefonu albo formularz kontaktowy, może wrócić do portalu. Dlatego tworzenie stron dla hoteli i pensjonatów zaczynam od zaplanowania drogi od wyboru pokoju do rezerwacji. Projektuję [stronę WordPress z własnym motywem](/uslugi/tworzenie-stron-wordpress), pokazuję ceny i zasady pobytu, a wyszukiwarkę terminów łączę z silnikiem rezerwacji, z którego korzystasz lub który wspólnie wybierzemy. Nie musisz rezygnować z portali, żeby przyjmować gości również przez własną witrynę.",
      "Takie rozwiązanie przygotowałem dla [Apartamentów Złota Grota](/projekty/apartamenty-zlota-grota) na Starym Mieście we Wrocławiu. Gość może obejrzeć apartamenty z prywatnym jacuzzi, sprawdzić informacje o samodzielnym zameldowaniu i wybrać daty pobytu w wyszukiwarce połączonej z IdoBooking. Z kolei [pensjonat Maciejanka](/projekty/maciejanka), trzygwiazdkowy obiekt pod Kobylą Górą, potrzebował prezentacji udogodnień i możliwości organizacji wydarzeń. Każdy obiekt ma inną ofertę, dlatego nie wciskam jej w jeden szablon. Najpierw ustalam, czego szukają Twoi goście i jakie decyzje mają podjąć na stronie."
    ],
    pains: [
      {
        title: "Goście wracają do portali rezerwacyjnych",
        body: "Ktoś zna już nazwę Twojego obiektu, wchodzi na stronę, ale nie może zarezerwować pokoju. Musi zadzwonić, napisać wiadomość albo wrócić do pośrednika. Projektuję ścieżkę, w której gość wybiera daty, liczbę osób i przechodzi do rezerwacji bezpośredniej. Twoja strona staje się kolejnym miejscem przyjmowania rezerwacji, a nie tylko wizytówką z galerią."
      },
      {
        title: "Nie wiesz, który pokój jest jeszcze wolny",
        body: "Rezerwacja przychodzi z portalu, kolejna telefonicznie, a kalendarz na stronie nadal pokazuje wolny termin. Ręczne pilnowanie dostępności zajmuje czas i stwarza ryzyko pomyłek. Łączę wyszukiwarkę na stronie z silnikiem rezerwacji, a jeśli korzystasz z kilku kanałów sprzedaży, sprawdzam synchronizację przez channel manager, czyli narzędzie aktualizujące dostępność między portalami."
      },
      {
        title: "Zdjęcia pokoi długo ładują się na telefonie",
        body: "Masz dobre fotografie, ale gość czeka na ich wyświetlenie albo przewijanie galerii się zacina. Przygotowuję obrazy w formatach WebP i AVIF, dopasowuję ich rozmiary do ekranów i ustawiam kolejność ładowania. Przed oddaniem strony sprawdzam Lighthouse z celem 90+ na telefonie oraz LCP poniżej 2,5 sekundy, czyli czas pojawienia się największego widocznego elementu."
      },
      {
        title: "Gość nie zna zasad przed rezerwacją",
        body: "Czy parking jest w cenie? O której można się zameldować? Co dzieje się po anulowaniu pobytu? Jeśli odpowiedzi są rozrzucone po stronie, gość musi szukać ich sam. Układam informacje o wyposażeniu, płatnościach, zameldowaniu i warunkach odwołania blisko oferty oraz przy przejściu do rezerwacji. Dzięki temu nie musi przerywać wyboru terminu, żeby poznać podstawowe zasady."
      }
    ],
    mustHave: [
      {
        title: "Wyszukiwarka terminów i silnik rezerwacji",
        body: "Gość wpisuje datę przyjazdu, wyjazdu i liczbę osób bezpośrednio na Twojej stronie. Wyszukiwarka przekazuje te dane do silnika rezerwacji, na przykład IdoBooking, który obsługuje dostępność i płatności. Jeśli oferujesz pokoje również na portalach, channel manager synchronizuje kalendarze. Integruję gotowe rozwiązanie, nie piszę własnego silnika od początku."
      },
      {
        title: "Galeria, która nie spowalnia strony",
        body: "Dobre zdjęcia pomagają wybrać pokój, ale nie powinny wydłużać oczekiwania na stronę. Układam galerie osobno dla każdego typu pokoju, pokazuję wyposażenie i przygotowuję fotografie w WebP lub AVIF. Rozmiary dopasowuję do telefonu i komputera, żeby duża liczba zdjęć nie przeszkadzała w przeglądaniu oferty."
      },
      {
        title: "Pokoje i pakiety z jasnymi warunkami",
        body: "Gość powinien od razu wiedzieć, dla ilu osób jest pokój, co znajduje się w wyposażeniu i co obejmuje wybrany pakiet. Przygotowuję osobne karty typów pokoi oraz edytowalne oferty sezonowe. Możesz pokazać pobyty dla par, rodzin czy uczestników wydarzeń, a informacje o terminach i cenach powiązać z systemem rezerwacji."
      },
      {
        title: "Opis okolicy i dane obiektu dla Google",
        body: "Strona internetowa dla hotelu powinna odpowiadać również na pytania o lokalizację, atrakcje i możliwości spędzenia czasu. Przygotowuję odpowiednie podstrony, strukturę nagłówków, mapę strony i dane strukturalne opisujące obiekt. Podłączam Search Console, żeby można było kontrolować indeksowanie. Nie obiecuję konkretnej pozycji w Google."
      },
      {
        title: "Dojazd, parking i samodzielne zameldowanie",
        body: "Gość otwiera stronę także wtedy, gdy jest już w drodze. Dlatego adres, mapa, wskazówki dojazdu, informacje o parkingu i godzinach zameldowania muszą być łatwe do znalezienia na telefonie. Jeśli oferujesz samodzielne zameldowanie, przygotuję czytelną instrukcję zgodną z zasadami Twojego obiektu."
      },
      {
        title: "Regulamin, języki i pomiar rezerwacji",
        body: "Umieszczam zatwierdzone przez Ciebie warunki płatności, anulowania i pobytu w miejscach, w których gość ich potrzebuje. Wdrażam wersje językowe strony i sprawdzam języki obsługiwane przez silnik rezerwacji. Konfiguruję również GA4 uruchamiane po wymaganej zgodzie na cookies, z pomiarem kliknięć prowadzących do rezerwacji."
      }
    ],
    stack: [
      {
        label: "WordPress",
        body: "Buduję własny motyw WordPress z polami ACF. Możesz samodzielnie zmieniać opisy pokoi, zdjęcia, pakiety i ustalone sekcje bez Elementora i podobnych kreatorów. Jeśli projekt obejmuje kilka obiektów lub bardziej rozbudowaną aplikację, proponuję Next.js."
      },
      {
        label: "Silnik rezerwacji",
        body: "Łączę stronę dla pensjonatu lub hotelu z wybranym systemem, na przykład IdoBooking. Wyszukiwarka przekazuje daty i liczbę gości, a silnik obsługuje dalszy proces. Synchronizację z portalami ustalam na podstawie możliwości systemu i channel managera."
      },
      {
        label: "Profil Firmy w Google",
        body: "Dbam o spójność nazwy, adresu, telefonu i lokalizacji obiektu na stronie oraz w Profilu Firmy w Google. Wdrażam dane strukturalne, mapę strony i podłączam Search Console, żebyś miał podstawy do kontrolowania obecności witryny w wyszukiwarce."
      },
      {
        label: "WebP i AVIF",
        body: "Przygotowuję zdjęcia w nowoczesnych formatach i rozmiarach dopasowanych do urządzeń. Przed oddaniem sprawdzam wynik Lighthouse 90+ na telefonie i dążę do LCP poniżej 2,5 sekundy, również na stronach z rozbudowaną galerią."
      }
    ],
    pricing: {
      time: "5-8 tygodni",
      note: "Stronę hotelu lub pensjonatu z integracją rezerwacji realizuję zwykle w 5-8 tygodni. Koszt zależy przede wszystkim od liczby typów pokoi i pakietów oraz zakresu integracji z silnikiem rezerwacji; znaczenie mają też płatności, wersje językowe i przeniesienie istniejącej strony. Po rozmowie i briefie przygotuję wycenę z zakresem oraz terminem."
    },
    faq: [
      {
        q: "Ile będzie kosztować strona dla mojego hotelu lub pensjonatu?",
        a: "Największy wpływ na wycenę mają liczba typów pokoi i pakietów oraz sposób obsługi rezerwacji. Innego zakresu wymaga prosta strona dla pensjonatu z formularzem zapytania, a innego strona dla apartamentów z płatnościami online i synchronizacją kalendarzy. Po rozmowie i briefie przygotuję wycenę z konkretnym zakresem i terminem."
      },
      {
        q: "Ile potrwa strona dla mojego hotelu?",
        a: "Typowy termin realizacji strony z integracją rezerwacji to 5-8 tygodni. Obejmuje projekt, wdrożenie, połączenie z systemem i testy. Jeśli potrzebujesz kilku wersji językowych albo przeniesienia rozbudowanej witryny, ustalę termin po poznaniu zakresu prac."
      },
      {
        q: "Jaki system rezerwacji wybrać do mojej strony?",
        a: "Najpierw sprawdzę, jak dziś obsługujesz pobyty, gdzie zmieniasz ceny i z jakich portali korzystasz. Łączę stronę z gotowym silnikiem, na przykład IdoBooking. Wyszukiwarka dat i liczby gości na stronie przekazuje zapytanie do silnika, który zarządza dostępnością i płatnościami. Channel manager, jeśli jest potrzebny, synchronizuje kalendarze z portalami."
      },
      {
        q: "Czy własna strona zastąpi mi portale rezerwacyjne?",
        a: "Nie musi ich zastępować. Rezerwacje bezpośrednie mogą działać obok portali i obsługiwać osoby, które znają Twój obiekt, wracają po wcześniejszym pobycie albo znalazły go w Google. Zaprojektuję drogę od oferty do rezerwacji, ale nie obiecuję określonej liczby rezerwacji ani oszczędności na prowizjach."
      },
      {
        q: "Czy potrzebuję profesjonalnej sesji zdjęciowej?",
        a: "Dobre fotografie są ważne, bo gość ocenia na ich podstawie standard i wyposażenie pokoju. Przygotuję listę potrzebnych ujęć oraz wymagania dotyczące plików. Sesję zlecasz fotografowi, a ja przygotowuję zdjęcia do publikacji, optymalizuję ich rozmiary i układam galerie."
      },
      {
        q: "Czy moja strona może mieć kilka wersji językowych?",
        a: "Tak. Przygotuję oddzielne wersje podstron pokoi, pakietów, informacji o dojeździe i pozostałych treści. Sprawdzę też, jakie języki i waluty obsługuje wybrany silnik rezerwacji. Treści i tłumaczenia, zwłaszcza regulaminu, wymagają Twojego zatwierdzenia."
      },
      {
        q: "Kiedy najlepiej uruchomić nową stronę przed sezonem?",
        a: "Rozpocznij projekt z wyprzedzeniem, uwzględniając typowe 5-8 tygodni realizacji. Przed sezonem potrzebujemy jeszcze czasu na sprawdzenie rezerwacji, płatności, wyświetlania strony na telefonie i indeksowania nowych podstron. Konkretną datę publikacji ustalę z Tobą po briefie."
      },
      {
        q: "Czy mogę zachować obecną domenę hotelu?",
        a: "Tak. Uruchomię nową stronę pod dotychczasową domeną i pomogę dobrać hosting. Jeśli zmieniają się adresy podstron, przygotuję przekierowania 301, żeby stare odnośniki prowadziły we właściwe miejsca. Planuję przeniesienie tak, aby przerwa była możliwie krótka, choć podczas zmiany DNS może wystąpić chwilowa niedostępność."
      },
      {
        q: "Jakie informacje prawne muszę przygotować na stronę pensjonatu?",
        a: "Potrzebuję zatwierdzonego regulaminu pobytu i rezerwacji, polityki prywatności, zasad płatności, anulowania oraz innych dokumentów wynikających z działalności Twojego obiektu. Umieszczę je w odpowiednich miejscach, także w pobliżu formularzy i rezerwacji. Nie zastępuję prawnika przygotowującego treści tych dokumentów."
      },
      {
        q: "Czy strona będzie zgodna z RODO?",
        a: "W zakresie wdrożenia konfiguruję formularze, wymagane mechanizmy zgód i uruchamianie GA4 dopiero po uzyskaniu odpowiedniej zgody na cookies. Ty dostarczasz i zatwierdzasz dokumenty prawne. Pełna zgodność z RODO zależy również od sposobu przetwarzania danych w Twoim obiekcie i używanych systemach, dlatego nie ogranicza się do samej strony."
      },
      {
        q: "Jak sprawdzę, skąd przychodzą rezerwacje?",
        a: "Skonfiguruję GA4 i zdarzenia mierzące kliknięcia w rezerwację oraz wysłanie formularza. Jeśli silnik rezerwacji pozwala przekazywać informację o zakończonej transakcji, sprawdzę możliwość jej pomiaru. GA4 uruchamia się po wymaganej zgodzie na cookies, dlatego raporty nie obejmują wszystkich odwiedzających. Potwierdzone rezerwacje sprawdzasz w systemie rezerwacyjnym."
      },
      {
        q: "Czy sam zmienię ceny i opisy pokoi?",
        a: "Tak, przygotuję w WordPressie edytowalne pola do zmiany opisów, zdjęć, wyposażenia i ustalonych elementów oferty. Pokażę Ci ich obsługę podczas szkolenia online. Ceny i dostępność zwykle powinny pozostawać w silniku rezerwacji, jeśli to on jest głównym źródłem tych informacji. Ustalimy to przed wdrożeniem."
      },
      {
        q: "Czy strona może sprzedawać vouchery?",
        a: "Tak. Przygotuję stronę prezentującą vouchery z formularzem zamówienia albo wdrożę sprzedaż i płatności online. W drugim wariancie ustalimy sposób dostarczenia vouchera, termin ważności, zasady wykorzystania oraz obsługę zamówień. Tę funkcję uwzględnię w wycenie, jeśli będzie Ci potrzebna."
      },
      {
        q: "Czy pomożesz po uruchomieniu strony?",
        a: "Tak. Po publikacji zapewniam 60 dni gwarancji i bezpłatnych poprawek. Prowadzę też szkolenie online, podczas którego pokazuję edycję pokoi, zdjęć i ofert. Po okresie gwarancji przejmę aktualizacje, kopie zapasowe i techniczną opiekę nad WordPressem w miesięcznym abonamencie bez umowy na rok."
      }
    ],
    cta: "Opowiedz mi o swoim obiekcie, a przygotuję wycenę strony z rezerwacją bezpośrednią.",
    deliverables: [
      {
        label: "Prezentacja pokoi i apartamentów",
        body: "Projektuję osobne karty typów pokoi z galerią, wyposażeniem, liczbą gości i zasadami pobytu. Przygotowuję pola do samodzielnej edycji w WordPressie. Możesz aktualizować zdjęcia i opisy, a ceny pozostają w ustalonym miejscu zarządzania ofertą."
      },
      {
        label: "Rezerwacja bezpośrednia",
        body: "Wdrażam wyszukiwarkę dat i liczby gości połączoną z wybranym silnikiem rezerwacji. Sprawdzam przekazywanie danych, dostępność i przebieg płatności. Jeśli obiekt korzysta z portali, testuję działanie synchronizacji kalendarzy w ramach możliwości systemu."
      },
      {
        label: "Pakiety i oferty sezonowe",
        body: "Tworzę edytowalne karty pobytów dla par, rodzin lub grup z opisem świadczeń, terminami i warunkami. Przygotowuję także prezentację voucherów lub ich sprzedaż online, jeśli uwzględnimy ją w zakresie projektu."
      },
      {
        label: "Atrakcje, lokalizacja i dojazd",
        body: "Przygotowuję opisy okolicy, mapę, informacje o parkingu oraz praktyczne wskazówki dla gości. Dodaję dane strukturalne obiektu i konfiguruję Search Console. Przy przenoszeniu starej strony ustawiam przekierowania 301 z dotychczasowych adresów."
      },
      {
        label: "Formularze i pomiar zapytań",
        body: "Wdrażam formularze dotyczące pobytów grupowych, wydarzeń lub ofert firmowych, wraz z ochroną przed spamem i wymaganymi zgodami. Konfiguruję GA4 po zgodzie na cookies oraz pomiar kliknięć w rezerwację. Potwierdzenie rezerwacji mierzę tylko wtedy, gdy pozwala na to wybrany system."
      }
    ],
    headings: {
      pains: "Co nie działa na stronach hoteli i pensjonatów",
      mustHave: "Czego wymaga strona hotelu lub pensjonatu",
      cases: "Strony dla obiektów noclegowych, które zrobiłem",
      stack: "Jak tworzę strony dla hoteli i pensjonatów",
      pricing: "Ile kosztuje strona dla hotelu lub pensjonatu",
      faq: "Tworzenie stron dla hoteli i pensjonatów: pytania"
    },
    process: [
      {
        step: "01",
        title: "Poznaję Twój obiekt i sposób przyjmowania rezerwacji",
        body: "Zaczynam od rozmowy i briefu. Ustalam liczbę typów pokoi, pakiety, sezony, zasady pobytu oraz portale, z których korzystasz. Sprawdzam, co działa na obecnej stronie i co wymaga zmiany. Na tej podstawie przygotowuję zakres prac, termin i wycenę."
      },
      {
        step: "02",
        title: "Ustalam, jak będzie działać rezerwacja",
        body: "Sprawdzam obecny system rezerwacji albo pomagam dobrać odpowiednie rozwiązanie. Ustalam, skąd pobierana jest dostępność, gdzie zmieniasz ceny i czy potrzebujesz płatności online oraz synchronizacji z portalami. Dzięki temu strona nie będzie osobnym kalendarzem wymagającym ręcznego pilnowania."
      },
      {
        step: "03",
        title: "Projektuję stronę wokół decyzji gościa",
        body: "Przygotowuję makiety w Figmie. Pokazuję, jak gość porówna pokoje, obejrzy fotografie, sprawdzi warunki i przejdzie do rezerwacji na telefonie. Masz dwie tury poprawek, a kodowanie zaczynam po akceptacji projektu. Po kolejnych etapach udostępniam link do wersji testowej."
      },
      {
        step: "04",
        title: "Wdrażam stronę i łączę systemy",
        body: "Koduję własny motyw WordPress, przygotowuję edycję przez ACF, optymalizuję zdjęcia i integruję silnik rezerwacji. Wdrażam ustalone wersje językowe, dane strukturalne, formularze oraz pomiar GA4 po zgodzie. Przy migracji przygotowuję przekierowania 301 i ograniczam przerwę w działaniu strony."
      },
      {
        step: "05",
        title: "Testuję rezerwację i pokazuję Ci panel",
        body: "Sprawdzam stronę na telefonie, wynik Lighthouse, wybór terminów i cały dostępny proces rezerwacji, w tym płatności. Konfiguruję Search Console i przeprowadzam szkolenie online z edycji treści. Po uruchomieniu masz 60 dni gwarancji i bezpłatnych poprawek. Dalsza opieka techniczna jest opcjonalna."
      }
    ],
    notFor: [
      "Nie masz zdjęć pokazujących rzeczywisty standard pokoi i nie planujesz ich przygotować. Najpierw zadbaj o materiały, na których oprę projekt strony.",
      "Oczekujesz, że nowa witryna od pierwszego miesiąca zastąpi Booking.com i inne portale. Tworzę dodatkowy kanał rezerwacji, a nie gwarancję sprzedaży.",
      "Chcesz przyjmować rezerwacje bez ustalonych zasad płatności, anulowania i obsługi terminów. Najpierw trzeba je uporządkować, żeby poprawnie zaprojektować cały proces."
    ]
  },
  {
    slug: "tworzenie-stron-dla-firm-budowlanych",
    title: "Firmy budowlane",
    keyword: "tworzenie stron dla firm budowlanych",
    metaTitle: "Tworzenie stron dla firm budowlanych: galeria i wyceny",
    metaDescription: "Tworzenie stron dla firm budowlanych: galeria realizacji, formularz ze zdjęciami i kalkulator wyceny. WordPress lub Next.js. Termin 4-6 tygodni.",
    h1: "Tworzenie stron dla firm budowlanych",
    lead: "Projektuję strony dla firm remontowych, dekarzy, brukarzy i wykonawców termomodernizacji, które pokazują wykonane prace i zbierają zapytania z informacjami potrzebnymi do wyceny. Pracuję z Wrocławia, zdalnie z firmami z całej Polski i z Niemiec.",
    intro: [
      "Klient pisze „ile kosztuje remont łazienki?”, ale nie podaje metrażu ani nie wysyła zdjęć. Ty dopytujesz, prosisz o wymiary i próbujesz ustalić, czy w ogóle możesz podjąć się zlecenia. Dlatego tworzenie stron dla firm budowlanych zaczynam od dwóch rzeczy: pokazania wykonanych prac i ułatwienia klientowi opisania tego, czego potrzebuje. Przygotuję galerię realizacji, osobne podstrony usług i formularz wyceny, w którym klient poda wymiary, lokalizację oraz dołączy zdjęcia. [Stronę WordPress](/uslugi/tworzenie-stron-wordpress) zbuduję z własnym motywem i prostym panelem, żebyś mógł dodawać kolejne realizacje bez pomocy programisty.",
      "Mam doświadczenie z projektami dla wykonawców o różnym zakresie działalności. Dla [Dom Bez Wad](/projekty/dom-bez-wad) przygotowałem w 2023 roku stronę WordPress firmy zajmującej się termomodernizacją, ociepleniami i pompami ciepła. Z kolei [Galabau Darius](/projekty/galabau-darius) to aplikacja Next.js dla niemieckiej firmy ogrodniczej, którą zrealizowałem w 2026 roku. Ma galerię prac, panel administracyjny i konfigurator ogrodzeń obliczający cenę na żywo. Jeżeli Twoją usługę można wycenić na podstawie powtarzalnych parametrów, mogę przygotować podobny mechanizm. Jeśli każde zlecenie wymaga indywidualnej oceny, zaprojektuję formularz, który zbierze potrzebne informacje przed pierwszą rozmową."
    ],
    pains: [
      {
        title: "Zapytania o cenę bez wymiarów i zdjęć",
        body: "Dostajesz wiadomość „ile za dach?” albo „jaka cena za metr ogrodzenia?”, ale nie wiesz, jak duży jest zakres prac. Potem wymieniasz kilka wiadomości, żeby ustalić podstawy. Przygotuję formularz wyceny dopasowany do Twoich usług. Klient wybierze rodzaj prac, poda miejscowość, orientacyjne wymiary, planowany termin i dołączy zdjęcia. Dzięki temu od razu zobaczysz, czego dotyczy zapytanie, i łatwiej ocenisz, czy warto umawiać oględziny. Przy złożonych robotach formularz nie zastąpi wizyty na budowie, ale pomoże zdecydować, co trzeba sprawdzić na miejscu."
      },
      {
        title: "Realizacje zostają w telefonie",
        body: "Masz zdjęcia wyremontowanych łazienek, ułożonej kostki albo wykonanych dachów, ale wysyłasz je każdemu zainteresowanemu osobno. Zamiast tego przygotuję galerię realizacji z możliwością dodawania zdjęć z telefonu. Każda inwestycja otrzyma osobną podstronę z opisem zakresu prac, zastosowanych materiałów, przybliżoną lokalizacją i czasem wykonania. Możesz pokazać fotografie przed i po, etapy robót oraz gotowy efekt. Nie trzeba publikować dokładnego adresu ani danych inwestora. Gdy klient zapyta o podobną usługę, wyślesz mu odnośnik do konkretnej realizacji."
      },
      {
        title: "Telefony z miejsc, do których nie dojeżdżasz",
        body: "Obsługujesz Wrocław i okoliczne miejscowości, a dzwoni ktoś z drugiego końca kraju. Dopiero w rozmowie okazuje się, że dojazd nie ma sensu. Na stronie pokażę rzeczywisty obszar działania i powiążę go z oferowanymi usługami. Możemy opisać podstawowy zasięg, miejscowości obsługiwane po uzgodnieniu i zasady wyceny dalszych zleceń. Klient zobaczy te informacje przed wysłaniem formularza. Nie będę tworzył dziesiątek niemal identycznych podstron tylko po to, żeby umieścić na nich nazwy kolejnych miast."
      },
      {
        title: "Klient nie widzi, co potrafisz wykonać",
        body: "Sama informacja „usługi remontowo-budowlane” niewiele mówi osobie, która szuka wykonawcy konkretnej pracy. Przygotuję oddzielne opisy usług, materiały o sposobie realizacji i galerię odpowiadającą zakresowi oferty. Jeśli zajmujesz się dachami, pokażemy rodzaje pokryć i obróbek. Jeśli wykonujesz termomodernizację, rozdzielimy ocieplenia od instalacji pomp ciepła. Dodam widoczny numer telefonu, a na telefonie przycisk umożliwiający połączenie jednym dotknięciem. Klient nie będzie musiał przekopywać się przez całą stronę, żeby znaleźć właściwą usługę i kontakt."
      }
    ],
    mustHave: [
      {
        title: "Galeria realizacji z konkretnymi opisami",
        body: "Każda realizacja otrzyma własną podstronę z zakresem prac, rodzajem zastosowanych materiałów, lokalizacją i czasem wykonania. Zdjęcia przed i po pomogą pokazać zmianę, a fotografie z poszczególnych etapów udokumentują sposób pracy. Przy większej liczbie inwestycji dodam filtrowanie według rodzaju usługi lub lokalizacji. Przygotuję też pola w panelu administracyjnym, dzięki którym samodzielnie uzupełnisz opisy i dodasz fotografie z telefonu, zachowując ten sam układ każdej realizacji."
      },
      {
        title: "Formularz wyceny ze zdjęciami i wymiarami",
        body: "Zamiast samego pola „wiadomość” przygotuję pytania odpowiednie do Twojej usługi. Klient poda rodzaj inwestycji, miejscowość, planowany termin, podstawowe wymiary i opis oczekiwanych prac. Będzie mógł dołączyć zdjęcia dachu, pomieszczenia, elewacji albo działki. W formularzu uwzględnię również niezbędne zgody dotyczące danych osobowych. Otrzymasz uporządkowane informacje, które pomogą przygotować wstępną odpowiedź i ocenić potrzebę oględzin."
      },
      {
        title: "Kontakt dostępny na telefonie",
        body: "Numer telefonu umieszczę w widocznym miejscu, a w wersji mobilnej przygotuję wygodny przycisk połączenia. Formularz będzie można wypełnić bez korzystania z komputera, również podczas oględzin nieruchomości. Duże zdjęcia realizacji zoptymalizuję pod kątem szybkości ładowania. Przed oddaniem strony sprawdzę wynik Lighthouse z celem 90+ na telefonie oraz LCP poniżej 2,5 sekundy, czyli czas wyświetlenia największego widocznego elementu strony."
      },
      {
        title: "Osobne usługi i rzeczywisty obszar działania",
        body: "Przygotuję podstrony dla konkretnych usług, takich jak remonty łazienek, układanie kostki, wykonanie ogrodzeń czy ocieplanie budynków, zależnie od Twojej oferty. Każda opisze zakres robót, stosowane materiały, przebieg współpracy i odpowiednie realizacje. Pokażę również miejscowości oraz regiony, w których faktycznie pracujesz. Dane firmy zachowam w spójnej formie na stronie i w Profilu Firmy w Google. Dodam dane strukturalne LocalBusiness, które pomagają wyszukiwarce rozpoznać informacje o lokalnej działalności."
      },
      {
        title: "Dokumenty potwierdzające kwalifikacje",
        body: "Klient prywatny może szukać zdjęć podobnego remontu, a inwestor zlecający większe roboty będzie chciał sprawdzić uprawnienia, referencje, polisę OC lub zaplecze wykonawcy. Przygotuję czytelną sekcję na dokumenty, którymi rzeczywiście dysponujesz. Możesz pokazać certyfikaty, autoryzacje producentów, warunki gwarancji i informacje o sprzęcie. Materiały uporządkuję tak, żeby nie trzeba było szukać ich między zdjęciami realizacji. Aktualizację dokumentów uwzględnię w sposobie edycji strony."
      },
      {
        title: "Kalkulator wyceny tam, gdzie ma sens",
        body: "Jeżeli cena zależy od stałych reguł, takich jak długość ogrodzenia, wysokość, materiał czy wybrane dodatki, mogę zbudować kalkulator wyceny. Podobne rozwiązanie wdrożyłem w Galabau Darius, gdzie konfigurator ogrodzeń oblicza cenę na żywo. Nie proponuję jednak automatycznej kalkulacji do każdego rodzaju robót. Przy generalnym remoncie, nietypowym dachu albo skomplikowanej termomodernizacji często potrzebna jest ocena stanu obiektu. Wtedy przygotuję formularz zbierający zdjęcia, wymiary i opis zamiast wyniku sugerującego nieuzasadnioną dokładność."
      }
    ],
    stack: [
      {
        label: "WordPress",
        body: "Projektuję własny motyw WordPress i wykorzystuję ACF do przygotowania pól edycyjnych zgodnych z projektem. Bez Elementora, Divi i Avady. Sam dodasz realizację, zdjęcia, opis materiałów lub zaktualizujesz zakres usług. Sprawdza się, gdy potrzebujesz strony dla firmy remontowej, dekarskiej czy brukarskiej z wygodnym zarządzaniem treścią."
      },
      {
        label: "Next.js",
        body: "Wybieram Next.js, gdy strona ma działać również jako aplikacja z rozbudowanym formularzem lub kalkulatorem. Mogę przygotować własne reguły wyceny, konfigurator produktów i panel administracyjny. Takie rozwiązanie zastosowałem w Galabau Darius, wykorzystując między innymi logowanie przez Clerk i hosting Vercel."
      },
      {
        label: "Search Console",
        body: "Podczas wdrożenia przygotowuję mapę strony, strukturę nagłówków i konfiguruję Google Search Console. Dzięki temu możesz sprawdzać indeksowanie podstron usług oraz zapytania, na które pojawia się witryna. Jeśli wdrażamy GA4 do analizy odwiedzin, uruchamiam pomiar dopiero po uzyskaniu zgody na cookies."
      },
      {
        label: "schema.org",
        body: "Dodaję dane strukturalne LocalBusiness opisujące lokalną firmę, jej dane kontaktowe i obszar działania. Sprawdzam ich zgodność z informacjami na stronie oraz Profilem Firmy w Google. To techniczne uporządkowanie danych dla wyszukiwarki, a nie obietnica określonych pozycji."
      }
    ],
    pricing: {
      time: "4-6 tygodni",
      note: "Koszt strony zależy od liczby usług i obsługiwanych obszarów, wielkości galerii realizacji, rodzaju formularza lub kalkulatora wyceny oraz potrzebnych wersji językowych. Typowy termin wykonania strony firmowej to 4-6 tygodni, a dokładny zakres, wycenę i harmonogram ustalam po rozmowie i briefie."
    },
    faq: [
      {
        q: "Ile będzie kosztować strona dla mojej firmy budowlanej?",
        a: "Wyceniam projekt po krótkiej rozmowie i briefie. Znaczenie ma liczba usług, obsługiwanych obszarów, wielkość galerii, sposób przygotowania treści oraz rodzaj formularza wyceny. Rozbudowany konfigurator ogrodzeń wymaga innej pracy niż zwykły formularz ze zdjęciami. Osobno uwzględniam ewentualne wersje językowe. Otrzymasz konkretny zakres i termin bez zgadywania kosztu na podstawie samej nazwy branży."
      },
      {
        q: "Ile potrwa strona dla mojej firmy budowlanej?",
        a: "Typowa strona firmowa lub usługowa powstaje w ciągu 4-6 tygodni. Dokładny termin ustalam po briefie, uwzględniając liczbę podstron, funkcje i gotowość materiałów. Jeśli masz już zdjęcia realizacji oraz ustalony zakres usług, łatwiej zaplanować kolejne etapy. Projekt makiet w Figmie i jego akceptacja odbywają się przed kodowaniem."
      },
      {
        q: "Jakie zdjęcia przygotować na stronę?",
        a: "Najbardziej przydatne są ostre fotografie pokazujące stan przed pracami, poszczególne etapy i gotowy rezultat. Staraj się fotografować podobne ujęcia przed i po remoncie. Możesz korzystać z telefonu, nie potrzebujesz profesjonalnego aparatu. Przydadzą się też zdjęcia detali wykonania, materiałów i większych fragmentów inwestycji. Ja przygotuję fotografie do publikacji w formatach odpowiednich dla strony."
      },
      {
        q: "Czy potrzebuję konfiguratora wyceny?",
        a: "Nie przy każdej usłudze. Kalkulator wyceny proponuję wtedy, gdy możesz określić stałe reguły obliczania ceny, na przykład na podstawie długości ogrodzenia, wysokości, materiału i dodatków. Przy generalnych remontach lub nietypowych dachach lepiej sprawdza się formularz ze zdjęciami i wymiarami. Podczas briefu pomogę Ci wybrać rozwiązanie odpowiadające rzeczywistemu sposobowi wyceniania prac."
      },
      {
        q: "Czy podanie obszaru działania pomoże mojej stronie w Google?",
        a: "Jasny opis obszaru działania pozwala klientowi sprawdzić, czy realizujesz zlecenia w jego miejscowości. Przygotuję podstrony usług, informacje o lokalizacjach, dane strukturalne LocalBusiness i spójne dane kontaktowe. Skonfiguruję także mapę strony oraz Search Console. Te działania pomagają uporządkować informacje dla wyszukiwarki, ale nie gwarantują określonej pozycji w Google."
      },
      {
        q: "Czy mogę uruchomić stronę, jeśli nie mam jeszcze galerii realizacji?",
        a: "Tak. Pierwszą wersję możemy oprzeć na dokładnym opisie usług, sposobie wykonywania prac, dostępnych zdjęciach sprzętu, uprawnieniach i materiałach firmowych. Nie będę przedstawiał cudzych inwestycji jako Twoich. Przygotuję strukturę galerii i pola do edycji, żebyś mógł później samodzielnie uzupełniać wykonane realizacje."
      },
      {
        q: "Czy warto przenieść moją starą stronę na WordPress?",
        a: "Jeśli chcesz wygodnie dodawać realizacje, zmieniać opisy usług i samodzielnie rozwijać ofertę, WordPress może być odpowiednim wyborem. Przed migracją przejrzę dotychczasowe treści i adresy podstron. Przy zmianie adresów przygotuję przekierowania 301, a samą migrację zaplanuję tak, żeby możliwie skrócić przerwę w działaniu. Zmiana DNS może jednak spowodować krótką niedostępność strony."
      },
      {
        q: "Co będę opłacać po uruchomieniu strony?",
        a: "Do utrzymania strony potrzebujesz domeny oraz hostingu. Pomogę dobrać rozwiązanie do technologii i funkcji witryny, na przykład w Hostingerze, cyber_folks albo na Vercel. Po uruchomieniu zapewniam 60 dni gwarancji i bezpłatnych poprawek. Następnie możesz samodzielnie prowadzić stronę lub zlecić mi opcjonalną miesięczną opiekę bez umowy na rok."
      },
      {
        q: "Czy potrzebuję osobnej podstrony dla każdego miasta?",
        a: "Nie. Zamiast tworzyć niemal identyczne teksty z podmienioną nazwą miejscowości, wolę pokazać rzeczywisty obszar działania, konkretne usługi i realizacje z danego regionu. Osobna podstrona lokalna ma sens wtedy, gdy możesz przedstawić informacje rzeczywiście przydatne klientom z tego miejsca. Taką strukturę ustalimy podczas planowania strony."
      },
      {
        q: "Czy mogę sam dodawać nowe realizacje?",
        a: "Tak. Jeśli uwzględnimy system zarządzania treścią, przygotuję pola na zdjęcia, zakres prac, materiały, lokalizację i czas wykonania. W WordPressie wykorzystuję do tego własny motyw i ACF, dzięki którym nowa realizacja zachowuje ustalony wygląd. Podczas szkolenia online pokażę Ci, jak dodać zdjęcia z telefonu i opublikować kolejną inwestycję."
      },
      {
        q: "Czy domena będzie moja?",
        a: "Przed rozpoczęciem współpracy ustalimy, na kogo domena zostanie zarejestrowana i kto będzie miał dostęp do jej konfiguracji. Jeżeli masz już domenę, możemy wykorzystać ją przy wdrożeniu. Wyjaśnię też, jakie dostępy będą potrzebne do uruchomienia witryny. Nie musisz przenosić domeny tylko dlatego, że zlecasz mi wykonanie nowej strony."
      },
      {
        q: "Czy są jakieś opłaty co miesiąc?",
        a: "Zależy to od wybranego hostingu, domeny i dodatkowych usług wykorzystywanych przez stronę. Przed wdrożeniem omówię z Tobą potrzebne rozwiązania oraz ich sposób rozliczania. Moja opieka po zakończeniu 60-dniowego okresu gwarancji jest opcjonalna. Jeśli zdecydujesz się na miesięczny abonament, nie wymagam umowy na rok."
      },
      {
        q: "Czy od razu będę wysoko w Google?",
        a: "Nie mogę obiecać konkretnej pozycji ani terminu jej osiągnięcia. Przygotuję poprawną strukturę nagłówków, podstrony usług, dane strukturalne, mapę strony i konfigurację Search Console. Widoczność zależy jednak również od konkurencji, jakości i zakresu treści, historii domeny oraz dalszego rozwoju witryny. Samo uruchomienie strony nie gwarantuje określonego wyniku."
      },
      {
        q: "Kiedy najlepiej zrobić stronę firmy budowlanej?",
        a: "Najlepiej wtedy, gdy potrafisz określić swoje główne usługi, obszar działania i masz przynajmniej podstawowe materiały do prezentacji oferty. Nie musisz czekać, aż zbierzesz zdjęcia wszystkich wykonanych inwestycji. Typowy termin realizacji strony firmowej to 4-6 tygodni, więc warto uwzględnić go przed planowanym rozwijaniem oferty lub sezonem, w którym chcesz prezentować określone usługi."
      }
    ],
    cta: "Opisz, jakie prace wykonujesz i gdzie dojeżdżasz, a przygotuję wycenę strony dla Twojej firmy budowlanej.",
    deliverables: [
      {
        label: "Podstrony usług",
        body: "Przygotuję osobne podstrony dla ustalonych prac, z opisem zakresu, materiałów, przebiegu realizacji i obszaru działania. Połączę je z odpowiednimi zdjęciami oraz możliwością wysłania zapytania. Zamiast ogólnej listy usług klient zobaczy, czym dokładnie się zajmujesz i jakie informacje powinien przygotować przed kontaktem."
      },
      {
        label: "Galeria i karty realizacji",
        body: "Zbuduję galerię z osobną podstroną każdej inwestycji. Przygotuję pola na zakres robót, materiały, przybliżoną lokalizację, czas wykonania i fotografie. Zoptymalizuję zdjęcia oraz ustalę sposób ich dodawania przez panel zarządzania treścią. Dzięki temu nowe realizacje nie będą wymagały każdorazowego projektowania podstrony."
      },
      {
        label: "Formularz lub kalkulator wyceny",
        body: "Wdrożę formularz z wyborem rodzaju usługi, miejscowością, terminem, wymiarami, opisem i możliwością przesyłania zdjęć. Jeżeli Twoje ceny opierają się na ustalonych regułach, mogę zamiast niego lub obok niego przygotować konfigurator z obliczaniem wyniku. Zakres pól i sposób prezentacji wyceny ustalimy przed projektowaniem."
      },
      {
        label: "Dokumenty i informacje dla inwestora",
        body: "Przygotuję miejsce na rzeczywiste uprawnienia, certyfikaty, referencje, informacje o sprzęcie, polisę OC i warunki gwarancji. Jeżeli obsługujesz klientów prywatnych i firmy, uporządkuję materiały tak, żeby każda grupa łatwo znalazła potrzebne informacje. Dla działalności na rynku niemieckim uwzględnię niemiecką wersję strony oraz podstrony Impressum i Datenschutz."
      },
      {
        label: "Obszar działania i przygotowanie techniczne",
        body: "Pokażę obsługiwane miejscowości, regiony i zasady dojazdu. Przygotuję dane strukturalne lokalnej firmy, mapę strony i Search Console. Sprawdzę wyświetlanie na telefonach, szybkość ładowania galerii oraz spójność danych kontaktowych z Profilem Firmy w Google. Po uruchomieniu przeprowadzę szkolenie online z edycji treści."
      }
    ],
    headings: {
      pains: "Co nie działa na stronach firm budowlanych",
      mustHave: "Czego wymaga strona firmy budowlanej",
      cases: "Strony dla firm budowlanych, które zrobiłem",
      stack: "Jak tworzę strony dla firm budowlanych",
      pricing: "Ile kosztuje strona dla firmy budowlanej",
      faq: "Tworzenie stron dla firm budowlanych: pytania"
    },
    process: [
      {
        step: "01",
        title: "Brief i zakres prac",
        body: "Zaczynam od rozmowy o tym, jakie usługi wykonujesz, gdzie dojeżdżasz i jak obecnie otrzymujesz zapytania. Sprawdzamy, jakie informacje klient powinien podać przed wyceną, które prace wymagają oględzin i czy kalkulator ma sens przy Twoim cenniku. Ustalam też liczbę podstron, rodzaje realizacji i ewentualne wersje językowe. Na tej podstawie przygotuję zakres, wycenę i termin wykonania."
      },
      {
        step: "02",
        title: "Zdjęcia i materiały",
        body: "Zbieramy zdjęcia z ukończonych inwestycji, opisy prac, użyte materiały i informacje o obszarze działania. Możesz przekazać fotografie wykonane telefonem, pod warunkiem że są ostre i dobrze pokazują rezultat. Wybieramy zdjęcia przed i po oraz dokumenty, które warto udostępnić inwestorom. Jeżeli brakuje materiałów, ustalimy, co można pokazać na pierwszej wersji strony i jak później rozbudować galerię."
      },
      {
        step: "03",
        title: "Projekt strony",
        body: "Przygotowuję makiety w Figmie, zaczynając od układu wygodnego na telefonie. Pokazuję, gdzie znajdzie się galeria, opisy usług, przycisk połączenia i formularz wyceny. Projekt obejmuje dwie tury poprawek, a kodowanie rozpoczynam po Twojej akceptacji. Możesz wtedy ocenić sposób prezentacji realizacji i ścieżkę kontaktu, zanim powstanie gotowa strona."
      },
      {
        step: "04",
        title: "Wdrożenie i testy",
        body: "Koduję zaakceptowany projekt w WordPressie albo Next.js. Przygotowuję karty realizacji, formularz przyjmujący zdjęcia, podstrony usług i obszaru działania. W razie potrzeby wdrażam kalkulator wyceny z uzgodnionymi regułami. Testuję formularze, wyświetlanie na telefonach oraz ładowanie dużych fotografii. Przed oddaniem sprawdzam Lighthouse z celem 90+ na telefonie i LCP poniżej 2,5 sekundy."
      },
      {
        step: "05",
        title: "Publikacja i szkolenie",
        body: "Uruchamiam stronę na ustalonej domenie, konfiguruję Search Console, mapę strony oraz dane strukturalne. Sprawdzam informacje o firmie i ich zgodność z Profilem Firmy w Google. Podczas szkolenia online pokażę Ci, jak dodawać kolejne realizacje, zmieniać zdjęcia i aktualizować opisy usług. Po starcie otrzymujesz 60 dni gwarancji i bezpłatnych poprawek. Dalsza opieka jest opcjonalna."
      }
    ],
    notFor: [
      "Jeśli nie masz żadnych zdjęć prac i nie zamierzasz ich dokumentować, nie proponuję rozbudowanej galerii realizacji, ponieważ nie będziemy mieli materiału pokazującego Twoje doświadczenie.",
      "Jeśli oczekujesz osobnej podstrony dla każdej miejscowości w Polsce, z identyczną treścią i zmienioną nazwą miasta, nie przygotuję takiej struktury, ponieważ wolę opisywać rzeczywiste usługi, obszary działania i wykonane inwestycje.",
      "Jeśli oczekujesz gwarantowanych pozycji w Google lub określonej liczby zleceń zaraz po publikacji, nie podejmę się takich obietnic, ponieważ wdrożenie strony nie pozwala przewidzieć tych wyników."
    ]
  },
  {
    slug: "tworzenie-stron-dla-influencerow",
    title: "Influencerzy",
    keyword: "tworzenie stron dla influencerów",
    metaTitle: "Tworzenie stron dla influencerów: media kit i współprace",
    metaDescription: "Tworzenie stron dla influencerów: media kit online, portfolio, formularz dla marek i sklep pod własną domeną. Projekt i wdrożenie w 3-5 tygodni.",
    h1: "Tworzenie stron dla influencerów",
    lead: "Projektuję strony dla twórców z Instagrama, TikToka i YouTube'a, którzy chcą mieć aktualny media kit, ofertę współpracy i kontakt dla marek pod własną domeną. Pracuję z Wrocławia, zdalnie z klientami z całej Polski i z Niemiec.",
    intro: [
      "Wysyłasz marce media kit w PDF, a miesiąc później zmieniają Ci się zasięgi, formaty współpracy albo oferta. Poprzedni plik nadal krąży w skrzynkach, a Ty przygotowujesz kolejną wersję. Mogę zaprojektować Ci [nowoczesną stronę internetową](/uslugi/nowoczesne-strony-internetowe), na której samodzielnie aktualizujesz statystyki, pokazujesz współprace i zbierasz zapytania od marek. Jeden adres pod własną domeną wystarczy do media kitu, portfolio i kontaktu. Z czasem możesz dołączyć newsletter albo sklep, bez budowania wszystkiego od początku.",
      "Nie mam jeszcze w portfolio strony wykonanej specjalnie dla influencera i nie będę udawał, że jest inaczej. Projektuję i wdrażam komercyjne strony od 2020 roku. Mam za sobą ponad 30 wdrożeń dla firm z Polski i Niemiec, a także rozwijam własne serwisy. Możesz sprawdzić moje [opublikowane realizacje](/projekty), w tym Kantorymapę, która ładuje się poniżej sekundy. Przy Twojej stronie będziesz rozmawiać bezpośrednio ze mną. Sam przygotuję projekt i napiszę kod, a po każdym etapie pokażę Ci wersję do sprawdzenia."
    ],
    pains: [
      {
        title: "Media kit w PDF szybko się starzeje",
        body: "Zmieniasz statystyki na Instagramie, TikToku czy YouTubie, ale wysłanego pliku już nie poprawisz. Starsze wersje oferty zostają u marek, nawet gdy publikujesz nowe formaty albo masz inne zasięgi. Przygotuję media kit online jako podstronę z panelem edycji. Zmienisz dane samodzielnie, a adres wysyłany partnerom pozostanie taki sam."
      },
      {
        title: "Marka musi szukać informacji w kilku miejscach",
        body: "Portfolio masz na Instagramie, statystyki w PDF, ofertę w wiadomości, a kontakt gdzieś w bio. Osoba planująca kampanię musi sama połączyć te informacje. Zaprojektuję stronę twórcy, na której znajdzie profil odbiorców, dostępne formaty, przykłady współprac i możliwość przesłania zapytania. Nie musi przeglądać wszystkich Twoich kanałów, żeby poznać ofertę."
      },
      {
        title: "Kontakt z odbiorcami zależy od algorytmu",
        body: "Publikujesz regularnie, ale nie decydujesz, komu platforma pokaże kolejny materiał. Własna domena daje Ci stały adres, który możesz umieszczać w opisach filmów i profilach społecznościowych. Jeśli podłączymy newsletter, zaczniesz też budować własną listę kontaktów. Dzięki temu nie każda wiadomość do odbiorców musi przechodzić przez Instagram, TikTok czy YouTube."
      },
      {
        title: "Zapytania od marek są pozbawione konkretów",
        body: "Dostajesz propozycję współpracy, ale nie znasz budżetu, terminu ani oczekiwanego rodzaju publikacji. Zanim ocenisz ofertę, wymieniasz kilka wiadomości z podstawowymi pytaniami. Przygotuję formularz, w którym marka określi rodzaj współpracy, planowany budżet, termin i zakres działań. Dodam też ochronę przed spamem i informacje dotyczące przetwarzania danych. Nie zagwarantuje to jakości zapytań, ale ułatwi ich wstępną ocenę."
      }
    ],
    mustHave: [
      {
        title: "Media kit online z wygodną edycją",
        body: "Przygotuję osobną podstronę ze statystykami, profilem odbiorców, kanałami i formatami współpracy. Dane zmienisz w panelu bez poprawiania kodu. Mogę też sprawdzić możliwość automatycznego pobierania statystyk. Zależy to jednak od API danej platformy, czyli udostępnionego przez nią sposobu wymiany danych, oraz dostępnych uprawnień. Jeśli automatyzacja nie będzie możliwa, zostanie ręczna aktualizacja."
      },
      {
        title: "Portfolio współprac z markami",
        body: "Pokażę Twoje dotychczasowe kampanie w uporządkowanej formie. Przy każdym projekcie możemy umieścić nazwę partnera, platformę, format publikacji i zatwierdzone materiały. Zaprojektuję też miejsce na czytelne oznaczenie treści reklamowych. Nie musisz ujawniać poufnych wyników ani materiałów, na których publikację nie masz zgody."
      },
      {
        title: "Formularz kontaktowy dla marek",
        body: "Zamiast samego adresu e-mail przygotuję formularz z polami na nazwę marki, dane kontaktowe, rodzaj współpracy, budżet, termin i opis kampanii. Możemy dodać również pole na odnośnik do briefu. Dopasuję zakres pytań do tego, jak pracujesz z partnerami, aby formularz zbierał potrzebne informacje, ale nie zniechęcał nadmierną liczbą pól."
      },
      {
        title: "Newsletter i własna lista odbiorców",
        body: "Podłączę wybrany system mailingowy i przygotuję formularz zapisu z wymaganymi zgodami oraz potwierdzeniem. Możesz wykorzystać go do informowania odbiorców o nowych materiałach, produktach lub wydarzeniach. Lista mailingowa będzie osobnym kanałem komunikacji, którego działanie nie zależy wyłącznie od zasięgów Twoich publikacji społecznościowych."
      },
      {
        title: "Sklep z własnymi produktami",
        body: "Jeśli sprzedajesz poradniki, pliki cyfrowe, odzież albo inne produkty, mogę wdrożyć sklep na WooCommerce. Przygotuję karty produktów, koszyk, płatności i obsługę zamówień. W przypadku produktów cyfrowych możemy też skonfigurować udostępnianie plików po zakupie. Sklep nie musi powstawać od razu. Możemy uwzględnić jego późniejsze dodanie już przy planowaniu strony."
      },
      {
        title: "Własny link w bio pod Twoją domeną",
        body: "Zaprojektuję lekką stronę startową, na której zbierzesz odnośniki do kanałów, najnowszych materiałów, media kitu, sklepu i kontaktu dla marek. Dopasuję ją do wyglądu Twojej marki oraz korzystania z telefonu. Przed oddaniem sprawdzę wydajność, celując w wynik Lighthouse 90+ na urządzeniach mobilnych. Dzięki temu link w bio będzie prowadził do Twojego serwisu, a nie tylko zewnętrznej listy odnośników."
      }
    ],
    stack: [
      {
        label: "WordPress",
        body: "Wdrożę własny motyw z polami ACF, które pozwolą Ci edytować statystyki, portfolio, ofertę i poszczególne sekcje zgodnie z projektem. Bez Elementora i innych gotowych kreatorów. Pokażę Ci też, jak samodzielnie aktualizować treści."
      },
      {
        label: "Next.js",
        body: "Wykorzystam go, jeśli potrzebujesz niestandardowego media kitu, rozbudowanego katalogu materiałów albo dodatkowych funkcji dla partnerów. Zaprojektuję responsywny interfejs działający na telefonach i komputerach, z możliwością podłączenia panelu do zarządzania treściami."
      },
      {
        label: "WooCommerce",
        body: "Podłączę sklep do WordPressa, skonfiguruję produkty cyfrowe lub fizyczne, płatności, zamówienia i kupony. Zakres sprzedaży oraz sposób dostarczania produktów ustalimy przed wdrożeniem, żeby sklep odpowiadał Twojej ofercie."
      },
      {
        label: "GA4",
        body: "Skonfiguruję Google Analytics 4 do sprawdzania, skąd przychodzą odwiedzający i które podstrony oglądają. Pomiar uruchomi się po uzyskaniu odpowiedniej zgody na cookies. Przy wdrożeniu przygotuję również podstawy SEO i podłączenie Google Search Console."
      }
    ],
    pricing: {
      time: "3-5 tygodni",
      note: "Koszt tworzenia strony dla influencera zależy przede wszystkim od sposobu aktualizacji statystyk: ręczna edycja w panelu jest prostsza niż automatyczne pobieranie danych, którego zakres zależy od API platform. Na wycenę wpływają także dodatkowe funkcje, szczególnie newsletter, sklep WooCommerce i rozbudowany formularz dla marek; typowy termin realizacji to 3-5 tygodni."
    },
    faq: [
      {
        q: "Ile będzie kosztować strona dla mojej marki osobistej?",
        a: "Największy wpływ na wycenę ma sposób aktualizacji statystyk. Media kit edytowany ręcznie jest prostszy do wykonania niż automatyczne pobieranie danych. Koszt zależy również od dodatkowych funkcji, takich jak newsletter, sklep czy rozbudowany formularz dla marek. Po rozmowie i briefie przygotuję wycenę z konkretnym zakresem prac."
      },
      {
        q: "Ile potrwa moja strona?",
        a: "Stronę z media kitem online, ofertą współprac i formularzem realizuję zwykle w 3-5 tygodni. Termin zależy też od dostępności materiałów, szczególnie zdjęć, statystyk i treści do portfolio. Dokładny harmonogram ustalimy po briefie."
      },
      {
        q: "Czy potrzebuję strony, skoro mam Instagram?",
        a: "Instagram nadal może być Twoim głównym kanałem publikacji. Strona daje Ci natomiast własny adres, pod którym marka sprawdzi ofertę, dane o odbiorcach i przykłady współprac. Nie musisz za każdym razem składać tych informacji w wiadomości albo wysyłać kolejnej wersji PDF."
      },
      {
        q: "Jak będę aktualizować media kit?",
        a: "Przygotuję podstronę z panelem edycji, w którym samodzielnie zmienisz statystyki, opisy, formaty i przykłady współprac. Możemy też sprawdzić możliwość pobierania danych automatycznie, ale zależy to od API i uprawnień udostępnianych przez poszczególne platformy. Adres media kitu pozostanie bez zmian."
      },
      {
        q: "Czy mogę sprzedawać przez stronę własne produkty?",
        a: "Tak. Mogę wdrożyć WooCommerce do sprzedaży produktów cyfrowych i fizycznych, na przykład poradników, plików lub odzieży. Przygotuję karty produktów, płatności i obsługę zamówień. Sposób dostawy oraz szczegóły sprzedaży ustalimy przed rozpoczęciem prac."
      },
      {
        q: "Czym własna strona różni się od Linktree?",
        a: "Linktree służy przede wszystkim do zbierania odnośników. Własną stronę zaprojektuję pod Twoją markę i domenę, a oprócz linków mogę dodać media kit, portfolio, formularz dla marek, newsletter i sklep. Masz wtedy większą kontrolę nad wyglądem, treściami i kierunkiem rozwoju serwisu."
      },
      {
        q: "Czy mogę przenieść obecną stronę na własną domenę?",
        a: "Tak. Pomogę dobrać hosting, na przykład Hostinger lub cyber_folks, podłączyć domenę i certyfikat SSL oraz skonfigurować formularze. Jeśli przy przenosinach zmienią się adresy podstron, przygotuję przekierowania 301. Zaplanuję migrację tak, aby ograniczyć przerwę w działaniu, choć przy zmianach DNS może wystąpić krótka niedostępność."
      },
      {
        q: "Jak mam rozliczać sprzedaż plików cyfrowych?",
        a: "Kwestie podatkowe i sposób rozliczania sprzedaży ustalasz z księgowym, biorąc pod uwagę działalność, produkty i kraje kupujących. Ja mogę skonfigurować WooCommerce zgodnie z przekazanymi zasadami, stawkami i dokumentami oraz przygotować techniczną obsługę zamówień."
      },
      {
        q: "Co stanie się ze stroną po zakończeniu naszej współpracy?",
        a: "Przekażę Ci dostęp administracyjny, potrzebne dane i pokażę podczas szkolenia online, jak aktualizować treści. Przez 60 dni od uruchomienia masz gwarancję i bezpłatne poprawki. Później możesz samodzielnie zarządzać stroną, przekazać ją innemu specjaliście albo skorzystać z mojej opcjonalnej opieki w miesięcznym abonamencie bez umowy na rok."
      },
      {
        q: "Co powinien zawierać media kit online?",
        a: "Przygotuję miejsce na statystyki, informacje o odbiorcach, używane platformy, formaty publikacji i przykłady współprac. Możemy również pokazać stawki, zasady kontaktu i formularz dla marek. Zakres dopasuję do Twojej oferty, żeby osoba planująca kampanię mogła szybko znaleźć potrzebne informacje."
      },
      {
        q: "Czym strona różni się od linku w bio?",
        a: "Link w bio jest zwykle punktem startowym prowadzącym do innych miejsc. Strona dla twórcy internetowego może zawierać również pełne informacje o ofercie, media kit, portfolio, sklep i newsletter. Możesz umieścić jej adres w bio, a odbiorca zdecyduje, czy chce zobaczyć materiały, kupić produkt, czy skontaktować się z Tobą."
      },
      {
        q: "Czy mogę ukryć stawki przed publicznym dostępem?",
        a: "Tak. Mogę przygotować osobną podstronę chronioną hasłem, którą udostępnisz wybranym markom. Możesz też całkowicie pominąć publiczny cennik i przekazywać stawki indywidualnie. Sposób prezentowania oferty ustalimy na etapie projektu."
      },
      {
        q: "Czy strona pomoże w pozyskiwaniu współprac?",
        a: "Zaprojektuję ją tak, aby marka mogła łatwo sprawdzić Twoje formaty reklamowe, dane o odbiorcach i dotychczasowe materiały, a następnie wysłać konkretne zapytanie. Nie obiecuję większej liczby współprac, bo zależy to od wielu czynników poza stroną. Mogę natomiast uporządkować sposób prezentowania oferty i kontaktowania się z Tobą."
      },
      {
        q: "Czy potrzebuję własnej domeny?",
        a: "Polecam własną domenę, ponieważ daje Ci jeden rozpoznawalny adres do media kitu, portfolio, sklepu i pozostałych treści. Nie musisz wtedy wysyłać markom osobnych odnośników do każdej części oferty. Pomogę Ci podłączyć domenę i skonfigurować stronę podczas wdrożenia."
      }
    ],
    cta: "Opowiedz mi o swoich kanałach i współpracach, a przygotuję wycenę strony dla Twojej marki.",
    deliverables: [
      {
        label: "Oferta współpracy",
        body: "Przygotuję podstronę z Twoimi kanałami, formatami publikacji, opisem odbiorców i wybranymi przykładami kampanii. Ułożę informacje tak, aby marka mogła poznać zakres współpracy i przejść do formularza zapytania bez szukania dodatkowych dokumentów."
      },
      {
        label: "Aktualny cennik",
        body: "Mogę przygotować sekcję ze stawkami albo osobną podstronę zabezpieczoną hasłem. Samodzielnie zmienisz ceny i zakres pakietów w panelu. Jeśli nie chcesz publikować stawek, pozostawimy możliwość przekazywania ich wybranym partnerom."
      },
      {
        label: "Portfolio materiałów",
        body: "Uporządkuję zaakceptowane materiały według marki, kanału, tematu lub formatu współpracy. Przygotuję miejsce na opisy i oznaczenia reklamowe, bez publikowania poufnych informacji. Ustalimy też, które realizacje mają być widoczne publicznie."
      },
      {
        label: "Zapisy odbiorców",
        body: "Podłączę wybrany system newslettera, skonfiguruję formularz zapisu, wymagane zgody, potwierdzenie oraz stronę podziękowania. Będziesz mieć własne miejsce do zbierania kontaktów od osób zainteresowanych Twoimi materiałami."
      },
      {
        label: "Sprzedaż cyfrowa",
        body: "Mogę wdrożyć sklep WooCommerce z kartami produktów, płatnościami, obsługą zamówień i przekazywaniem plików po zakupie. Przed rozpoczęciem ustalimy rodzaje produktów, sposób ich dostarczania oraz zakres funkcji potrzebnych do sprzedaży."
      }
    ],
    headings: {
      pains: "Co nie działa na stronach influencerów",
      mustHave: "Czego wymaga strona influencera",
      cases: "Jak podejdę do Twojej strony",
      stack: "Jak tworzę strony dla influencerów",
      pricing: "Ile kosztuje strona dla influencera",
      faq: "Tworzenie stron dla influencerów: pytania"
    },
    process: [
      {
        step: "01",
        title: "Brief i poznanie Twojej marki",
        body: "Zaczynam od rozmowy online. Ustalamy, na jakich platformach publikujesz, jakie współprace oferujesz i kto będzie korzystał ze strony. Sprawdzamy, jakie statystyki, zdjęcia i materiały już masz, które stawki chcesz pokazać oraz czy potrzebujesz newslettera lub sklepu. Na tej podstawie przygotuję zakres, wycenę i harmonogram."
      },
      {
        step: "02",
        title: "Układ media kitu i treści",
        body: "Porządkuję informacje o odbiorcach, kanałach, formatach reklamowych i wcześniejszych współpracach. Ustalamy, co znajdzie się na stronie głównej, co w media kicie, a co w formularzu. Planuję również sposób aktualizowania statystyk, tak żeby późniejsza edycja nie wymagała pomocy programisty."
      },
      {
        step: "03",
        title: "Projekt graficzny",
        body: "Przygotuję makiety w Figmie i dopasuję wygląd strony do Twojej identyfikacji. Zadbam o czytelność oferty, wygodne korzystanie na telefonie i widoczny kontakt dla marek. Otrzymasz dwie tury poprawek. Kodowanie rozpocznę po Twojej akceptacji projektu."
      },
      {
        step: "04",
        title: "Kodowanie i integracje",
        body: "Wdrożę zaakceptowany projekt, panel edycji media kitu, portfolio i formularz dla marek. Jeśli ustalimy taki zakres, podłączę również newsletter albo WooCommerce. Przetestuję działanie na telefonach, zabezpieczenia formularza i wydajność. Przed oddaniem celuję w Lighthouse 90+ na telefonie i LCP poniżej 2,5 sekundy."
      },
      {
        step: "05",
        title: "Uruchomienie i przekazanie strony",
        body: "Pomogę podłączyć domenę, hosting, certyfikat SSL oraz skonfigurować analitykę uruchamianą po zgodzie na cookies. Przeprowadzę szkolenie online z edycji treści i przekażę Ci dostępy. Po starcie otrzymujesz 60 dni gwarancji i bezpłatnych poprawek, a dalsza opieka jest opcjonalna."
      }
    ],
    notFor: [
      "Chcesz całkowicie zastąpić Instagram, TikTok albo YouTube własną stroną. Projektuję ją jako uzupełnienie Twoich kanałów, a nie zamiennik publikowania i budowania społeczności.",
      "Nie masz jeszcze danych o odbiorcach, materiałów do pokazania ani sprecyzowanej oferty dla marek. W takiej sytuacji warto najpierw zebrać treści, którymi wypełnimy media kit i portfolio.",
      "Potrzebujesz wyłącznie prostej listy odnośników, bez media kitu, formularza, newslettera i planów rozbudowy. Darmowy kreator linków może Ci wtedy wystarczyć i nie musisz inwestować w indywidualną stronę."
    ]
  },
  {
    slug: "tworzenie-stron-dla-streamerow",
    title: "Streamerzy",
    keyword: "tworzenie stron dla streamerów",
    metaTitle: "Tworzenie stron dla streamerów: harmonogram i sponsorzy",
    metaDescription: "Tworzę strony dla streamerów z harmonogramem, statusem na żywo, klipami i ofertą dla sponsorów. Własny adres dla Twojej marki. Realizacja 2-4 tygodnie.",
    h1: "Tworzenie stron dla streamerów",
    lead: "Projektuję strony dla streamerów, na których widz sprawdzi termin kolejnej transmisji, znajdzie klipy i Discorda, a sponsor pozna możliwości współpracy. Pracuję z Wrocławia, zdalnie z klientami z całej Polski i z Niemiec.",
    intro: [
      "Masz harmonogram streamów w grafice na Discordzie, klipy na kilku platformach, a ofertę dla sponsorów wysyłasz osobno mailem? Zaprojektuję stronę dla streamera, która zbierze te informacje pod jednym adresem. Widz sprawdzi, kiedy i gdzie nadajesz, a marka znajdzie formaty współpracy i kontakt. Przy funkcjach wymagających automatycznego pobierania danych mogę przygotować [aplikację Next.js](/uslugi/aplikacje-nextjs), a jeśli potrzebujesz głównie harmonogramu, klipów i odnośników, wystarczy [lekka strona Jamstack](/uslugi/strony-jamstack). Dobiorę rozwiązanie do Twoich kanałów i tego, co rzeczywiście chcesz aktualizować.",
      "Tworzę dla Ciebie stronę, która łączy harmonogram transmisji, status kanału, odnośniki do Twoich platform społecznościowych i miejsce na merch. Zaczynam od sprawdzenia, jakie dane i funkcje Twitch, YouTube, Kick oraz Discord udostępniają zewnętrznym stronom. Następnie wspólnie ustalamy, które elementy mogę zautomatyzować, a które będziesz samodzielnie zmieniać w panelu administracyjnym, bez ingerencji w kod strony. Wyżej znajdziesz cztery klikalne koncepcje, dzięki którym możesz sprawdzić, jak poszczególne elementy działają w praktyce."

    ],
    pains: [
      {
        title: "Harmonogram znika w wiadomościach",
        body: "Publikujesz plan transmisji jako obrazek na Discordzie, a po zmianie godziny musisz przygotować nową grafikę? Zaprojektuję harmonogram streamów, który zmienisz w panelu strony. Widz zobaczy aktualny dzień, godzinę, temat i platformę bez przeszukiwania wiadomości. Uwzględnię też strefę czasową, żeby terminy były jednoznaczne."
      },
      {
        title: "Widz szuka właściwego linku",
        body: "Twitch, YouTube, Kick, Discord i sklep mają osobne adresy. Kiedy podajesz kilka linków na czacie, widz musi sam ustalić, który otworzyć. Strona streamera zbierze je w jednym miejscu. Przygotuję czytelne przejścia do aktualnej transmisji, harmonogramu, nagrań i społeczności, również na telefonie."
      },
      {
        title: "Sponsor dostaje ofertę w mailach",
        body: "Gdy marka pyta o współpracę, każdorazowo zbierasz informacje o kanale, dostępnych formatach i terminach. Przygotuję osobną strefę sponsorską z zatwierdzonymi danymi, przykładami możliwych działań i formularzem kontaktowym. Dzięki temu nie musisz zaczynać każdej rozmowy od wysyłania tych samych materiałów."
      },
      {
        title: "Klipy spowalniają stronę",
        body: "Kilka odtwarzaczy wideo uruchomionych jednocześnie może mocno obciążyć stronę, szczególnie na telefonie. Zamiast ładować wszystkie nagrania od razu, przygotuję miniatury i odtwarzanie dopiero po kliknięciu. Przed oddaniem sprawdzę wydajność mobilną w Lighthouse z celem 90+ punktów."
      }
    ],
    mustHave: [
      {
        title: "Status transmisji na żywo",
        body: "Połączę stronę z API Twitcha, jeśli dostępne dane i zasady platformy pozwolą pokazać aktualny status „na żywo”. Przygotuję bezpośredni link do transmisji oraz komunikat zastępczy na wypadek niedostępności danych. Możliwości YouTube i Kicka zweryfikuję osobno przed wyceną. Nie będę obiecywał automatyzacji, której dana platforma nie obsługuje."
      },
      {
        title: "Edytowalny harmonogram streamów",
        body: "Przygotuję plan transmisji z datą, godziną, strefą czasową, tematem, platformą i linkiem do kanału. Terminy zmienisz samodzielnie w panelu, bez edycji kodu i przesyłania mi nowych grafik. Ułożę harmonogram tak, aby widz mógł szybko sprawdzić najbliższy stream na telefonie."
      },
      {
        title: "Klipy i archiwum nagrań",
        body: "Uporządkuję wybrane klipy według gier, serii lub wydarzeń. Materiały pozostaną na platformach wideo, a strona pokaże miniatury i opisy. Osadzone odtwarzacze załadują się dopiero po kliknięciu, żeby nie spowalniały pierwszego widoku. Sam zdecydujesz, które materiały warto wyróżnić."
      },
      {
        title: "Discord i linki do społeczności",
        body: "Dodam wyraźne zaproszenie na Twój serwer Discord oraz przejścia do pozostałych kanałów. Mogę przygotować osobną sekcję z zasadami społeczności i informacją o dostępnych aktywnościach. Jeśli potrzebujesz dodatkowych danych z Discorda, sprawdzę, czy platforma pozwala udostępnić je na stronie."
      },
      {
        title: "Oferta dla sponsorów",
        body: "Przygotuję strefę współpracy z tematyką kanału, dostępnymi formatami reklamowymi, zatwierdzonymi danymi o widowni i kontaktem. Formularz może zbierać nazwę marki, termin kampanii, budżet i oczekiwany zakres działań. Opublikuję wyłącznie informacje, które dostarczysz i zaakceptujesz, bez obietnic wyników dla sponsorów."
      },
      {
        title: "Merch bez własnego magazynu",
        body: "Mogę połączyć stronę z gotową usługą druku na żądanie, na przykład Printful. Dzięki temu nie musisz budować od podstaw systemu magazynowego. Przed wdrożeniem sprawdzę możliwości integracji, sposób składania zamówień, płatności, dostawy i aktualizację statusów. Jeśli masz już sklep, przygotuję do niego odpowiednie przejście."
      }
    ],
    stack: [
      {
        label: "Next.js",
        body: "Wykorzystam Next.js, gdy strona wymaga dynamicznego statusu transmisji, niestandardowych integracji albo rozbudowanego panelu. Do prostszej witryny dobiorę lżejsze rozwiązanie. Nie będę budował aplikacji, jeśli wystarczy strona z edytowalnymi treściami."
      },
      {
        label: "Twitch",
        body: "API Twitcha może udostępniać informacje o transmisji i statusie kanału. Sprawdzę potrzebne uprawnienia, autoryzację i ograniczenia dostępu do danych. Zaprojektuję też działanie modułu, gdy Twitch nie odpowiada."
      },
      {
        label: "Discord",
        body: "Dodam zaproszenie do serwera i czytelne przejścia do społeczności. Jeśli zechcesz wyświetlać dodatkowe informacje z Discorda, sprawdzę zakres danych udostępnianych zewnętrznym aplikacjom i dobiorę sposób integracji."
      },
      {
        label: "Printful",
        body: "Przygotuję połączenie z usługą druku na żądanie, jeśli odpowiada Twojemu modelowi sprzedaży merchu. Ustalimy sposób prezentacji produktów, obsługi zamówień i przekazywania ich do realizacji bez tworzenia własnego magazynu."
      }
    ],
    pricing: {
      time: "2-4 tygodnie",
      note: "Wycenę przygotuję po krótkiej rozmowie i briefie. Największy wpływ na koszt mają liczba platform, które chcesz połączyć ze stroną, oraz automatyczne sprawdzanie statusu transmisji. Uwzględnię też sposób edycji harmonogramu, bibliotekę klipów i ewentualny sklep. Typowy termin realizacji strony streamera wynosi 2-4 tygodnie, a zakres aplikacji z niestandardowymi integracjami wycenię osobno."
    },
    faq: [
      {
        q: "Ile będzie kosztować moja strona dla widzów i sponsorów?",
        a: "Zależy przede wszystkim od liczby platform i automatycznych integracji. Strona z edytowalnym harmonogramem, klipami i ofertą dla sponsorów ma mniejszy zakres niż aplikacja sprawdzająca status kilku kanałów i obsługująca sklep. Po briefie przygotuję wycenę z opisem funkcji i terminem."
      },
      {
        q: "Ile potrwa moja strona streamera?",
        a: "Typowy termin to 2-4 tygodnie dla strony z harmonogramem, klipami i strefą sponsorską. Jeśli potrzebujesz aplikacji Next.js z niestandardowymi integracjami, zwykle jest to 6-12 tygodni. Dokładny termin ustalę po sprawdzeniu wymagań."
      },
      {
        q: "Czy moja strona może automatycznie pokazywać, że jestem na żywo?",
        a: "Tak, jeśli platforma udostępnia odpowiednie dane i pozwala wykorzystać je na zewnętrznej stronie. W przypadku Twitcha sprawdzę API i wymagania autoryzacji. Możliwości YouTube i Kicka zweryfikuję przed wyceną. Przygotuję też komunikat na wypadek braku danych."
      },
      {
        q: "Czy mogę dodać sklep z merchem?",
        a: "Tak. Mogę połączyć stronę z usługą druku na żądanie, na przykład Printful, albo skierować widzów do sklepu, który już prowadzisz. Zakres integracji, płatności, dostaw i obsługi zamówień ustalimy w briefie."
      },
      {
        q: "Po co mi własna strona, skoro mam Twitcha?",
        a: "Nie musisz przenosić transmisji na własną stronę. Dostajesz jeden adres dla harmonogramu, klipów, Discorda, innych kanałów i oferty sponsorskiej. Możesz kierować tam widzów i marki niezależnie od tego, na której platformie aktualnie nadajesz."
      },
      {
        q: "Czy własna strona może zastąpić panel z linkami?",
        a: "Tak. Mogę przygotować prostą stronę z odnośnikami do Twoich kanałów i społeczności, a później rozbudować ją o harmonogram streamów, archiwum nagrań i strefę sponsorską. Nie musisz zamawiać wszystkich funkcji od razu."
      },
      {
        q: "Co będę opłacać po uruchomieniu strony?",
        a: "Podstawowe koszty utrzymania to domena i hosting. Przy wybranych integracjach mogą pojawić się opłaty za zewnętrzne usługi. Pomogę dobrać hosting, na przykład Hostinger lub cyber_folks, i przed publikacją wskażę, które usługi wymagają odnowienia. Dalsza opieka jest opcjonalna."
      },
      {
        q: "Czy po zmianie nazwy kanału muszę robić stronę od nowa?",
        a: "Nie, jeśli dotychczasowa struktura nadal odpowiada Twoim potrzebom. Mogę zmienić nazwę, kolory, grafikę i odnośniki do kanałów. Przy zmianie domeny przygotuję przekierowania 301 ze starych adresów na nowe."
      },
      {
        q: "Co stanie się ze stroną podczas awarii Twitcha lub YouTube?",
        a: "Harmonogram i treści zapisane na Twoim hostingu mogą nadal działać. Niedostępne mogą być natomiast status transmisji lub osadzone materiały pobierane z platformy. Przygotuję komunikat zastępczy albo zwykły link do kanału, żeby moduł nie pozostawał pusty."
      },
      {
        q: "Czy strona może pokazywać nagrania z Twitcha i YouTube?",
        a: "Tak, w zakresie dopuszczonym przez daną platformę. Mogę przygotować bibliotekę nagrań z podziałem na gry, serie i wydarzenia. Odtwarzacze będą ładowane po kliknięciu, zamiast obciążać stronę już przy pierwszym otwarciu."
      },
      {
        q: "Czym własna strona różni się od gotowego kreatora dla streamerów?",
        a: "Kreator pozwala szybko uruchomić stronę na podstawie dostępnych szablonów, ale ogranicza wybór funkcji. Stronę na zamówienie projektuję pod Twoją markę, harmonogram, kanały i potrzeby sponsorów. Masz większą kontrolę nad wyglądem, strukturą i możliwością rozbudowy."
      },
      {
        q: "Czy sponsorzy zwracają uwagę na stronę streamera?",
        a: "Nie mogę zagwarantować, że własna strona wpłynie na decyzję marki. Mogę natomiast uporządkować zatwierdzone dane o kanale, dostępne formaty współpracy, przykłady działań i kontakt. Dzięki temu sponsor otrzyma informacje potrzebne do oceny propozycji w jednym miejscu."
      },
      {
        q: "Czy mogę sam zmieniać harmonogram?",
        a: "Tak. Przygotuję panel, w którym zmienisz datę, godzinę, strefę czasową, temat i platformę transmisji. Nie będziesz musiał edytować kodu ani przygotowywać nowych grafik. Pokażę Ci obsługę podczas szkolenia online."
      },
      {
        q: "Czy strona zadziała, gdy zmienię platformę streamingową?",
        a: "Treści zapisane na stronie mogą pozostać dostępne, nawet gdy przejdziesz z Twitcha na YouTube albo Kicka. Trzeba jednak zaktualizować odnośniki i sprawdzić integracje. Ustalę, które moduły można podłączyć do nowej platformy, a które wymagają przebudowy."
      }
    ],
    cta: "Podeślij mi linki do swoich kanałów i opisz potrzebne funkcje, a przygotuję wycenę strony streamera.",
    deliverables: [
      {
        label: "Rozkład transmisji",
        body: "Wdrożę harmonogram z dniami, godzinami, strefą czasową, tematami i platformami. Dostaniesz panel do samodzielnej edycji oraz szkolenie online. Zmiana terminu nie będzie wymagała przygotowania nowego obrazka ani ingerencji w kod."
      },
      {
        label: "Integracja transmisji",
        body: "Przygotuję moduł statusu „na żywo” i przejście do aktualnego kanału w zakresie obsługiwanym przez wybraną platformę. Przetestuję pobieranie danych oraz komunikat zastępczy na wypadek awarii zewnętrznej usługi."
      },
      {
        label: "Panel społeczności",
        body: "Zbuduję sekcję z zaproszeniem na Discord, zasadami społeczności i najważniejszymi odnośnikami. Mogę dodać formularz kontaktowy z odpowiednimi informacjami o przetwarzaniu danych oraz zgodami, jeśli będą potrzebne."
      },
      {
        label: "Biblioteka nagrań",
        body: "Przygotuję widok klipów i nagrań podzielonych według gier, serii lub wydarzeń. Materiały osadzę z zewnętrznych platform, z ładowaniem odtwarzacza po kliknięciu. Przed oddaniem sprawdzę wydajność mobilną, celując w Lighthouse 90+."
      },
      {
        label: "Pakiet sponsorski",
        body: "Wdrożę osobną podstronę z profilami kanałów, zatwierdzonymi danymi, formatami współpracy i formularzem zapytania. Przygotuję także podstawy technicznego SEO, w tym strukturę nagłówków, mapę strony i Search Console. GA4 uruchomię dopiero po uzyskaniu zgody na cookies."
      }
    ],
    headings: {
      pains: "Co nie działa na stronach streamerów",
      mustHave: "Czego wymaga strona streamera",
      cases: "Jak podejdę do Twojej strony",
      stack: "Jak tworzę strony dla streamerów",
      pricing: "Ile kosztuje strona dla streamera",
      faq: "Tworzenie stron dla streamerów: pytania"
    },
    process: [
      {
        step: "01",
        title: "Brief i rozmowa",
        body: "Zaczynam od Twoich kanałów na Twitchu, YouTube lub Kicku. Ustalimy, skąd bierzesz harmonogram, jak publikujesz klipy, czy korzystasz z Discorda i jak obsługujesz zapytania sponsorów. Na tej podstawie określę zakres strony, termin i wycenę. Rozmawiasz bezpośrednio ze mną, bo sam projekt wdrażam."
      },
      {
        step: "02",
        title: "Sprawdzenie integracji",
        body: "Zanim zaproponuję automatyczny status transmisji, sprawdzę dokumentację platform, dostępne dane, wymagania autoryzacji i ograniczenia integracji. Ustalimy, które informacje strona pobierze automatycznie, a które będziesz edytować w panelu. Jeśli wybrana funkcja nie jest dostępna, zaproponuję prostszy wariant."
      },
      {
        step: "03",
        title: "Projekt wyglądu",
        body: "Przygotuję makiety w Figmie, zaczynając od widoku na telefonie. Najważniejsze będą najbliższa transmisja, harmonogram, klipy i przejścia do kanałów. Osobno zaprojektuję ścieżkę dla sponsorów. Masz dwie tury poprawek, a kodowanie rozpocznę po Twojej akceptacji projektu."
      },
      {
        step: "04",
        title: "Wdrożenie i testy",
        body: "Zakoduję zaakceptowany projekt, uruchomię panel do edycji harmonogramu i przygotuję ustalone integracje. Po kolejnych etapach dostaniesz link do wersji testowej. Sprawdzę działanie na telefonie, szybkość ładowania, formularze, osadzone nagrania i zachowanie strony przy niedostępności platform."
      },
      {
        step: "05",
        title: "Publikacja i szkolenie",
        body: "Podepnę domenę, przygotuję stronę do publikacji i pokażę Ci online, jak edytować harmonogram, klipy i treści sponsorskie. Po starcie otrzymasz 60 dni gwarancji i bezpłatnych poprawek. Później możesz skorzystać z opcjonalnej opieki w miesięcznym abonamencie, bez umowy na rok."
      }
    ],
    notFor: [
      "Jeśli oczekujesz, że samo uruchomienie strony automatycznie przyprowadzi nowych widzów, nie mogę Ci tego obiecać. Strona ma ułatwiać dostęp do transmisji i informacji o Twojej działalności, a nie zastępować rozwijania kanału.",
      "Jeśli dopiero zaczynasz, nie masz jeszcze harmonogramu ani społeczności i potrzebujesz tylko kilku linków, na początek może wystarczyć prostsza wizytówka lub panel odnośników.",
      "Jeśli chcesz prowadzić sklep z własnym magazynem, samodzielną wysyłką i rozbudowaną obsługą zamówień, potraktuję go jako osobny projekt e-commerce, a nie standardowy element strony streamera."
    ],
    inProgress: {
      "label": "cztery koncepcje na fikcyjnych kanałach",
      "heading": "Moduły, które już działają w moich projektach",
      "body": [
        "Cztery koncepcje na górze strony opierają się na fikcyjnych kanałach, a strony dla streamera nie mam jeszcze w portfolio. Moduły z tych koncepcji opierają się jednak na rozwiązaniach, które zbudowałem już w innych projektach. Dla niemieckiej firmy [Galabau Darius](/projekty/galabau-darius) stworzyłem panel administracyjny z logowaniem i konfigurator działający w czasie rzeczywistym. Podobny panel pozwoli Ci samodzielnie zarządzać harmonogramem transmisji. W serwisie [Kantorymapa](/projekty/kantorymapa) dane z API NBP aktualizują się automatycznie każdego dnia. Ten mechanizm mogę wykorzystać do pobierania statusu Twojego kanału, jeśli platforma udostępnia takie dane.",
        "Elementy działające na żywo znam z własnego projektu [Real-time chat](/projekty/chat-with-friends), wykorzystującego WebSocket. Zaplecze techniczne sekcji z merchem opieram na doświadczeniu zdobytym podczas tworzenia własnego [personalizatora koszulki](/projekty/shirt-personalizer) oraz sklepów WooCommerce [LumiKids](/projekty/lumikids) i Kosmoteka. Każdą stronę przed oddaniem sprawdzam w Lighthouse w trybie mobilnym, dążąc do wyniku wydajności powyżej 90 punktów. Jeśli masz pomysł na własną stronę streamerską, porozmawiajmy o funkcjach, których potrzebujesz, i możliwościach ich wdrożenia."
      ],
      "concept": "streamer"
    },
  },
  {
    slug: "tworzenie-sklepu-internetowego-z-czesciami-samochodowymi",
    title: "Części samochodowe",
    keyword: "sklep internetowy z częściami samochodowymi",
    metaTitle: "Sklep internetowy z częściami samochodowymi na WooCommerce",
    metaDescription: "Sklep internetowy z częściami samochodowymi z doborem po aucie i numerze OEM. Tworzę sklepy WooCommerce z katalogiem części i integracją BaseLinker.",
    h1: "Sklep internetowy z częściami samochodowymi",
    lead: "Tworzę sklepy z częściami samochodowymi, w których klient może znaleźć odpowiednią część po modelu auta, generacji lub numerze katalogowym, a Ty możesz dalej obsługiwać sprzedaż przez BaseLinker. Pracuję z Wrocławia, zdalnie z firmami z całej Polski i z Niemiec.",
    intro: [
      "Sklep internetowy z częściami samochodowymi musi rozwiązać problem, którego nie ma w zwykłym sklepie: klient może znać nazwę części, ale nie wiedzieć, czy pasuje ona do jego samochodu. Szuka zderzaka do Trafica, wybiera niewłaściwą generację albo nie wie, że ta sama część występuje również w Vivaro. Jeśli sprzedajesz na Allegro i chcesz uruchomić własny sklep, dochodzi kolejny problem. Kategorie, nazwy i opisy produktów były przygotowane pod aukcje, a nie pod wygodne przeglądanie katalogu. Buduję [sklepy WooCommerce](/uslugi/sklepy-internetowe-woocommerce) z wyszukiwaniem po aucie i numerach części. Gdy korzystasz z BaseLinkera, uwzględniam też synchronizację danych, żeby uporządkowany katalog nie rozsypał się przy kolejnej aktualizacji. Szczegóły techniczne opisuję w usłudze [integracja WooCommerce z BaseLinker](/uslugi/integracja-woocommerce-z-baselinker).",
      "Przebudowałem sklep [Części Jaworscy](/projekty/czesci-jaworscy) z nowymi i używanymi częściami do samochodów dostawczych. Katalog liczy ponad 11 tysięcy produktów, a dane pochodziły między innymi z Allegro i BaseLinkera. Ponad tysiąc kategorii uporządkowałem w 16 grup części widocznych w menu. Napisałem też reguły rozpoznające modele, generacje i silniki z nazw produktów, dzięki którym poprawiłem przypisania 887 części. Dodałem możliwość ręcznej korekty, której automat nie nadpisuje. Na koniec przeniosłem sklep na nowy serwer razem z zamówieniami, zdjęciami i integracją z BaseLinkerem."
    ],
    pains: [
      {
        title: "Klient nie wie, czy część pasuje do jego auta",
        body: "Masz właściwą część, ale klient jej nie znajduje, bo szuka po modelu samochodu, a produkt ma tylko ogólną nazwę. Nawet prawidłowo nazwany zderzak może występować w kilku generacjach i pasować do bliźniaczych modeli innych marek. Układam katalog tak, żeby klient mógł zacząć od samochodu, a następnie zawęzić wybór do rodzaju części. Na karcie produktu widzi też listę pasujących modeli, zamiast samodzielnie porównywać wszystkie nazwy."
      },
      {
        title: "Kategorie z Allegro tworzą chaos",
        body: "Produkty importowane z aukcji potrafią mieć różne kategorie dla tego samego rodzaju części. Zderzaki są rozrzucone po kilku działach, a nazwy zawierają informacje o aucie, stanie i numerze magazynowym w jednej linijce. Nie przenoszę takiej struktury bezpośrednio do menu sklepu. Oddzielam grupy części od danych źródłowych i sprawdzam, które informacje można bezpiecznie uporządkować automatycznie, a które wymagają Twojej decyzji."
      },
      {
        title: "Synchronizacja psuje ręcznie poprawiony katalog",
        body: "Poprawiasz kategorię lub przypisanie auta w WooCommerce, ale po aktualizacji z BaseLinkera zmiana znika. Dlatego projektuję osobną strukturę nawigacji, której synchronizacja nie nadpisuje. Ręczne poprawki dopasowania części również mogą mieć pierwszeństwo przed automatycznym rozpoznawaniem. Dzięki temu nie musisz ciągle porządkować tych samych produktów."
      },
      {
        title: "Sprzedana część nadal pojawia się w wyszukiwarce",
        body: "W sklepie z częściami używanymi konkretna sztuka może sprzedać się na Allegro, zanim ktoś otworzy jej adres w Twoim sklepie. Usunięcie produktu bez przekierowania prowadzi do błędu 404, czyli niedostępnej strony. Przygotowuję obsługę takich adresów, żeby klient mógł przejść do odpowiedniej grupy części dla swojego modelu i sprawdzić inne dostępne produkty."
      }
    ],
    mustHave: [
      {
        title: "Dobór części po modelu samochodu",
        body: "Klient wybiera markę, model i odpowiednią generację, a następnie grupę części. Tam, gdzie dane na to pozwalają, uwzględniam również rocznik, silnik i modele bliźniacze. Jedna część może mieć przypisanych kilka pasujących samochodów. Nie ograniczam jej sztucznie do jednego modelu tylko dlatego, że występuje on w nazwie aukcji."
      },
      {
        title: "Wyszukiwarka po numerze OEM",
        body: "Warsztat często zna numer oryginalnej części, ale nie jej nazwę handlową. Wyszukiwarka części po numerze OEM, czyli oznaczeniu nadanym przez producenta, powinna uwzględniać również numery oryginałów i zamienników zapisane w danych produktu. Dzięki temu klient może szukać części po konkretnym oznaczeniu, bez przekopywania kategorii."
      },
      {
        title: "Czytelna karta części",
        body: "Rozdzielam informacje o przedmiocie, pasujących samochodach, roczniku, stanie i numerze magazynowym. Klient nie musi wyciągać tych danych z długiego opisu skopiowanego z Allegro. Przy częściach używanych szczególnie ważne są zdjęcia rzeczywistego egzemplarza oraz jednoznaczna informacja o jego stanie. Projektuję układ karty tak, aby te dane można było szybko sprawdzić."
      },
      {
        title: "Aktualne stany i zamówienia",
        body: "Jeśli sprzedajesz równolegle na Allegro, OLX lub innych platformach, własny sklep musi uwzględniać ten sposób pracy. BaseLinker może obsługiwać zamówienia i synchronizację stanów między kanałami. Uwzględniam również to, które pola produktu są aktualizowane z zewnątrz, a które powinny pozostać pod kontrolą sklepu."
      },
      {
        title: "Zachowanie starych adresów",
        body: "Zmiana kategorii i sposobu przeglądania produktów nie powinna pozostawiać niedziałających odnośników. Przygotowuję przekierowania 301, czyli stałe przekierowania ze starych adresów na odpowiednie nowe strony. Dotyczy to kategorii, marek i sprzedanych części, dla których można wskazać właściwą stronę zastępczą. To pomaga zachować ciągłość nawigacji dla klientów i wyszukiwarek."
      },
      {
        title: "Szybkie zapytanie o niedostępną część",
        body: "Nie każdy klient zna numer katalogowy i nie każda część będzie od razu dostępna. Formularz z numerem VIN, czyli identyfikatorem konkretnego pojazdu, pozwala zebrać informacje potrzebne do sprawdzenia dopasowania. Mogę dodać także kontakt przez WhatsApp z przygotowaną treścią wiadomości. Klient ma wtedy prostą drogę do zadania pytania, zamiast kończyć poszukiwania."
      }
    ],
    stack: [
      {
        label: "WooCommerce",
        body: "Buduję sklep na WordPressie i WooCommerce, z własnym motywem bez Elementora. Przygotowuję układ pod katalog części, a nie odwrotnie. Osobno projektuję nawigację po samochodach, grupach produktów i kartach części. Dzięki temu możesz zarządzać ofertą w znanym panelu, a niestandardowe funkcje nie muszą wynikać z ograniczeń gotowego szablonu."
      },
      {
        label: "BaseLinker",
        body: "Uwzględniam BaseLinker jako narzędzie do obsługi zamówień, stanów i sprzedaży na różnych platformach. Sprawdzam, skąd pochodzą dane i które pola są nadpisywane podczas synchronizacji. W razie potrzeby oddzielam strukturę katalogu sklepu od kategorii dostarczanych przez BaseLinker, żeby kolejne aktualizacje nie usuwały przygotowanej nawigacji."
      },
      {
        label: "Wyszukiwarka i dopasowanie do auta",
        body: "Przygotowuję wyszukiwanie po numerze OEM, oryginałach i zamiennikach oraz filtrowanie po samochodzie. Gdy marka, generacja lub silnik występują tylko w nazwie produktu, mogę opracować reguły ich rozpoznawania. Dodaję możliwość sprawdzenia i ręcznej poprawki przypisań, ponieważ automatyczne rozpoznawanie nazw nie zawsze daje jednoznaczny wynik."
      },
      {
        label: "SEO i przekierowania",
        body: "Przygotowuję logiczne adresy kategorii i modeli, nagłówki, mapę strony oraz dane strukturalne pomagające wyszukiwarkom rozumieć zawartość. Ustalam przekierowania ze starych adresów i sprawdzam wydajność sklepu na telefonie. Nie obiecuję konkretnych pozycji w Google, ale uwzględniam techniczne podstawy widoczności już przy projektowaniu katalogu."
      }
    ],
    pricing: {
      time: "6-14 tygodni",
      note: "Koszt stworzenia sklepu zależy przede wszystkim od stanu danych produktowych i złożoności dopasowania części do samochodów. Znaczenie mają również liczba źródeł danych, sposób synchronizacji z BaseLinkerem, wyszukiwarka numerów katalogowych oraz zakres porządkowania istniejących adresów i kategorii."
    },
    faq: [
      {
        q: "Czy mogę uruchomić własny sklep, jeśli sprzedaję głównie na Allegro?",
        a: "Tak. Nie musisz rezygnować z Allegro, żeby prowadzić własny sklep. Możesz zachować dotychczasowe kanały sprzedaży i rozwijać własny katalog, w którym klient szuka części według samochodu. Przy projektowaniu sprawdzam, jak obecnie obsługujesz produkty, zamówienia i stany magazynowe, żeby nie tworzyć drugiego, niezależnego sposobu zarządzania ofertą."
      },
      {
        q: "Czy sklep z częściami samochodowymi może działać na WooCommerce?",
        a: "Tak. Sklep z częściami samochodowymi na WooCommerce może obsługiwać zarówno standardową sprzedaż, jak i katalog z wyborem marki, modelu, generacji i rodzaju części. Sam WooCommerce nie rozwiązuje jednak automatycznie problemu dopasowania produktów do pojazdów. Potrzebne są odpowiednio przygotowane dane oraz funkcje wyszukiwania."
      },
      {
        q: "Czy klient będzie mógł wyszukać część po modelu auta?",
        a: "Tak, jeśli katalog zawiera informacje o zgodności produktów z samochodami. Przygotowuję ścieżkę wyboru marki, modelu i grupy części, z uwzględnieniem generacji. Rocznik i silnik również mogą służyć do doprecyzowania wyników, jeśli dostępne dane pozwalają wiarygodnie je przypisać."
      },
      {
        q: "Czy jedna część może być przypisana do kilku modeli samochodów?",
        a: "Tak. Jest to szczególnie ważne przy samochodach dostawczych. Przykładowo Renault Trafic III, Opel Vivaro B, Fiat Talento i Nissan NV300 mają wiele wspólnych części. Nie oznacza to jednak zgodności każdego elementu. Przygotowuję możliwość przypisania kilku modeli do produktu, a konkretne dopasowania wynikają z danych części."
      },
      {
        q: "Czy wyszukiwarka znajdzie część po numerze OEM?",
        a: "Mogę przygotować wyszukiwanie po numerze OEM, czyli numerze nadanym części przez producenta pojazdu lub podzespołu. Uwzględniam także numery oryginałów i zamienników zapisane w atrybutach produktów. To przydatne szczególnie dla warsztatów i klientów, którzy znają oznaczenie części, ale nie wiedzą, w jakiej kategorii jej szukać."
      },
      {
        q: "Co jeśli marka i model auta są zapisane tylko w nazwie produktu?",
        a: "Mogę przygotować reguły odczytujące te informacje z nazw. W sklepie Części Jaworscy z częściami do samochodów dostawczych zastosowałem takie rozwiązanie do rozpoznawania między innymi generacji, roczników i silników. Reguły poprawiły przypisania 887 części. Nie traktuję jednak automatycznego rozpoznawania jako nieomylnego, dlatego przewiduję ręczną kontrolę i korektę."
      },
      {
        q: "Czy mogę ręcznie poprawić błędne przypisanie części do auta?",
        a: "Tak. Mogę przygotować panel w WordPressie, w którym zmienisz przypisanie konkretnego produktu. W sklepie Części Jaworscy ręczna poprawka jest zapamiętywana i nie zostaje zastąpiona wynikiem automatycznego rozpoznawania nazwy. Dzięki temu raz zweryfikowana część nie wraca do poprzedniego, błędnego przypisania."
      },
      {
        q: "Czy BaseLinker nie nadpisze kategorii uporządkowanych w sklepie?",
        a: "To zależy od sposobu synchronizacji. W sklepie Części Jaworscy BaseLinker nadpisuje kategorie WooCommerce, dlatego przygotowałem osobne grupy części do budowy nawigacji. Są przechowywane niezależnie od synchronizowanych kategorii. Dzięki temu kolejne aktualizacje produktów nie usuwają uporządkowanego menu."
      },
      {
        q: "Czy mogę sprzedawać w jednym sklepie części nowe i używane?",
        a: "Tak. Oba rodzaje produktów mogą działać w jednym katalogu. Ważne jest czytelne oznaczenie stanu części, pokazanie właściwych zdjęć i rozróżnienie produktów, które można kupić ponownie, od pojedynczych egzemplarzy z demontażu. Sposób prezentacji dostosowuję do danych, którymi dysponujesz."
      },
      {
        q: "Co dzieje się ze stroną sprzedanej części używanej?",
        a: "Jeżeli konkretna część została sprzedana i jej karta jest usuwana, mogę przygotować przekierowanie 301. W sklepie Części Jaworscy taki adres prowadzi do grupy części dla tego samego modelu samochodu. Klient nie trafia wtedy na błąd 404, tylko może sprawdzić inne dostępne produkty. Przy projektowaniu ustalam, które adresy należy zachować, a które przekierować."
      },
      {
        q: "Czy mogę przenieść produkty z Allegro do własnego sklepu?",
        a: "Tak, ale samo przeniesienie produktów nie wystarczy, jeśli ich nazwy, kategorie i opisy są niespójne. Sprawdzam, jak rozdzielić dane o samochodzie, rodzaju części, stanie i numerze magazynowym. Następnie przygotowuję strukturę katalogu odpowiednią dla własnego sklepu. Produkty z niejednoznacznymi danymi wskazuję do weryfikacji zamiast przypisywać je na podstawie zgadywania."
      },
      {
        q: "Czy można podłączyć katalog TecDoc lub hurtownię części?",
        a: "Mogę ocenić taką możliwość po sprawdzeniu dokumentacji, dostępnych danych i warunków integracji. Nie wdrażałem dotąd połączenia z TecDoc ani hurtownią Inter Cars, dlatego nie przedstawiam tego jako gotowej funkcji. Najpierw trzeba ustalić, jakie dane są dostępne i jak miałyby współpracować z katalogiem WooCommerce."
      },
      {
        q: "Od czego zależy cena stworzenia sklepu z częściami samochodowymi?",
        a: "Głównym czynnikiem jest stopień uporządkowania danych produktowych. Jeśli produkty mają poprawnie przypisane samochody, kategorie i numery części, mogę wykorzystać te informacje bez rozbudowanego przetwarzania. Jeśli dane są rozproszone między nazwami aukcji, opisami i BaseLinkerem, potrzebne są dodatkowe reguły, kontrola przypisań oraz zabezpieczenie katalogu przed nadpisywaniem."
      },
      {
        q: "Czy mogę sprawdzić sklep przed jego uruchomieniem?",
        a: "Tak. Pracuję na wersji testowej i po każdym etapie udostępniam Ci link do sprawdzenia zmian. Możesz zweryfikować na własnych produktach, czy wybór auta, wyszukiwarka i karty części działają zgodnie z ustaleniami. Dopiero po odbiorze przygotowuję uruchomienie na właściwej stronie. Pokazuję też, jak obsługiwać katalog i ręcznie poprawiać dane."
      }
    ],
    cta: "Pokaż mi swój katalog części.",
    deliverables: [
      {
        label: "Sklep WooCommerce",
        body: "Własny motyw, widoki kategorii, lista produktów, karta części, koszyk i proces zamówienia. Układ sklepu dostosowuję do wyszukiwania części i sposobu obsługi Twojej sprzedaży."
      },
      {
        label: "Uporządkowany katalog",
        body: "Struktura marek, modeli, generacji i grup części. Przygotowuję reguły przypisania produktów, rozdzielam potrzebne dane oraz wskazuję przypadki wymagające ręcznej weryfikacji."
      },
      {
        label: "Wyszukiwanie i zapytania",
        body: "Wyszukiwarka numerów części, dobór po samochodzie, blok pasujących modeli i uzgodnione formularze zapytań o części, których klient nie znalazł."
      },
      {
        label: "Synchronizacja i adresy",
        body: "Przygotowanie sklepu do współpracy z istniejącym sposobem obsługi BaseLinkera, ochrona danych katalogowych przed nadpisaniem oraz mapa przekierowań ze starych adresów."
      },
      {
        label: "Testy, szkolenie i poprawki",
        body: "Wersja testowa do odbioru, sprawdzenie działania sklepu, szkolenie online z edycji treści oraz 60 dni gwarancji i bezpłatnych poprawek po uruchomieniu."
      }
    ],
    headings: {
      pains: "Co nie działa w sklepach z częściami",
      mustHave: "Czego wymaga sklep z częściami samochodowymi",
      cases: "Sklepy z częściami, które robię",
      stack: "Jak buduję sklep z częściami",
      pricing: "Ile kosztuje sklep z częściami samochodowymi",
      faq: "Sklep internetowy z częściami samochodowymi: pytania"
    },
    process: [
      {
        step: "01",
        title: "Sprawdzam, jak sprzedajesz części",
        body: "Zaczynam od rozmowy o Twoim asortymencie, kanałach sprzedaży i problemach klientów. Sprawdzam, czy masz jeden magazyn, jak obsługujesz części używane i nowe oraz gdzie aktualnie zarządzasz produktami. Ustalam, co klient powinien wiedzieć o samochodzie, żeby znaleźć pasującą część. Na tej podstawie przygotowuję zakres prac i wycenę."
      },
      {
        step: "02",
        title: "Analizuję katalog i źródła danych",
        body: "Przeglądam przykładowe produkty, kategorie, atrybuty i opisy. Sprawdzam, czy marka, model, generacja i numery części znajdują się w osobnych polach, czy tylko w nazwach aukcji. Rozpoznaję duplikaty i niejednoznaczne przypisania. Ustalam również zasady synchronizacji, zanim zacznę zmieniać strukturę katalogu."
      },
      {
        step: "03",
        title: "Projektuję sposób szukania części",
        body: "Przygotowuję makiety w Figmie, obejmujące menu, wybór auta, listę części i kartę produktu. Pokazuję Ci, jak klient przechodzi od modelu samochodu do odpowiedniej grupy. Uwzględniam dwie tury poprawek projektu. Kodowanie rozpoczynam po Twojej akceptacji, żeby nie budować funkcji na podstawie nieuzgodnionych założeń."
      },
      {
        step: "04",
        title: "Buduję i sprawdzam sklep",
        body: "Pracuję na wersji testowej, więc zmiany nie trafiają od razu do działającej sprzedaży. Wdrażam katalog, wyszukiwarkę, przypisania pojazdów i uzgodnione mechanizmy synchronizacji. Sprawdzam działanie na przykładach rzeczywistych produktów, szczególnie przy różnych generacjach i modelach bliźniaczych. Po każdym etapie otrzymujesz link do sprawdzenia postępów."
      },
      {
        step: "05",
        title: "Uruchamiam sklep i pokazuję obsługę",
        body: "Po odbiorze przygotowuję uruchomienie, sprawdzam przekierowania, zamówienia i działanie katalogu. Pokazuję Ci, jak poprawić przypisanie auta, edytować produkt i rozpoznać dane, których nie należy zmieniać ręcznie. Przeprowadzam szkolenie online. Po starcie obowiązuje 60 dni gwarancji i bezpłatnych poprawek, a dalsza opieka pozostaje opcjonalna."
      }
    ],
    notFor: [
      "Jeśli potrzebujesz wyłącznie prostego katalogu kilku produktów bez dopasowania do samochodu, rozbudowana wyszukiwarka i przebudowa danych mogą być zbędnym kosztem, dlatego zaproponuję prostszy zakres sklepu.",
      "Jeśli oczekujesz gotowego podłączenia hurtowni Inter Cars lub katalogu TecDoc, najpierw muszę ocenić dokumentację i możliwości integracji, ponieważ nie mam jeszcze takiego wdrożenia w swoich realizacjach.",
      "Jeśli zależy Ci tylko na szybkim przeniesieniu aukcji bez sprawdzenia kategorii, zgodności części i synchronizacji, nie będę przedstawiał takiego importu jako gotowego, uporządkowanego sklepu."
    ]
  },
  {
    slug: "strony-wordpress-wroclaw",
    title: "Strony WordPress Wrocław",
    local: { city: "Wrocław" },
    keyword: "strony WordPress Wrocław",
    metaTitle: "Strony WordPress Wrocław | Marcin Siwonia, freelancer",
    metaDescription: "Tworzę strony WordPress we Wrocławiu na własnym motywie, bez Elementora. Zobacz realizacje, sklepy WooCommerce i zasady bezpośredniej współpracy.",
    h1: "Strony WordPress Wrocław",
    lead: "Tworzę strony WordPress dla firm z Wrocławia na własnym motywie, bez Elementora i ciężkich kreatorów. Sam piszę kod, rozmawiam z klientem i dbam o szybkość strony, techniczne SEO oraz wygodną edycję treści.",
    intro: [
      "Strony WordPress we Wrocławiu tworzę jako niezależny programista z działalnością w tym mieście. Nazywam się Marcin Siwonia i komercyjnie tworzę strony internetowe od 2020 roku. W latach 2020-2022 pracowałem jako frontend developer w software house we Wrocławiu, a od końca 2022 roku działam jako freelancer. Projektuję i programuję strony WordPress, sklepy WooCommerce oraz rozwiązania na zamówienie. Nie przekazuję projektu anonimowemu zespołowi: od pierwszej rozmowy po wdrożenie masz kontakt bezpośrednio ze mną. Współpracuję z firmami z Wrocławia, całej Polski i Niemiec.",
      "Jedną z moich wrocławskich realizacji jest strona [Apartamentów Złota Grota](/projekty/apartamenty-zlota-grota) na Starym Mieście. Przygotowałem stronę WordPress dla apartamentów z jacuzzi, z rezerwacją bezpośrednią bez prowizji dla portalu i samodzielnym zameldowaniem. Realizuję też większe projekty sprzedażowe. Dla firmy [Części Jaworscy](/projekty/czesci-jaworscy) z Pakszyna pod Gnieznem przebudowałem sklep WooCommerce z ponad 11 tysiącami części do busów: dobór części po marce, modelu i generacji, wyszukiwarka po numerze OEM, BaseLinker i Allegro bez przerwy w sprzedaży, a na koniec przeniesienie sklepu na nowy serwer z ponad tysiącem zamówień.",
    ],
    pains: [
      { title: "Wolna strona na telefonie", body: "Strona otwiera się długo, szczególnie na telefonie. Ciężki motyw i rozbudowany kreator potrafią spowolnić ją jeszcze bardziej. Tworzę strony na własnym motywie WordPress, bez Elementora. Przed oddaniem projektu dążę do wyniku Lighthouse 90+ na telefonie i LCP poniżej 2,5 sekundy." },
      { title: "Każda zmiana treści wymaga programisty", body: "Zmiana opisu usługi, nagłówka czy zdjęcia nie powinna wymagać edytowania kodu. Przygotowuję strony WordPress, w których treściami zarządzasz sam w panelu. Po wdrożeniu przeprowadzam szkolenie z obsługi, żeby codzienne zmiany nie wymagały mojego udziału." },
      { title: "Strona bez technicznych podstaw SEO", body: "Brak uporządkowanych nagłówków, mapy strony czy danych strukturalnych utrudnia wyszukiwarkom zrozumienie witryny. Przy tworzeniu strony zajmuję się technicznymi podstawami SEO i konfiguracją Google Search Console. Nie obiecuję konkretnych pozycji w Google, bo samo wdrożenie techniczne ich nie gwarantuje." },
      { title: "Trudny kontakt z wykonawcą", body: "Współpraca komplikuje się, gdy ustalenia przechodzą przez kilka osób, a programista nie uczestniczy w rozmowach. U mnie rozmawiasz bezpośrednio z osobą, która pisze kod. Prowadzę ograniczoną liczbę projektów jednocześnie, a po każdym etapie udostępniam link do wersji testowej." },
    ],
    mustHave: [
      { title: "Strona na własnym motywie", body: "Sam programuję motyw dopasowany do projektu, bez Elementora i ciężkich kreatorów. Nie opieram realizacji na gotowym szablonie, do którego trzeba dopasowywać treści. Dostajesz stronę WordPress, której kod przygotowuję osobiście." },
      { title: "Samodzielna edycja treści", body: "Po wdrożeniu zarządzasz treściami z poziomu panelu WordPress. Nie musisz znać programowania, żeby zmienić teksty czy zdjęcia. W ramach oddania strony przeprowadzam szkolenie z jej obsługi." },
      { title: "Optymalizacja wydajności", body: "Przed oddaniem strony pracuję nad wynikiem Lighthouse 90+ na telefonie i LCP poniżej 2,5 sekundy. To cele techniczne realizacji, a nie obietnica identycznych pomiarów w każdych warunkach. Mogę też przyspieszyć istniejącą stronę WordPress." },
      { title: "Techniczne podstawy SEO", body: "Przygotowuję strukturę nagłówków, mapę strony, dane strukturalne i Google Search Console. Zajmuję się elementami technicznymi, na które mam wpływ przy wdrożeniu. Nie deklaruję gwarantowanego miejsca w wynikach wyszukiwania." },
      { title: "Dostępność i obsługa klawiaturą", body: "Przy tworzeniu strony uwzględniam zasady dostępności WCAG, między innymi obsługę klawiaturą i czytelność formularzy. Ze strony mają wygodnie korzystać także osoby, które nie używają myszy." },
      { title: "Bezpośredni kontakt i podgląd postępów", body: "Od rozmowy o zakresie po oddanie strony współpracujesz ze mną, bez opiekuna klienta i pośredników. Po każdym etapie przesyłam link do wersji testowej, na której sprawdzasz postępy. Cały projekt mogę przeprowadzić zdalnie, także dla firmy spoza Wrocławia." },
    ],
    stack: [
      { label: "WordPress na własnym motywie", body: "Tworzę strony internetowe WordPress dla firm, które chcą samodzielnie zarządzać treścią i nie potrzebują ciężkiego kreatora wizualnego. Piszę własny motyw zamiast budować stronę w Elementorze. Pracuję też z Next.js, a technologię dobieram do zakresu projektu." },
      { label: "Sklepy WooCommerce", body: "Tworzę sklepy WooCommerce dla firm z Wrocławia i zdalnie dla firm z innych miejscowości. Wdrażam płatności oraz integracje z InPostem, BaseLinkerem i Allegro. Przykładem jest przebudowa sklepu Części Jaworscy z ponad 11 tysiącami produktów, wyszukiwarką numerów OEM i doborem części do konkretnych modeli busów." },
      { label: "Wtyczki WordPress na zamówienie", body: "Tworzę wtyczki WordPress dopasowane do potrzeb projektu. Jeśli standardowe funkcje WordPressa lub WooCommerce nie wystarczają, przygotowuję brakujące rozwiązanie w kodzie. Zakres działania wtyczki ustalam na podstawie wymagań konkretnego projektu." },
      { label: "SEO techniczne i wydajność", body: "Zajmuję się przyspieszaniem stron WordPress i technicznymi elementami SEO: wynikiem Lighthouse, LCP, strukturą nagłówków, mapą strony, danymi strukturalnymi i Google Search Console. Uwzględniam też dostępność WCAG, w tym nawigację klawiaturą i czytelne formularze." },
    ],
    pricing: {
      time: "2-6 tygodni",
      note: "Koszt strony WordPress zależy od zakresu projektu, potrzebnych funkcji, liczby podstron i integracji z innymi systemami. Inaczej wyceniam stronę firmową z edycją treści, a inaczej sklep WooCommerce z wyszukiwarką produktów, integracją z BaseLinkerem czy wtyczką na zamówienie. Wycenę przygotowuję po rozmowie o wymaganiach, kiedy wiem, co mam zaprogramować. Prosta wizytówka zajmuje zwykle 2-3 tygodnie, typowa strona firmowa 4-6 tygodni, a sklep dłużej.",
    },
    headings: {
      pains: "Kiedy firmowa strona WordPress wymaga zmian?",
      mustHave: "Co dostajesz, zamawiając stronę WordPress we Wrocławiu",
      cases: "Strony WordPress i sklepy z mojego portfolio",
      stack: "WordPress we Wrocławiu: strony, sklepy i wtyczki",
      pricing: "Ile trwa i od czego zależy koszt strony WordPress we Wrocławiu?",
      faq: "Strony WordPress Wrocław: pytania",
    },
    process: [
      { step: "01", title: "Rozmowa o projekcie", body: "Zaczynam od rozmowy online o firmie, zakresie strony i funkcjach, których potrzebujesz. Ustalam, czy chodzi o stronę firmową, sklep WooCommerce czy rozwiązanie na zamówienie. Rozmawiam bezpośrednio z osobą decyzyjną, żeby ustalenia nie przechodziły przez pośredników." },
      { step: "02", title: "Zakres i termin", body: "Na podstawie rozmowy określam zakres prac i termin realizacji. Termin podaję po poznaniu wymagań, a nie przed ustaleniem, co dokładnie mam przygotować." },
      { step: "03", title: "Programowanie strony", body: "Sam piszę kod i przygotowuję motyw WordPress bez Elementora. Jeśli realizacja obejmuje sklep, zajmuję się też funkcjami WooCommerce i uzgodnionymi integracjami. Nie przekazuję programowania innemu zespołowi." },
      { step: "04", title: "Wersja testowa", body: "Po każdym etapie udostępniam link do wersji testowej, na której sprawdzasz postępy i zgłaszasz uwagi. Przed oddaniem sprawdzam wydajność, techniczne SEO i dostępność strony." },
      { step: "05", title: "Wdrożenie i szkolenie", body: "Po zakończeniu prac uruchamiam stronę i pokazuję, jak samodzielnie edytować treści w panelu. Jeśli potrzebujesz dalszego wsparcia, mogę zająć się stroną po wdrożeniu, bez umowy na rok." },
    ],
    notFor: [
      "Zleceń polegających wyłącznie na podmianie tekstów w gotowym motywie z Elementorem. Tworzę strony na własnym motywie i sam odpowiadam za kod.",
      "Projektów, w których nie mogę rozmawiać z osobą podejmującą decyzje. Bezpośredni kontakt jest częścią mojego sposobu pracy.",
      "Stron „na wczoraj” bez przygotowanych treści. Termin ustalam po rozmowie o zakresie, z czasem na przygotowanie i sprawdzenie wdrożenia.",
    ],
    faq: [
      { q: "Ile kosztuje strona WordPress we Wrocławiu?", a: "Koszt zależy od zakresu strony, wymaganych funkcji i integracji. Prosta strona firmowa i rozbudowany sklep WooCommerce to zupełnie inna ilość pracy. Każde zlecenie wyceniam indywidualnie po rozmowie o wymaganiach, dlatego nie podaję jednej ceny dla wszystkich stron." },
      { q: "Czy muszę spotkać się osobiście, żeby zamówić stronę?", a: "Nie. Cały proces prowadzę online, od pierwszej rozmowy po szkolenie z obsługi WordPressa. Po każdym etapie udostępniam link do wersji testowej. Tak współpracuję również z klientami spoza Wrocławia, na przykład z Łodzi, gdzie przygotowałem stronę WordPress dla [kancelarii adwokackiej Marii Piontek](/projekty/kancelaria-mpiontek)." },
      { q: "Freelancer czy agencja z Wrocławia: co wybrać?", a: "To zależy od zakresu projektu i sposobu współpracy, którego potrzebujesz. W agencji nad realizacją pracuje kilka osób, a u mnie rozmawiasz bezpośrednio z programistą, który robi stronę. W latach 2020-2022 pracowałem jako frontend developer w software house we Wrocławiu, a od końca 2022 roku działam samodzielnie. Prowadzę ograniczoną liczbę projektów jednocześnie i nie udaję wieloosobowego zespołu." },
      { q: "Ile trwa zrobienie strony WordPress?", a: "Prosta wizytówka firmowa zajmuje zwykle 2-3 tygodnie, a typowa strona firmowa 4-6 tygodni. Sklep WooCommerce wymaga więcej czasu, szczególnie gdy potrzebne są integracje, niestandardowe funkcje albo przeniesienie istniejącego sklepu. Dokładny termin podaję po omówieniu zakresu prac." },
      { q: "Czy zajmiesz się stroną po wdrożeniu?", a: "Tak. Prowadzę [stałą opiekę nad stronami WordPress](/uslugi/opieka-wordpress) bez umowy na rok i przyspieszam istniejące witryny. Po oddaniu nowej strony przeprowadzam szkolenie, żebyś mógł samodzielnie zarządzać treściami." },
      { q: "Czy przeniesiesz moją obecną stronę na nowy WordPress bez utraty pozycji?", a: "Przy przebudowie dbam o techniczne podstawy SEO: strukturę nagłówków, mapę strony, dane strukturalne i Google Search Console. Zakres przenosin, w tym przekierowania starych adresów, ustalam po zapoznaniu się z obecną witryną. Zachowania pozycji w Google nie mogę jednak zagwarantować, bo zależy ono także od czynników poza samą stroną." },
      { q: "Czy tworzysz sklepy WooCommerce z integracją BaseLinker i Allegro?", a: "Tak. Robię sklepy WooCommerce z integracjami BaseLinker, Allegro, InPost i systemami płatności. W sklepie Części Jaworscy przebudowałem katalog ponad 11 tysięcy części do busów, wdrożyłem wyszukiwanie po numerze OEM i dobór części po pojeździe. Prace przebiegły bez przerwy w sprzedaży, a przeniesienie na nowy serwer objęło ponad tysiąc zamówień. Więcej opisuję na stronie [sklepy WooCommerce Wrocław](/sklepy-woocommerce-wroclaw)." },
      { q: "Czy zrobisz stronę WordPress dla firmy spoza Wrocławia?", a: "Tak. Mam działalność we Wrocławiu, ale pracuję z firmami z całej Polski i z Niemiec. Wszystkie ustalenia prowadzę online, a postępy pokazuję na wersjach testowych. Zakres usługi opisuję szerzej na stronie [tworzenie stron WordPress](/uslugi/tworzenie-stron-wordpress)." },
    ],
    cta: "Opisz mi swoją stronę albo sklep WooCommerce, a porozmawiamy o zakresie, terminie i wycenie projektu.",
  },
  {
    slug: "sklepy-woocommerce-wroclaw",
    title: "Sklepy WooCommerce Wrocław",
    local: {
      city: "Wrocław"
    },
    keyword: "sklepy WooCommerce Wrocław",
    metaTitle: "Sklepy WooCommerce Wrocław | Marcin Siwonia, freelancer",
    metaDescription: "Tworzę sklepy WooCommerce we Wrocławiu na własnym motywie WordPress. Integruję płatności, InPost, BaseLinker i Allegro. 60 dni gwarancji po wdrożeniu.",
    "h1": "Sklepy WooCommerce Wrocław",
    lead: "Projektuję i programuję sklepy WooCommerce na własnym motywie WordPress, bez Elementora i gotowych szablonów. Od projektu w Figmie po integracje i uruchomienie pracujesz bezpośrednio ze mną.",
    intro: [
      "Sklepy WooCommerce we Wrocławiu tworzę jako niezależny programista WordPress i WooCommerce. Nazywam się Marcin Siwonia, prowadzę działalność we Wrocławiu i komercyjnie tworzę strony oraz sklepy od 2020 roku. W latach 2020-2022 pracowałem jako frontend developer w miejscowym software house, a od końca 2022 działam jako freelancer. Sam projektuję rozwiązania, piszę kod i rozmawiam z klientem. Nie przekazuję projektu handlowcowi ani kolejnemu wykonawcy. Prowadzę ograniczoną liczbę realizacji jednocześnie, a po każdym etapie udostępniam link do wersji testowej.",
      "W sklepie [Części Jaworscy](/projekty/czesci-jaworscy) z Pakszyna pod Gnieznem pracowałem nad katalogiem ponad 11 tysięcy części do busów Renault, Ford, Opel, Nissan i Fiat. Wdrożyłem dobór części według marki, modelu i generacji oraz wyszukiwarkę po numerze OEM. Przeniosłem sklep z ponad tysiącem zamówień od poprzedniego wykonawcy na nowy serwer, zachowując ciągłość sprzedaży przez BaseLinkera i Allegro. W [Kosmotece](/projekty/kosmoteka), sklepie z teleskopami i sprzętem obserwacyjnym, przygotowałem karty produktów z logo marek i parametrami technicznymi, przycisk zakupu widoczny podczas przewijania na telefonie oraz automatyczne zdjęcia produktów z przezroczystym tłem. Połączyłem też sklep z katalogiem hurtowni przez BaseLinker.",
      "Wdrażam płatności Przelewy24, Stripe i BLIK, dostawy InPost oraz [integracje z BaseLinkerem i Allegro](/uslugi/integracja-woocommerce-z-baselinker). Przygotowuję [feed produktowy do Google Merchant Center](/uslugi/google-merchant-center-woocommerce), aby produkty mogły trafiać do Zakupów Google. Konfiguruję również GA4 z Consent Mode v2. W sklepie LumiKids, który sprzedaje odzież dziecięcą także na Allegro, wdrożyłem przypomnienia o porzuconych koszykach, opinie po zakupie, feed produktowy oraz warianty rozmiarów ze stanami magazynowymi."
    ],
    pains: [
      {
        title: "Stany magazynowe i zamówienia nie zgadzają się z Allegro",
        body: "Sklep sprzedaje ten sam produkt przez własną witrynę i Allegro, ale informacje o zamówieniach oraz dostępności wymagają uporządkowania. Wdrażam połączenie WooCommerce z BaseLinkerem i Allegro. Przygotowałem również zabezpieczenie zamówień za pobraniem przed błędną zmianą statusu przez integrację, która mogła anulować opłacone zamówienie."
      },
      {
        title: "Sklep działa wolno na telefonie",
        body: "Klient przegląda produkty na telefonie, ale musi czekać na załadowanie kolejnych widoków. Projektuję interfejs najpierw z myślą o urządzeniach mobilnych i piszę własny motyw WordPress bez Elementora. Przed oddaniem sklepu dążę do wyniku Lighthouse 90+ na telefonie oraz LCP poniżej 2,5 sekundy."
      },
      {
        title: "Gotowy szablon ogranicza potrzebne funkcje",
        body: "Karta produktu wymaga dodatkowych parametrów, a dostępny szablon nie pozwala wygodnie ich przedstawić. Buduję widoki produktu i koszyka pod konkretny katalog. Gdy standardowe możliwości WooCommerce nie wystarczają, programuję własną wtyczkę zamiast uzależniać funkcję od ograniczeń gotowego motywu."
      },
      {
        title: "Poprzedni wykonawca zniknął po wdrożeniu",
        body: "Sklep już działa, ale błędów i zmian nie ma kto obsłużyć. Przejmuję realizacje po innych wykonawcach, analizuję istniejące rozwiązania i naprawiam to, co nie działa. Po uruchomieniu własnego wdrożenia zapewniam 60 dni gwarancji i bezpłatnych poprawek, a później mogę prowadzić opcjonalną opiekę techniczną."
      }
    ],
    mustHave: [
      {
        title: "Indywidualny projekt sklepu w Figmie",
        body: "Przygotowuję widoki sklepu z myślą o telefonach, zanim rozpocznę programowanie. Pokazuję projekt do oceny i uwzględniam dwie tury poprawek przed kodowaniem. Karta produktu oraz koszyk powstają z uwzględnieniem konkretnego katalogu i sposobu sprzedaży."
      },
      {
        title: "Własny motyw WordPress bez Elementora",
        body: "Programuję nowy sklep na autorskim motywie, bez gotowego szablonu. Przygotowuję również panel edycji do potrzeb właściciela sklepu. Po wdrożeniu możesz samodzielnie zmieniać produkty, ceny, zdjęcia i treści bez angażowania mnie do każdej aktualizacji."
      },
      {
        title: "Integracje płatności, dostaw i kanałów sprzedaży",
        body: "Podłączam Przelewy24, Stripe, BLIK i InPost. Integruję WooCommerce z BaseLinkerem, a przez niego z Allegro. Mogę również przygotować połączenie z katalogiem hurtowni, tak jak zrobiłem to w sklepie Kosmoteka."
      },
      {
        title: "Funkcje dopasowane do procesu zakupowego",
        body: "Programuję rozwiązania, których nie zapewnia standardowa konfiguracja sklepu. Wdrożyłem przypomnienia o porzuconym koszyku z linkiem przywracającym jego zawartość oraz prośby o opinię wysyłane 7 dni po realizacji zamówienia z jednorazowym kodem rabatowym. Przygotowałem też opinie oznaczone jako zweryfikowany zakup. Mam ponad 40 własnych wtyczek i mu-pluginów działających w 9 serwisach."
      },
      {
        title: "Techniczne SEO sklepu internetowego",
        body: "Przygotowuję strukturę kategorii, adresy produktów, mapę strony i dane strukturalne zawierające markę, SKU, EAN oraz MPN. Przy zmianach w katalogu wdrażam przekierowania 301. Zajmuję się techniczną stroną SEO, ale nie obiecuję konkretnych pozycji w wynikach Google."
      },
      {
        title: "Szkolenie i wsparcie po uruchomieniu",
        body: "Pokazuję online, jak obsługiwać zamówienia oraz samodzielnie edytować produkty i treści. Po uruchomieniu zapewniam 60 dni gwarancji i bezpłatnych poprawek. Później możesz wybrać opiekę techniczną w miesięcznym abonamencie bez konieczności podpisywania umowy na rok."
      }
    ],
    stack: [
      {
        label: "WooCommerce na własnym motywie WordPress",
        body: "Sklepy WooCommerce opieram na własnym kodzie zamiast Elementora i gotowych szablonów. WooCommerce obsługuje sprzedaż, a autorski motyw pozwala mi przygotować kartę produktu, koszyk i panel edycji pod konkretny sklep. Właściciel może samodzielnie zarządzać katalogiem."
      },
      {
        label: "Integracje sprzedażowe",
        body: "Łączę WooCommerce z Przelewy24, Stripe, BLIK, InPost, BaseLinkerem i Allegro. Przygotowuję feed produktowy dla Google Merchant Center oraz konfigurację GA4 z Consent Mode v2. Wdrożenie WooCommerce może obejmować również przeniesienie istniejącego katalogu z innej platformy i przekierowania 301."
      },
      {
        label: "Własne wtyczki WooCommerce",
        body: "Gdy sklep potrzebuje niestandardowej funkcji, piszę dedykowaną wtyczkę. Wśród moich realizacji są mechanizmy odzyskiwania porzuconych koszyków, automatyczne prośby o opinie, oznaczenia zweryfikowanych zakupów i ochrona statusów zamówień przed błędami integracji. Ponad 40 własnych wtyczek i mu-pluginów wykorzystuję w 9 serwisach."
      },
      {
        label: "WooCommerce zamiast Shopera czy Shopify",
        body: "WooCommerce jest wtyczką do WordPressa. Sklep i jego kod należą do klienta, działają na wybranym przez niego hostingu, a sama platforma sklepowa nie wymaga abonamentu. Mogę dopisywać własne funkcje bez ograniczeń narzucanych przez platformę. Shoper i Shopify pozwalają szybciej rozpocząć sprzedaż i zapewniają hosting w abonamencie, ale niestandardowe rozwiązania ograniczają możliwości platformy i jej aplikacji. Dla bardzo małego sklepu z kilkoma produktami i bez integracji takie rozwiązanie może być prostsze."
      }
    ],
    pricing: {
      time: "6-14 tygodni",
      note: "Koszt zależy od wielkości katalogu, liczby indywidualnych widoków, zakresu integracji, niestandardowych funkcji oraz tego, czy buduję sklep od początku, czy przejmuję istniejące rozwiązanie. Znaczenie mają również funkcje B2B, wersje językowe i migracja danych. Nie podaję jednej stawki dla każdego sklepu, ponieważ wdrożenie prostego katalogu i rozbudowanego systemu sprzedaży wymaga innego zakresu pracy. Przygotowuję indywidualną wycenę po rozmowie i otrzymaniu briefu. Mniejszy sklep realizuję zwykle w 6-8 tygodni. Średni projekt obejmujący funkcje B2B, wersje językowe i migrację zajmuje zazwyczaj 10-14 tygodni. Dokładny termin określam po rozmowie o zakresie prac."
    },
    headings: {
      pains: "Jakie problemy rozwiązuję w sklepach WooCommerce we Wrocławiu?",
      mustHave: "Co otrzymujesz przy tworzeniu sklepu WooCommerce we Wrocławiu?",
      cases: "Sklepy WooCommerce z mojego portfolio",
      stack: "WooCommerce, integracje i własny kod sklepu",
      pricing: "Ile trwa i od czego zależy koszt sklepu WooCommerce?",
      faq: "Sklepy WooCommerce Wrocław: pytania"
    },
    process: [
      {
        step: "01",
        title: "Rozmowa o sklepie i zakresie prac",
        body: "Rozmawiam z Tobą online o katalogu produktów, procesie zamawiania, integracjach i potrzebnych funkcjach. Ustalam, czy projekt dotyczy nowego sklepu, przejęcia istniejącego wdrożenia czy migracji na WooCommerce. Na podstawie rozmowy i briefu przygotowuję wycenę oraz termin realizacji."
      },
      {
        step: "02",
        title: "Projekt widoków w Figmie",
        body: "Projektuję wygląd sklepu ze szczególnym uwzględnieniem telefonów. Przygotowuję widoki produktów i koszyka, a następnie udostępniam je do oceny. Przed rozpoczęciem kodowania przewiduję dwie tury poprawek."
      },
      {
        step: "03",
        title: "Programowanie motywu i funkcji",
        body: "Piszę własny motyw WordPress i przygotowuję WooCommerce pod uzgodniony katalog. Tworzę potrzebne funkcje, a gdy wymaga tego projekt, również autorskie wtyczki. Po etapie prac udostępniam link do wersji testowej, aby można było sprawdzić postępy."
      },
      {
        step: "04",
        title: "Integracje i przygotowanie do uruchomienia",
        body: "Wdrażam ustalone płatności, dostawy, połączenia sprzedażowe i elementy SEO technicznego. Sprawdzam działanie sklepu, a w przypadku migracji przygotowuję przekierowania 301. Przed oddaniem dążę do Lighthouse 90+ na telefonie oraz LCP poniżej 2,5 sekundy."
      },
      {
        step: "05",
        title: "Uruchomienie, szkolenie i gwarancja",
        body: "Uruchamiam sklep i przeprowadzam szkolenie online z obsługi produktów, zamówień oraz treści. Przez pierwsze 60 dni zapewniam gwarancję i bezpłatne poprawki. Po tym okresie możesz skorzystać z opcjonalnej opieki technicznej rozliczanej miesięcznie."
      }
    ],
    notFor: [
      "Nie realizuję projektów polegających wyłącznie na podmianie zdjęć i treści w gotowym motywie z Elementorem. Nowe sklepy buduję na własnym motywie WordPress.",
      "Nie podejmuję projektów, w których nie ma osoby decyzyjnej odpowiedzialnej za akceptację zakresu i kolejnych etapów prac.",
      "Nie przyjmuję zleceń wymagających uruchomienia sklepu na następny dzień, gdy nie są jeszcze przygotowane produkty i zdjęcia."
    ],
    faq: [
      {
        q: "Ile kosztuje sklep WooCommerce we Wrocławiu?",
        a: "Wycenę przygotowuję indywidualnie po rozmowie i briefie. Uwzględniam wielkość katalogu, projekt widoków, liczbę integracji, funkcje niestandardowe i ewentualną migrację danych. Rozbudowany sklep z B2B i wersjami językowymi wymaga innego zakresu prac niż mniejszy sklep bez dodatkowych funkcji."
      },
      {
        q: "Czy przejmujesz sklepy po poprzedniej agencji?",
        a: "Tak. Przejmuję sklepy po innych wykonawcach i naprawiam elementy, które nie działają prawidłowo. Mogę również przenieść sklep z innej platformy na WooCommerce z przekierowaniami 301. W przypadku Części Jaworscy przeniosłem sklep z ponad tysiącem zamówień na nowy serwer, zachowując ciągłość sprzedaży przez BaseLinkera i Allegro."
      },
      {
        q: "Czy zajmujesz się też SEO, czy tylko programowaniem?",
        a: "Zajmuję się również technicznym SEO sklepów WooCommerce. Przygotowuję strukturę kategorii, adresy URL, mapę strony, dane strukturalne produktów z marką, SKU, EAN i MPN oraz przekierowania 301. Nie obiecuję konkretnych pozycji w Google."
      },
      {
        q: "Jak szybko możesz zacząć?",
        a: "Prowadzę ograniczoną liczbę projektów jednocześnie, dlatego termin rozpoczęcia zależy od aktualnej dostępności. Mogę go określić po rozmowie o zakresie prac. Nie przyjmuję projektów wymagających natychmiastowego startu bez przygotowanych produktów i zdjęć."
      },
      {
        q: "Czy pracujesz tylko z firmami z Wrocławia?",
        a: "Nie. Prowadzę działalność we Wrocławiu, ale współpracuję również z firmami z całej Polski i Niemiec. Cały proces mogę przeprowadzić zdalnie. Rozmawiam z klientem online, po każdym etapie udostępniam wersję testową, a po uruchomieniu prowadzę szkolenie przez internet. Jeśli szukasz programisty WooCommerce we Wrocławiu, nie musisz organizować spotkań stacjonarnych, aby przeprowadzić projekt."
      },
      {
        q: "WooCommerce, Shoper czy Shopify: co wybrać?",
        a: "WooCommerce wybieram do projektów, w których istotna jest własność sklepu i kodu, możliwość korzystania z wybranego hostingu oraz swoboda programowania dodatkowych funkcji. Nie ma abonamentu za samą platformę sklepową. Shoper i Shopify zapewniają szybszy start i hosting w abonamencie, ale rozwój niestandardowych funkcji zależy od ograniczeń platformy i dostępnych aplikacji. Przy kilku produktach i braku integracji platforma abonamentowa może być prostszym rozwiązaniem."
      },
      {
        q: "Czy połączysz sklep z BaseLinkerem i Allegro?",
        a: "Tak. Wdrażam integrację WooCommerce z BaseLinkerem oraz połączenie z Allegro przez BaseLinkera. Takie rozwiązania wykorzystałem między innymi w sklepach Części Jaworscy i LumiKids. Mam również doświadczenie w zabezpieczaniu statusów zamówień przed błędnymi zmianami wprowadzanymi przez integrację."
      },
      {
        q: "Ile trwa wdrożenie sklepu WooCommerce?",
        a: "Mniejszy sklep zajmuje zwykle 6-8 tygodni. Przy średnim projekcie obejmującym B2B, wersje językowe i migrację przewiduję zazwyczaj 10-14 tygodni. Dokładny harmonogram ustalam po poznaniu zakresu. Projekt obejmuje przygotowanie widoków w Figmie, dwie tury poprawek przed kodowaniem, programowanie, integracje, uruchomienie i szkolenie."
      },
      {
        q: "Czy po uruchomieniu sklepu zapewniasz wsparcie techniczne?",
        a: "Tak. Przez 60 dni od uruchomienia zapewniam gwarancję i bezpłatne poprawki. Po tym okresie możesz skorzystać z opcjonalnej opieki technicznej w miesięcznym abonamencie. Nie wymagam podpisywania umowy na cały rok."
      }
    ],
    cta: "Opisz mi swój sklep i potrzebne integracje, a przygotuję wycenę i termin."
  },
];

export const branchIndustries = industries.filter((i) => !i.local);

// Service data extracted from InteractiveServicesBento for routing support.
// Preview components are NOT included here - they live in the bento component
// and are mapped by ID via SERVICE_PREVIEWS.

export const SERVICES = [
    {
        id: 'automatyzacja',
        title: 'Automatyzacja AI i audyt procesów',
        tagline: 'Najpierw pokażemy, gdzie tracisz czas. Potem zbudujemy workflow, który odda te godziny Twojemu zespołowi.',
        colSpan: 'lg:col-span-6',
        minHeight: 'min-h-[420px] lg:min-h-[480px]',

        categoryTag: 'Nasza flagowa usługa',
        expandedTitle: 'Od diagnozy procesu do działającego workflow.',
        expandedDescription: 'W bezpłatnej 30-minutowej rozmowie diagnostycznej wskazujemy 2-3 procesy, w których automatyzacja AI zwróci się najszybciej. Potem budujemy pierwszy workflow i testujemy go na Twoich danych. Twój zespół zostaje przy swoich programach.',
        // Cena i dwa przyciski w pierwszym ekranie (ruch z Google Ads, 10.12.2026):
        // reklama obiecuje ceny na stronie, a panel cen jest na samym dole.
        heroPrice: {
            label: 'Pilotaż, czyli pierwszy workflow:',
            price: '4\u00A0900-9\u00A0900\u00A0zł netto.',
            note: 'Dokładną kwotę podajemy po rozmowie diagnostycznej.',
            ctaLabel: 'Umów bezpłatną rozmowę',
            pricesLabel: 'Zobacz wszystkie ceny',
            pricesAnchor: 'ceny',
        },
        heroMetric: { value: '10h+', label: 'oszczędności na pracowniku tygodniowo - średnia z naszych wdrożeń', subtext: 'Przy zespole 5-osobowym to 200h+ miesięcznie.' },
        metaTitle: 'Automatyzacja AI dla firm - audyt i wdrożenie | Workshift',
        metaDescription: 'Automatyzacja AI w praktyce: bezpłatna rozmowa diagnostyczna, wdrożenie w 1-2 tygodnie i 10h+ oszczędności tygodniowo na pracownika. Zobacz, od czego zacząć.',

        innerCards: [
            {
                type: 'features',
                colSpan: 'lg:col-span-6',
                label: 'Co automatyzujemy',
                items: [
                    'Obieg faktur - od maila do księgowości',
                    'Synchronizacja CRM ↔ mail ↔ kalendarz',
                    'Generowanie raportów z danych rozproszonych w narzędziach',
                    'Powiadomienia i eskalacje (np. niezapłacona faktura → alert dla właściciela lub księgowej)',
                ],
            },
            {
                type: 'process',
                colSpan: 'lg:col-span-6',
                label: '3 kroki do pierwszego workflow',
                steps: [
                    { num: '01', title: 'Diagnoza', desc: 'Bezpłatna 30-minutowa rozmowa diagnostyczna online i przegląd procesów.' },
                    { num: '02', title: 'Mapujemy i budujemy', desc: 'Budujemy workflow i testujemy go na Twoich danych (1-2 tygodnie).' },
                    { num: '03', title: 'Uruchamiamy', desc: 'Workflow działa, a wyniki widzisz w dashboardzie.' },
                ]
            },
            {
                type: 'toolsMarquee',
                colSpan: 'lg:col-span-12',
                label: 'Wpinamy się w Twoje narzędzia',
                intro: 'Automatyzacja podpina się pod narzędzia, w których Twoja firma już pracuje: pocztę, arkusze, CRM i program do faktur. Zespół zostaje przy swoich programach, a dane przechodzą między nimi automatycznie.',
                glue: {
                    label: 'Spinamy je przez',
                    tools: [
                        { name: 'n8n', slug: 'n8n' },
                        { name: 'Make', slug: 'make' },
                        { name: 'Zapier', slug: 'zapier' },
                    ],
                },
                badge: 'i 200+ innych narzędzi z API lub webhookami',
                tools: [
                    { name: 'Gmail', slug: 'gmail' },
                    { name: 'Fakturownia', mono: 'Fa' },
                    { name: 'Slack', slug: 'slack' },
                    { name: 'Allegro', slug: 'allegro' },
                    { name: 'Google Sheets', slug: 'googlesheets' },
                    { name: 'Comarch Optima', mono: 'CO' },
                    { name: 'HubSpot', slug: 'hubspot' },
                    { name: 'Baselinker', mono: 'BL' },
                    { name: 'Outlook', mono: 'Ou' },
                    { name: 'wFirma', mono: 'wF' },
                    { name: 'Notion', slug: 'notion' },
                    { name: 'InPost', mono: 'IP' },
                    { name: 'Google Calendar', slug: 'googlecalendar' },
                    { name: 'Subiekt GT', mono: 'SG' },
                    { name: 'Airtable', slug: 'airtable' },
                    { name: 'inFakt', mono: 'iF' },
                    { name: 'Teams', mono: 'Ts' },
                    { name: 'WooCommerce', slug: 'woocommerce' },
                    { name: 'Pipedrive', mono: 'Pd' },
                    { name: 'Trello', slug: 'trello' },
                    { name: 'Livespace', mono: 'Ls' },
                    { name: 'Asana', slug: 'asana' },
                    { name: 'Google Drive', slug: 'googledrive' },
                    { name: 'ClickUp', slug: 'clickup' },
                    { name: 'Mailchimp', slug: 'mailchimp' },
                    { name: 'Stripe', slug: 'stripe' },
                ],
            },
            {
                type: 'insights',
                colSpan: 'lg:col-span-8',
                label: 'Gdzie firmy najczęściej tracą czas',
                cards: [
                    { icon: 'clock', title: 'Ręczne przepisywanie danych', desc: 'Pracownicy kopiują te same dane między 3-4 narzędziami. 5-8h/tydzień na osobę.' },
                    { icon: 'inbox', title: 'Chaos w skrzynkach', desc: 'Zlecenia, faktury i pytania klientów trafiają do jednej skrzynki bez filtrów.' },
                    { icon: 'report', title: 'Raporty robione ręcznie', desc: 'Comiesięczne zestawienia składane z 5 źródeł w arkuszu. 2 dni pracy.' }
                ]
            },
            {
                type: 'case',
                colSpan: 'lg:col-span-8',
                label: 'Przykład wdrożenia',
                title: 'Firma produkcyjna, 30 osób',
                content: 'Dział księgowości przepisywał dane z 80+ faktur tygodniowo ręcznie z maili do systemu. Wdrożyliśmy pipeline: mail przychodzący → OCR (AI odczytuje fakturę) → automatyczna kategoryzacja → zapis w systemie FK. Czas operacji spadł z 2 dni roboczych do 15 minut.',
                beforeAfter: { before: '16h / tydz.', after: '0.5h / tydz.' }
            },
            {
                type: 'cta',
                colSpan: 'lg:col-span-4',
                headline: 'Zacznij od bezpłatnej rozmowy diagnostycznej',
                subline: 'Rozmowa trwa 30 minut i jest bezpłatna. Na koniec wiesz, od których 2-3 procesów zacząć.',
                ctaLabel: 'Umów rozmowę',
            },
        ],

        // Treść artykułowa pod bento (Sprint 1 SEO, fraza: automatyzacja ai).
        // Konsumenci: ServiceArticle/ServiceFaq na ServicePage ORAZ statyczny
        // fallback w scripts/seo-routes.mjs - crawler bez JS musi widzieć to samo.
        // Pola eyebrow/reveal/highlights/icon/stats są czysto wizualne -
        // flattener SEO (scripts/seo-routes.mjs) czyta tylko heading,
        // paragraphs i items{title,desc}.
        seoSections: [
            {
                heading: 'Czym jest automatyzacja AI?',
                eyebrow: 'Automatyzacja AI',
                reveal: true,
                highlights: ['rozumienie treści', 'czytanie, ocenianie i przepisywanie informacji'],
                paragraphs: [
                    'Automatyzacja AI to połączenie klasycznej automatyzacji procesów z modelami sztucznej inteligencji. Zwykła automatyzacja przenosi dane między narzędziami według sztywnych reguł. AI dodaje do tego rozumienie treści: odczytuje fakturę z załącznika, klasyfikuje maila od klienta, wyciąga ustalenia z notatki ze spotkania. Dzięki temu automatyzacja procesów AI obejmuje także zadania, które dotąd wymagały człowieka, czyli czytanie, ocenianie i przepisywanie informacji.',
                    'W polskim MŚP oznacza to, że powtarzalne czynności biurowe wykonuje system, a zespół zajmuje się pracą, która wymaga decyzji. Średnia z naszych wdrożeń to ponad 10 godzin odzyskanych tygodniowo na pracownika.',
                ],
            },
            {
                heading: 'Które procesy automatyzujemy najczęściej',
                eyebrow: 'Co automatyzujemy',
                items: [
                    {
                        icon: 'invoice',
                        title: 'Obieg faktur',
                        desc: 'Faktura przychodzi mailem, ktoś ją pobiera, przepisuje dane do systemu księgowego i odkłada plik do folderu. Przy 80 fakturach tygodniowo to dwa dni pracy. Po wdrożeniu system sam odczytuje załącznik, kategoryzuje koszt i zapisuje dane, a człowiek zatwierdza tylko wyjątki.',
                    },
                    {
                        icon: 'sync',
                        title: 'Synchronizacja CRM, maila i kalendarza',
                        desc: 'Notatka po spotkaniu, status szansy sprzedażowej i follow-up żyją w trzech miejscach naraz. Automatyzacja spina je w jeden przepływ: po spotkaniu CRM dostaje podsumowanie, a handlowiec przypomnienie o follow-upie.',
                    },
                    {
                        icon: 'report',
                        title: 'Raporty z rozproszonych danych',
                        desc: 'Comiesięczne zestawienie składane z pięciu źródeł w arkuszu potrafi zająć dwa dni. Zautomatyzowany raport składa się w nocy i rano czeka w skrzynce, co miesiąc w tym samym formacie.',
                    },
                    {
                        icon: 'alert',
                        title: 'Powiadomienia i eskalacje',
                        desc: 'System pilnuje niezapłaconych faktur, zleceń bez odpowiedzi i kończących się umów, a przed terminem powiadamia właściwą osobę.',
                    },
                ],
            },
            {
                heading: 'Sztuczna inteligencja w firmie: od czego zaczynamy',
                eyebrow: 'Jak pracujemy',
                figure: { name: 'settle', label: 'Rozrzucone elementy procesu układają się w uporządkowaną strukturę' },
                paragraphs: [
                    'Zaczynamy od mapy procesów. W bezpłatnej 30-minutowej rozmowie diagnostycznej wskazujemy 2-3 miejsca, w których sztuczna inteligencja w firmie zwróci się najszybciej - policzalnie, w godzinach i złotówkach. Potem budujemy pierwszy workflow i testujemy go na Twoich danych przez 1-2 tygodnie. Dopiero gdy widzisz wynik na własnym procesie, decydujesz o kolejnych krokach.',
                    'Jeśli chcesz sprawdzić potencjał przed rozmową, zrób bezpłatny mikro-audyt AI (12 pytań, 4 minuty) albo policz koszt powtarzalnych zadań w kalkulatorze strat czasowych.',
                ],
            },
            {
                heading: 'Przykład wdrożenia: 80 faktur tygodniowo bez przepisywania',
                eyebrow: 'Case study',
                stats: {
                    beforeLabel: 'Przed wdrożeniem',
                    afterLabel: 'Po wdrożeniu',
                    before: { amount: 16, unit: 'h / tydz.' },
                    after: { amount: 0.5, decimals: 1, unit: 'h / tydz.' },
                    afterRatio: 0.04,
                    note: 'Obsługa 80+ faktur tygodniowo: z 2 dni roboczych do 15 minut.',
                },
                paragraphs: [
                    'Firma produkcyjna, 30 osób. Dział księgowości przepisywał dane z ponad 80 faktur tygodniowo ręcznie - z maili do systemu finansowo-księgowego. Wąskie gardło rosło z każdym nowym dostawcą.',
                    'Wdrożyliśmy workflow: mail przychodzący, automatyczny odczyt faktury przez AI, kategoryzacja kosztu i zapis w systemie. Czas operacji spadł z 2 dni roboczych do 15 minut, a księgowość zamiast przepisywać dane, kontroluje wyjątki. Ten sam wzorzec stosujemy w handlu, usługach i logistyce, zmieniając tylko typ dokumentu.',
                ],
            },
            {
                heading: 'Ile kosztuje automatyzacja AI',
                anchor: 'ceny',
                eyebrow: 'Ceny',
                paragraphs: [
                    'Zaczynamy od jednego procesu. Cenę każdego kroku znasz z\u00A0góry, a\u00A0o\u00A0następnym decydujesz, gdy pierwszy workflow działa na Twoich danych.',
                ],
                prices: [
                    {
                        title: 'Rozmowa diagnostyczna',
                        price: 'bezpłatna',
                        desc: '30 minut online. Wskazujemy 2-3 procesy, które warto zautomatyzować, i\u00A0razem wybieramy pierwszy.',
                    },
                    {
                        title: 'Pilotaż, czyli pierwszy workflow',
                        price: '4\u00A0900-9\u00A0900\u00A0zł',
                        unit: 'netto',
                        desc: 'Automatyzujemy jeden proces od początku do końca, testujemy go na Twoich danych i\u00A0uruchamiamy w\u00A0Twojej firmie. Jeśli po pierwszym tygodniu uznamy razem, że założenia się nie potwierdzają, kończymy na pierwszej fakturze.',
                    },
                    {
                        title: 'Kolejne wdrożenie',
                        price: '12\u00A0900-29\u00A0900\u00A0zł',
                        unit: 'netto',
                        desc: 'Wyceniamy po pilotażu, na podstawie tego, co pokazał pierwszy workflow.',
                    },
                    {
                        title: 'Asysta po uruchomieniu',
                        price: '1\u00A0900-2\u00A0900\u00A0zł',
                        unit: 'netto miesięcznie',
                        desc: 'Co miesiąc masz ustaloną z\u00A0góry liczbę godzin na zmiany w\u00A0działającym workflow. Asysta nie jest obowiązkowa.',
                    },
                ],
                pricesNote: 'Cena zależy od tego, ile systemów trzeba połączyć i\u00A0ile wyjątków ma proces. Konkretną kwotę pilotażu podajemy po rozmowie diagnostycznej. Za subskrypcje narzędzi płacisz osobno. Przy kilku działających automatyzacjach w\u00A0firmie 20-osobowej to zwykle 200-600\u00A0zł miesięcznie.',
            },
        ],
        faqHeading: 'Pytania o automatyzację AI',
        faq: [
            {
                q: 'Czym różni się automatyzacja AI od zwykłej automatyzacji?',
                a: 'Zwykła automatyzacja działa według sztywnych reguł: jeśli A, to B. Automatyzacja AI rozumie treść: odczyta fakturę z PDF-a, sklasyfikuje maila albo streści dokument. Dzięki temu automatyzować można też procesy oparte na czytaniu i ocenie informacji, nie tylko na przenoszeniu danych między narzędziami.',
            },
            {
                q: 'Które procesy w firmie da się zautomatyzować?',
                a: 'Najlepiej automatyzują się procesy powtarzalne i oparte na danych: obieg faktur i dokumentów, przepisywanie danych między narzędziami, raportowanie, obsługa powtarzalnych zapytań, pilnowanie terminów. Jeśli zadanie da się opisać krok po kroku, jest dobrym kandydatem do automatyzacji.',
            },
            {
                q: 'Jak szybko widać efekty automatyzacji AI?',
                a: 'Pierwszy działający workflow budujemy i testujemy w 1-2 tygodnie od diagnozy. Efekt widzisz od razu na własnych danych - średnia z naszych wdrożeń to ponad 10 godzin odzyskanych tygodniowo na pracownika, czyli ponad 200 godzin miesięcznie przy zespole 5-osobowym.',
            },
            {
                q: 'Czy automatyzacja AI jest bezpieczna dla danych firmy?',
                a: 'Tak, jeśli jest dobrze zaprojektowana. Rozwiązania budujemy na zamkniętych instancjach, a dostęp do danych dostają tylko osoby i systemy, które go potrzebują. Dane dokumentowe i finansowe nie służą do trenowania globalnych modeli. Zgodność z RODO sprawdzamy już na etapie projektowania.',
            },
            {
                q: 'Ile kosztuje automatyzacja procesów AI?',
                a: 'Pilotaż, czyli pierwszy działający workflow, kosztuje 4\u00A0900-9\u00A0900\u00A0zł netto. Każde kolejne wdrożenie wyceniamy po pilotażu na 12\u00A0900-29\u00A0900\u00A0zł netto. Asysta po uruchomieniu kosztuje 1\u00A0900-2\u00A0900\u00A0zł netto miesięcznie i\u00A0nie jest obowiązkowa. Osobno płacisz za subskrypcje narzędzi. Przy kilku działających automatyzacjach w\u00A0firmie 20-osobowej to zwykle 200-600\u00A0zł miesięcznie. Konkretną kwotę pilotażu podajemy po bezpłatnej rozmowie diagnostycznej.',
            },
            {
                q: 'Od czego zacząć automatyzację w swojej firmie?',
                a: 'Od zmierzenia, gdzie uciekają godziny. Zrób bezpłatny mikro-audyt AI (4 minuty) albo policz koszt powtarzalnych zadań w kalkulatorze strat czasowych. Potem umów bezpłatną 30-minutową rozmowę diagnostyczną, po której dostaniesz mapę 2-3 procesów, od których warto zacząć.',
            },
        ],
    },
    {
        id: 'aplikacja',
        title: 'Dedykowana aplikacja',
        tagline: 'Budujemy aplikację pod proces, którego gotowe narzędzia nie obsługują.',
        colSpan: 'lg:col-span-6',
        minHeight: 'min-h-[420px] lg:min-h-[480px]',

        categoryTag: 'Rozwiązanie szyte na miarę',
        expandedTitle: 'Aplikacja zbudowana pod Twój proces.',
        expandedDescription: 'Są procesy, których żaden SaaS nie obsłuży dobrze. Zamiast naginać firmę do narzędzia, budujemy aplikację skrojoną pod Twój workflow. Panel dla zespołu, integracje z Twoimi systemami, moduł AI do zadań, na które nie masz czasu. Wdrożenie trwa 4-8 tygodni. Kod piszemy z pomocą narzędzi AI, więc koszt i czas są kilkukrotnie niższe niż w klasycznym software house.',
        heroMetric: { value: '4-8 tyg.', label: 'od briefu do działającej aplikacji w produkcji', subtext: 'Pierwsza wersja na Twoich danych po 2-3 tygodniach.' },
        metaTitle: 'Dedykowana aplikacja AI na zamówienie | Workshift',
        metaDescription: 'Budujemy aplikacje webowe pod Twój proces: panel dla zespołu, portal dla klientów, moduły AI. Od briefu do wersji produkcyjnej w 4-8 tygodni.',

        innerCards: [
            {
                type: 'features',
                colSpan: 'lg:col-span-4',
                label: 'Co budujemy',
                items: [
                    'Wewnętrzny panel operacyjny (CRM / ERP / workflow)',
                    'Aplikacja kliencka (portal, konfigurator, self-service)',
                    'Dashboardy z danymi z Twoich narzędzi w czasie rzeczywistym',
                    'Moduły AI wpięte w proces (klasyfikacja, OCR, asystent)',
                ],
            },
            {
                type: 'process',
                colSpan: 'lg:col-span-4',
                label: 'Jak pracujemy',
                steps: [
                    { num: '01', title: 'Analiza', desc: 'Warsztat, mapa procesu i makieta głównych ekranów (3-5 dni).' },
                    { num: '02', title: 'MVP', desc: 'Pierwsza działająca wersja na Twoich danych w 2-3 tygodnie.' },
                    { num: '03', title: 'Iteracje', desc: 'Kolejne moduły co tydzień, feedback na bieżąco od zespołu.' },
                ]
            },
            {
                type: 'stack',
                colSpan: 'lg:col-span-4',
                label: 'Stack technologiczny',
                subtitle: 'Technologie, które zna większość zespołów programistycznych.',
                tools: ['Next.js', 'React', 'Supabase', 'Postgres', 'Vercel', 'AI SDK']
            },
            {
                type: 'usp',
                colSpan: 'lg:col-span-8',
                label: 'Dlaczego nie kupić gotowego SaaS-u?',
                points: [
                    { title: 'Masz unikalny proces', desc: 'SaaS narzuca swój model pracy. Budujemy pod to, jak działa Twoja firma.' },
                    { title: 'Bez opłat za użytkownika', desc: 'Płacisz za wdrożenie, a kod należy do Ciebie. Opłata nie rośnie z liczbą użytkowników.' },
                    { title: 'AI w rdzeniu aplikacji', desc: 'Proces projektujemy od początku z myślą o modelach AI.' },
                ]
            },
            {
                type: 'cta',
                colSpan: 'lg:col-span-4',
                headline: 'Masz pomysł na aplikację?',
                subline: 'Pokażemy wstępną architekturę i szacunek kosztu podczas jednej rozmowy.',
                ctaLabel: 'Porozmawiajmy',
            },
        ],
    },
    {
        id: 'szkolenia',
        title: 'Szkolenia AI',
        tagline: 'Praktyczne szkolenia AI dla firm: warsztat na danych i narzędziach Twojego zespołu.',
        colSpan: 'lg:col-span-4',
        minHeight: 'min-h-[380px] lg:min-h-[420px]',

        categoryTag: 'Rozwój zespołu',
        expandedTitle: 'Pokazujemy Twojemu zespołowi, jak używać AI w codziennej pracy.',
        expandedDescription: 'Prowadzimy warsztaty, na których Twój zespół pracuje na własnych danych i w swoich narzędziach. Po warsztacie uczestnicy wiedzą, jak pisać prompty, jak zautomatyzować powtarzalne zadania i jak włączyć AI do codziennej pracy.',
        heroMetric: { value: '2-3x', label: 'wzrost produktywności pracownika w wybranych procesach, które automatyzujemy - raportowany przez naszych klientów' },
        metaTitle: 'Szkolenia i warsztaty AI dla firm | Workshift',
        metaDescription: 'Warsztaty AI dla firm, na których zespół ćwiczy na własnych zadaniach. ChatGPT, Copilot, Claude lub Gemini. W Twoim biurze lub online.',

        // Treść artykułowa (etap 4 SEO, fraza: szkolenia ai dla firm). Kąt: warsztat
        // pod procesy firmy, nie katalog kursów - SERP zajmują instytucje (PARP, EY).
        // Bez liczb-wyników i bez cen (decyzje z 06.10.2026).
        seoSections: [
            {
                heading: 'Szkolenia AI dla firm prowadzone na zadaniach Twojego zespołu',
                eyebrow: 'Szkolenia AI',
                paragraphs: [
                    'Szkolenie ma sens, jeżeli po nim zespół korzysta z AI w swojej pracy. Dlatego program układamy pod konkretny dział.',
                    'Przed szkoleniem rozmawiamy z osobą, która je zamawia, i zbieramy zadania, które zespół wykonuje co tydzień. Na warsztacie pracujemy właśnie na nich, w narzędziach, z których firma już korzysta.',
                ],
            },
            {
                heading: 'Warsztaty AI dla firm: przykłady ćwiczeń według działu',
                eyebrow: 'Działy',
                paragraphs: ['Ćwiczenia dobieramy do zadań Twojego zespołu.'],
                items: [
                    {
                        icon: 'invoice',
                        title: 'Księgowość i administracja',
                        desc: 'Uczestnicy z pomocą AI wyciągają dane z faktur do arkusza i opisują różnice między zestawieniami.',
                    },
                    {
                        icon: 'clock',
                        title: 'Marketing i sprzedaż',
                        desc: 'AI przygotowuje szkic maila lub oferty z notatek po rozmowie, a uczestnik poprawia go samodzielnie.',
                    },
                    {
                        icon: 'inbox',
                        title: 'Obsługa klienta',
                        desc: 'Zespół uczy się przygotowywać z AI szkice odpowiedzi na powtarzalne pytania. Ćwiczy też porządkowanie zgłoszeń według tematu.',
                    },
                    {
                        icon: 'report',
                        title: 'Kadra zarządzająca',
                        desc: 'Uczestnicy streszczają z AI długie raporty i pytają o dane w arkuszu.',
                    },
                ],
            },
            {
                heading: 'Program warsztatu AI',
                eyebrow: 'Czego uczymy',
                items: [
                    {
                        icon: 'inbox',
                        title: 'Prompty do własnych zadań',
                        desc: 'Każdy uczestnik pisze prompty do zadań ze swojej listy i zapisuje je, żeby korzystać z nich następnego dnia.',
                    },
                    {
                        icon: 'invoice',
                        title: 'Praca z dokumentami i danymi',
                        desc: 'Uczestnicy porównują wersje umów i analizują arkusze w ChatGPT, Copilocie, Claude lub Gemini.',
                    },
                    {
                        icon: 'sync',
                        title: 'Proste automatyzacje bez kodu',
                        desc: 'Jak połączyć AI z mailem, arkuszem i kalendarzem, żeby powtarzalne zadanie wykonywało się samo.',
                    },
                    {
                        icon: 'alert',
                        title: 'Bezpieczne korzystanie z AI',
                        desc: 'Jakich danych nie wklejać do narzędzi AI, jak ustawić konta firmowe i jak sprawdzić odpowiedź modelu, zanim trafi do klienta.',
                    },
                ],
            },
            {
                heading: 'Szkolenie AI online lub stacjonarne i konsultacje 1:1',
                eyebrow: 'Jak pracujemy',
                paragraphs: [
                    'Warsztat stacjonarny trwa jeden dzień i odbywa się w Twoim biurze. Wersja online to dwa trzygodzinne spotkania w ciągu tygodnia, z czasem na przećwiczenie materiału między nimi. Dla kadry zarządzającej prowadzimy konsultacje 1:1, na których omawiamy, gdzie AI może zmienić pracę firmy.',
                    'Po szkoleniu uczestnicy dostają materiały, a przez 30 dni odpowiadamy na pytania zespołu i pomagamy poprawiać prompty.',
                ],
            },
            {
                heading: 'Szkolenie jako część wdrożenia',
                eyebrow: 'Po szkoleniu',
                paragraphs: [
                    'Warsztat często pokazuje, które zadania warto zautomatyzować na stałe. Wtedy szkolenie może być częścią wdrożenia: najpierw budujemy automatyzację jednego procesu, a na koniec uczymy zespół z niej korzystać i ją utrzymywać.',
                ],
            },
        ],

        relatedLinks: [
            { href: '/prompty', label: 'Generator i baza promptów' },
            { href: '/blog/ktore-ai-kupic-dla-firmy-copilot-chatgpt-claude-gemini', label: 'Które AI kupić dla firmy' },
        ],

        faqHeading: 'Pytania o szkolenia AI',
        faq: [
            {
                q: 'Dla kogo jest szkolenie AI?',
                a: 'Dla zespołów, które pracują na dokumentach, mailach i arkuszach: księgowości, administracji, marketingu, sprzedaży, obsługi klienta i kadry zarządzającej. Uczestnicy nie muszą znać AI ani programować.',
            },
            {
                q: 'Ile osób może wziąć udział w szkoleniu?',
                a: 'Warsztat prowadzimy w małych grupach, zwykle do 12 osób, żeby każdy przećwiczył własne zadania. Większy zespół dzielimy na kilka grup.',
            },
            {
                q: 'Czy prowadzicie szkolenia z ChatGPT, Microsoft Copilot i Gemini?',
                a: 'Tak, a także z Claude. Pracujemy na narzędziach, które firma już ma lub planuje wdrożyć. Jeżeli firma nie ma jeszcze kont firmowych, przed szkoleniem ustalamy, które założyć.',
            },
            {
                q: 'Czym różni się warsztat AI od szkolenia?',
                a: 'Używamy obu słów zamiennie. Uczestnicy ćwiczą na własnych zadaniach, a teorii jest tyle, ile potrzeba do ich zrobienia.',
            },
            {
                q: 'Gdzie prowadzicie warsztaty AI?',
                a: 'W Twoim biurze lub online. Jesteśmy z Poznania i pracujemy z firmami z całej Polski.',
            },
            {
                q: 'Czy dane firmy są bezpieczne podczas szkolenia?',
                a: 'Ćwiczymy na materiałach, które wskaże firma. Jeżeli zawierają dane osobowe, przed szkoleniem podpisujemy umowę powierzenia. Na warsztacie pokazujemy też, jakich informacji nie wklejać do narzędzi AI.',
            },
            {
                q: 'Ile kosztuje szkolenie AI dla firmy?',
                a: 'Cena zależy od formatu, liczby grup i przygotowania programu pod zadania zespołu. Napisz do nas przez formularz, a wrócimy z propozycją programu i wyceną.',
            },
        ],

        innerCards: [
            {
                type: 'features',
                colSpan: 'lg:col-span-4',
                label: 'Formaty',
                items: [
                    'Warsztat stacjonarny (1 dzień, u Ciebie w biurze)',
                    'Warsztat online (2x po 3h, rozłożone na tydzień)',
                    'Konsultacja 1:1 dla kadry zarządzającej',
                    'Materiały po szkoleniu i 30 dni wsparcia'
                ],
            },
            {
                type: 'features',
                colSpan: 'lg:col-span-4',
                label: 'Tematy',
                items: [
                    'ChatGPT, Copilot, Claude lub Gemini w codziennej pracy',
                    'Prompt engineering dla Twojej branży',
                    'AI w mailu, raportach, analizie danych',
                    'Budowanie prostych automatyzacji (bez kodu)'
                ],
            },
            {
                type: 'personas',
                colSpan: 'lg:col-span-4',
                label: 'Dla kogo to jest',
                roles: [
                    { title: 'Zespoły operacyjne', desc: 'Przetwarzają codziennie duże zbiory danych' },
                    { title: 'Kadra zarządzająca', desc: 'Chce zrozumieć, co AI może zmienić w firmie' },
                    { title: 'Marketing i sprzedaż', desc: 'Przygotowują więcej spersonalizowanych wiadomości z pomocą asystenta AI' }
                ]
            },
            {
                type: 'usp',
                colSpan: 'lg:col-span-8',
                label: 'Dlaczego nasze szkolenia działają',
                points: [
                    { title: 'Na Twoich danych', desc: 'Ćwiczymy na mailach, arkuszach i procesach Twojego zespołu.' },
                    { title: 'Efekt od razu', desc: 'Każdy uczestnik wychodzi z 2-3 promptami do swoich zadań, gotowymi do użycia następnego dnia.' },
                    { title: '30 dni wsparcia', desc: 'Przez 30 dni po szkoleniu odpowiadamy na pytania zespołu i pomagamy poprawiać prompty.' },
                ]
            },
            {
                type: 'cta',
                colSpan: 'lg:col-span-4',
                headline: 'Umów szkolenie dla zespołu',
                subline: 'Dostosowujemy program do Twojej branży i poziomu zaawansowania.',
                ctaLabel: 'Zapytaj o termin',
            },
        ],
    },
    {
        id: 'agenty',
        title: 'Agenci AI',
        tagline: 'Agent AI odpowiada klientom także o 3 w nocy, a trudniejsze sprawy przekazuje Twojemu zespołowi.',
        colSpan: 'lg:col-span-4',
        minHeight: 'min-h-[520px] lg:min-h-[420px]',

        categoryTag: 'Automatyzacja komunikacji',
        expandedTitle: 'Agent AI jako pierwsza linia obsługi klienta.',
        expandedDescription: 'Budujemy agentów, którzy działają na Twoich danych i trzymają się Twoich procedur. Agent odpowiada, wystawia i wysyła, a do człowieka eskaluje wtedy, gdy nie zna odpowiedzi.',
        heroMetric: { value: '40%', label: 'zapytań rozwiązanych autonomicznie - bez udziału człowieka' },
        metaTitle: 'Agenci AI - chatboty i voiceboty dla firm | Workshift',
        metaDescription: 'Budujemy agentów AI, którzy obsługują klientów 24/7. Chatboty, voiceboty, email boty. 40% zapytań bez człowieka.',

        // Treść artykułowa (etap 4 SEO). Wnioski z researchu 30.08 i 01.09: brak
        // popytu na "chatbot ai dla firmy", więc nazywamy kategorię (agent AI do
        // obsługi klienta) i opisujemy ból (te same pytania, odpowiedzi po godzinach).
        seoSections: [
            {
                heading: 'Agent AI do obsługi klienta',
                eyebrow: 'Agenci AI',
                paragraphs: [
                    'Agent AI to program, który odpowiada klientom na stronie, w Messengerze, WhatsAppie, mailu albo przez telefon. Korzysta z wiedzy Twojej firmy: cennika, regulaminu, procedur i odpowiedzi na najczęstsze pytania. Pytania, na które nie zna odpowiedzi, przekazuje Twojemu zespołowi razem z całą rozmową.',
                    'Agent sprawdza się tam, gdzie zespół codziennie odpowiada na te same pytania: o status zamówienia, zwroty, terminy, dostępność usług. Klient dostaje odpowiedź także wieczorem i w weekend, a zespół zajmuje się sprawami, które wymagają człowieka.',
                ],
            },
            {
                heading: 'Jak działa agent AI w firmie',
                eyebrow: 'Mechanizm',
                items: [
                    {
                        icon: 'inbox',
                        title: 'Odpowiada na podstawie Twojej wiedzy',
                        desc: 'Agent czyta firmowe dokumenty, FAQ i procedury. Przy odpowiedzi wskazuje, z którego dokumentu korzysta.',
                    },
                    {
                        icon: 'alert',
                        title: 'Przekazuje trudne sprawy ludziom',
                        desc: 'Gdy pytanie wykracza poza jego wiedzę albo klient prosi o człowieka, agent przekazuje rozmowę zespołowi z pełnym kontekstem.',
                    },
                    {
                        icon: 'sync',
                        title: 'Działa w kanałach, które już masz',
                        desc: 'Strona WWW, Messenger, WhatsApp, Slack, mail albo linia telefoniczna. Klient pisze tam, gdzie pisał wcześniej.',
                    },
                    {
                        icon: 'report',
                        title: 'Uczy się na ocenionych rozmowach',
                        desc: 'Rozmowy agenta widać w panelu. Oceniamy je regularnie i na tej podstawie poprawiamy jego odpowiedzi.',
                    },
                ],
            },
            {
                heading: 'Jak wygląda wdrożenie agenta',
                eyebrow: 'Wdrożenie',
                paragraphs: [
                    'Zaczynamy od listy pytań, które klienci zadają najczęściej, i od dokumentów, z których zespół dziś odpowiada. Na tej podstawie budujemy prototyp i testujemy go na prawdziwych pytaniach, zanim agent porozmawia z pierwszym klientem.',
                    'Potem ustalamy z zespołem zasady przekazywania rozmów, uruchamiamy agenta w jednym kanale i dokładamy kolejne, kiedy pierwszy działa stabilnie.',
                ],
            },
        ],

        faqHeading: 'Pytania o agentów AI',
        faq: [
            {
                q: 'Czym agent AI różni się od zwykłego chatbota?',
                a: 'Klasyczny chatbot prowadzi klienta po z góry ustalonym drzewku odpowiedzi. Agent AI rozumie pytanie zadane własnymi słowami, odpowiada na podstawie dokumentów firmy i potrafi wykonać prostą czynność, na przykład sprawdzić status zamówienia w systemie.',
            },
            {
                q: 'Co się dzieje, gdy agent nie zna odpowiedzi?',
                a: 'Przekazuje rozmowę Twojemu zespołowi razem z jej historią, więc klient nie musi powtarzać pytania. Zasady przekazywania ustalamy przed uruchomieniem.',
            },
            {
                q: 'Skąd agent bierze wiedzę o firmie?',
                a: 'Z dokumentów, które wskażesz: FAQ, cennika, regulaminu, procedur, bazy wiedzy. Gdy dokumenty się zmieniają, aktualizujemy wiedzę agenta.',
            },
            {
                q: 'Czy agent może obsługiwać telefon?',
                a: 'Tak. Oprócz czatu na stronie, Messengera, WhatsAppa i maila budujemy też agentów głosowych do obsługi linii telefonicznej.',
            },
            {
                q: 'Ile kosztuje agent AI dla firmy?',
                a: 'Cena zależy od liczby kanałów, integracji z Twoimi systemami i zakresu wiedzy, z której ma korzystać agent. Napisz do nas przez formularz, a wrócimy z propozycją zakresu i wyceną.',
            },
        ],

        innerCards: [
            {
                type: 'features',
                colSpan: 'lg:col-span-4',
                label: 'Rodzaje agentów',
                items: [
                    'Chatbot na stronę / Messenger / WhatsApp',
                    'Voicebot do obsługi linii telefonicznej',
                    'Email bot - kategoryzacja, odpowiedzi, forwarding',
                    'Wewnętrzny asystent wiedzy firmowej'
                ],
            },
            {
                type: 'features',
                colSpan: 'lg:col-span-4',
                label: 'Jak to działa',
                items: [
                    'Agent odpowiada na podstawie Twoich FAQ i procedur',
                    'Odpowiada na podstawie bazy wiedzy firmy (RAG) i wskazuje źródło',
                    'Monitoring w czasie rzeczywistym w dashboardzie',
                    'Oceniamy rozmowy agenta i na tej podstawie poprawiamy jego odpowiedzi'
                ],
            },
            {
                type: 'integrations',
                colSpan: 'lg:col-span-4',
                label: 'Integracje gotowe pod klucz',
                badges: ['Strona WWW', 'Messenger', 'WhatsApp', 'Slack', 'Email', 'Telefon (Voice)']
            },
            {
                type: 'case',
                colSpan: 'lg:col-span-8',
                label: 'Przykład wdrożenia',
                title: 'E-commerce, BOK z 200+ zapytaniami dziennie',
                content: 'Zespół BOK tonął w powtarzalnych pytaniach: "gdzie moja paczka?", "jak zwrócić?", "jaki rozmiar wybrać?". Nasz agent obsługuje ~40% zapytań od ręki na pierwszej linii. Reszta trafia do ludzi z pełnym kontekstem rozmowy. Pracownicy przestali odchodzić z wypalenia z powodu monotonii.',
            },
            {
                type: 'cta',
                colSpan: 'lg:col-span-4',
                headline: 'Zbuduj swojego agenta',
                subline: 'Od prototypu do działającego bota - 2-4 tygodnie.',
                ctaLabel: 'Porozmawiajmy',
            },
        ],
    },
    {
        id: 'kreacje',
        title: 'Kreacje reklamowe AI',
        tagline: 'Zastąp drogą agencję pipeline\'m. Dni ucinamy do godzin, budżety zmniejszamy o połowę.',
        colSpan: 'lg:col-span-4',
        minHeight: 'min-h-[380px] lg:min-h-[420px]',

        categoryTag: 'Content i Visual',
        expandedTitle: 'Więcej wariantów kreacji bez rozbudowy działu graficznego.',
        expandedDescription: 'Zastępujemy drogie sesje zdjęciowe i tygodnie czekania na grafika dedykowanymi pipeline\'ami generatywnymi. Ty przygotowujesz brief, a my dostarczamy setki wariantów zgodnych z Twoim brandbookiem: packshoty, reklamy do social mediów i wideo. Pierwsze materiały dostajesz po 3-5 dniach pracy.',
        heroMetric: { value: 'Dni', label: 'zamiast miesięcy produkcji kreacji reklamowych', subtext: 'Średnio 10x szybciej niż tradycyjny proces agencji.' },
        metaTitle: 'Kreacje reklamowe AI - packshoty, wideo, social | Workshift',
        metaDescription: 'AI pipeline do produkcji kreacji reklamowych. Packshoty, reklamy social, wideo. 10x szybciej niż agencja.',

        // Treść artykułowa (etap 4 SEO). Najwęższa usługa: opis procesu i formatów,
        // bez liczb-wyników i porównań procentowych (decyzje z 06.10.2026).
        seoSections: [
            {
                heading: 'Kreacje reklamowe AI dla firm',
                eyebrow: 'Kreacje AI',
                paragraphs: [
                    'Kampania potrzebuje wielu wariantów jednej reklamy: innych nagłówków, formatów i zdjęć do testów. Przygotowanie ich ręcznie zajmuje grafikowi dużo czasu. Produkujemy takie warianty z pomocą AI, zgodnie z identyfikacją wizualną Twojej marki.',
                    'Część kreacji składamy w kodzie z gotowych elementów marki: logo, krojów pisma i kolorów. Dzięki temu każdy wariant trzyma się brandbooka, a zmiana nagłówka albo formatu w całej serii zajmuje chwilę.',
                ],
            },
            {
                heading: 'Co produkujemy',
                eyebrow: 'Zakres',
                items: [
                    {
                        icon: 'invoice',
                        title: 'Grafiki do social mediów',
                        desc: 'Posty i reklamy w formatach kwadratowych, pionowych 4:5 i 9:16 do stories i Reels, w wersji jasnej i ciemnej.',
                    },
                    {
                        icon: 'sync',
                        title: 'Warianty do testów A/B',
                        desc: 'Serie reklam z różnymi nagłówkami i układami, przygotowane tak, żeby dało się je porównać w menedżerze reklam.',
                    },
                    {
                        icon: 'report',
                        title: 'Packshoty i wizualizacje produktów',
                        desc: 'Zdjęcia produktów w nowych aranżacjach i wizualizacje bez organizowania sesji zdjęciowej.',
                    },
                    {
                        icon: 'clock',
                        title: 'Krótkie wideo i animacje',
                        desc: 'Animowane reklamy i krótkie formy wideo zbudowane z tych samych elementów marki co grafiki.',
                    },
                ],
            },
            {
                heading: 'Jak wygląda produkcja',
                eyebrow: 'Proces',
                paragraphs: [
                    'Zaczynamy od briefu i materiałów marki. Najpierw przygotowujemy kilka kierunków wizualnych do akceptacji, a po wyborze jednego produkujemy pełną serię wariantów we wszystkich potrzebnych formatach.',
                    'Każdą kreację sprawdza człowiek, zanim trafi do Ciebie. Dostajesz gotowe pliki do publikacji w uzgodnionych formatach.',
                ],
            },
        ],

        faqHeading: 'Pytania o kreacje reklamowe AI',
        faq: [
            {
                q: 'Czy kreacje AI wyglądają jak wygenerowane przez AI?',
                a: 'Kreacje opieramy na elementach Twojej marki i omijamy typowe klisze AI, takie jak roboty czy fioletowe gradienty. Każdą kreację przed wysłaniem sprawdza człowiek.',
            },
            {
                q: 'Czy potrzebuję brandbooka?',
                a: 'Wystarczy logo, kolory, kroje pisma i kilka przykładów materiałów, które Ci się podobają. Jeśli brandbooka nie ma, porządkujemy te elementy na początku współpracy.',
            },
            {
                q: 'Na jakie formaty przygotowujecie kreacje?',
                a: 'Na formaty, w których emitujesz reklamy: posty kwadratowe, pionowe 4:5, stories i Reels 9:16, banery i grafiki do newsletterów firmowych. Listę ustalamy przy briefie.',
            },
            {
                q: 'Ile kosztują kreacje reklamowe AI?',
                a: 'Cena zależy od liczby formatów, wariantów i tego, czy w serii są animacje. Napisz do nas przez formularz, a wrócimy z propozycją zakresu i wyceną.',
            },
        ],

        innerCards: [
            {
                type: 'features',
                colSpan: 'lg:col-span-6',
                label: 'Co tworzymy za Ciebie',
                items: [
                    'Packshoty i trójwymiarowe wizualizacje produktów',
                    'Warianty reklam do testów A/B na dużą skalę',
                    'Spójność z brandbookiem dzięki modelom LoRA',
                    'Materiały wideo i generatywne animacje'
                ],
            },
            {
                type: 'stack',
                colSpan: 'lg:col-span-6',
                label: 'Stack technologiczny',
                subtitle: 'Dobieramy narzędzia pod brief.',
                tools: ['ComfyUI', 'Midjourney', 'Runway', 'DALL-E', 'LoRA', 'Kling']
            },
            {
                type: 'comparison',
                colSpan: 'lg:col-span-8',
                label: 'Jak zmieniamy proces produkcji',
                before: { title: 'Tradycyjnie', desc: 'Briefing → Studio zdjęciowe → Obróbka w Lightroom → Wersjonowanie dla social (4-6 tygodni, duże koszty).', highlight: 'Tygodnie' },
                after: { title: 'Z Workshift AI', desc: 'Brief z wymaganiami → nasz pipeline AI → setki wariantów zgodnych z brandbookiem (3-5 dni pracy).', highlight: 'Dni' }
            },
            {
                type: 'cta',
                colSpan: 'lg:col-span-4',
                headline: 'Zobacz demo kreacji AI',
                subline: 'Pokażemy na żywo, jak generujemy kreacje na podstawie Twojego brandbooka.',
                ctaLabel: 'Umów demo',
            },
        ],
    },
];

export function getServiceById(id) {
    return SERVICES.find(s => s.id === id) || null;
}

export function getServiceSlugs() {
    return SERVICES.map(s => s.id);
}

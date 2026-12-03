---
slug: "ile-kosztuje-wdrozenie-ai-w-firmie"
title: "Ile kosztuje wdrożenie AI w firmie: modele, licencje, warsztaty i utrzymanie"
seoTitle: "Ile kosztuje wdrożenie AI w firmie w 2026 roku"
category: "Wiedza"
date: "2026-12-03"
author: "Jakub Bednarz"
image: "/images/blog/ile-kosztuje-wdrozenie-ai-w-firmie.webp"
excerpt: "Na koszt wdrożenia AI składa się siedem pozycji, od licencji po utrzymanie. Rozkładamy je na części, pokazujemy aktualne cenniki modeli i liczymy, ile zapłacisz za zużycie w trzech przykładowych scenariuszach."
---

Cena modelu to pozycja, którą najłatwiej sprawdzić, dlatego firmy zaczynają liczenie właśnie od niej. Jeden dokument przeczytany przez tani model kosztuje ułamek grosza. Faktura za wdrożenie wygląda jednak zupełnie inaczej, bo większość pracy dzieje się poza modelem: w połączeniach z systemami, w wyjątkach procesu i w nauce zespołu.

Ceny narzędzi i modeli podajemy z publicznych cenników, a na złote przeliczamy je po kursie NBP z 2 grudnia 2026 roku (1 USD = 4,08 zł).

## Krótka odpowiedź

Pilotaż jednego procesu kosztuje u nas 4 900-9 900 zł netto, a każde kolejne wdrożenie 12 900-29 900 zł netto. Jeżeli potrzebujesz tylko licencji, ChatGPT Business i Claude Team kosztują w cenniku 20 USD netto za osobę miesięcznie przy płatności rocznej, czyli w przeliczeniu około 82 zł. Gemini jest w cenie planu Google Workspace, od 31,50 zł netto za osobę miesięcznie przy zobowiązaniu rocznym, ale w najtańszym planie działa tylko w Gmailu. Na pełny koszt wdrożenia AI w małej firmie składa się siedem pozycji: licencje dla zespołu, zużycie modelu, integracja z systemami, przygotowanie danych, warsztaty, zgodność z RODO i utrzymanie. Przy prostym procesie rachunek za model jest zwykle najmniejszą z nich, a większość budżetu idzie na pracę ludzi.

Na początek ustal, co właściwie kupujesz, bo pod hasłem "wdrożenie AI" kryją się dwie różne rzeczy:

- Przy licencjach pracownicy dostają ChatGPT, Claude'a, Copilota albo Gemini i sami z nich korzystają, a Ty płacisz stałą kwotę za osobę.
- Przy automatyzacji procesu model pracuje wewnątrz Twoich systemów, na przykład czyta faktury ze skrzynki i wpisuje je do programu księgowego, a nikt nie musi niczego klikać. Płacisz wtedy za zbudowanie takiego procesu i za każde jego użycie.

Wiele firm zaczyna od licencji i dopiero później automatyzuje pierwszy proces. Dalej opisujemy koszty obu tych dróg.

## 1. Licencje dla zespołu

ChatGPT Business i Claude Team kosztują tyle samo, 20 USD za osobę miesięcznie przy płatności rocznej. Copilot to dodatek do planu Microsoft 365 za 18,20 EUR, a Gemini dostajesz w cenie planu Google Workspace:

| Plan | Cena za osobę miesięcznie, netto | Warunek |
|---|---|---|
| ChatGPT Business | 20 USD przy płatności rocznej, 25 USD przy miesięcznej | od 2 do 200 osób |
| Claude Team | 20 USD przy płatności rocznej, 25 USD przy miesięcznej | od 2 do 150 osób |
| Microsoft 365 Copilot dla firm | 18,20 EUR przy płatności rocznej (promocja 15,60 EUR do 31.12.2026), 21,84 EUR przy miesięcznej | dodatek do planu Microsoft 365 |
| Gemini w Google Workspace | w cenie planu przy zobowiązaniu rocznym: Starter 31,50 zł, Standard 63 zł, Plus 99 zł | w Starterze asystent Gemini działa tylko w Gmailu |

Polska strona OpenAI pokazuje przy licencji Standard w ChatGPT Business 71 zł miesięcznie, czyli mniej niż około 82 zł z naszego przeliczenia, więc kwotę sprawdź przy zakupie.

Dla 10 osób w ChatGPT Business albo Claude Team to 200 USD miesięcznie, czyli około 820 zł. Mocniejsze licencje Premium w ChatGPT Business i Claude Team kosztują 100 USD za osobę miesięcznie przy płatności rocznej, więc kupuj je tylko tym, którym podstawowy limit naprawdę się kończy. Różnice między planami opisaliśmy w porównaniu [Copilot, Gemini, ChatGPT Business czy Claude Team](/blog/ktore-ai-kupic-dla-firmy-copilot-chatgpt-claude-gemini).

Licencje rozdane pojedynczym osobom nie muszą zmienić pracy firmy. W [eksperymencie na 7 137 pracownikach z 66 firm](https://arxiv.org/abs/2504.11436), współtworzonym przez Microsoft Research, osoby korzystające z asystenta AI spędzały w drugiej połowie półrocznego badania o dwie godziny tygodniowo mniej na mailach. Autorzy nie stwierdzili jednak zmian w liczbie ani rodzaju wykonywanych zadań. Licencja daje więc czas, ale firma musi jeszcze zdecydować, co z tym czasem zrobić.

Policz też, kiedy licencja się zwraca. Przy koszcie pracy 60 zł za godzinę licencja za 20 USD, czyli około 82 zł miesięcznie, zwraca się, gdy oszczędza jednej osobie niecałe półtorej godziny w miesiącu. Ten rachunek działa tylko wtedy, gdy ta osoba z niej korzysta, a firma wie, co zrobić z odzyskanym czasem.

## 2. Zużycie modelu, czyli API

Licencja i API to dwa osobne rachunki. Licencja to konto dla człowieka, a API pozwala wpiąć model w Twoje systemy. OpenAI [pisze wprost](https://help.openai.com/en/articles/8156019), że rozlicza API osobno od subskrypcji ChatGPT. Firma z planem Business może dostać [kredyty API](https://developers.openai.com/api/docs/guides/chatgpt-api-credits): 20 USD miesięcznie za każdą licencję Standard i 100 USD za Premium, razem najwyżej 500 USD, jeśli spełni warunki OpenAI. Przy płatności rocznej pula na cały rok przychodzi od razu. OpenAI [zastrzega jednak](https://openai.com/business/pricing), że może zmienić wysokość kredytów albo przestać je przyznawać, także przy odnowieniu planu.

Za API płacisz od tokenów, czyli fragmentów tekstu. Osobno liczone są te, które wysyłasz do modelu, i te, które model generuje. Anthropic [podaje przykład](https://platform.claude.com/docs/en/about-claude/pricing), że strona internetowa o rozmiarze 10 kB to około 2 500 tokenów.

Cennik podzieliliśmy na trzy klasy modeli. Ceny są w USD za milion tokenów:

| Klasa | Model | Wejście | Wyjście |
|---|---|---:|---:|
| Tania | GPT-6 Luna | 0,10 | 0,50 |
| Tania | Claude Haiku 5.5 (prompt do 100 tys. tokenów) | 0,10 | 0,50 |
| Tania | Gemini 3.1 Flash-Lite | 0,25 | 1,50 |
| Średnia | Gemini 3.8 Flash (do 31.12.2026) | 0,75 | 3,75 |
| Średnia | GPT-6.1 Terra | 1,00 | 5,00 |
| Średnia | Claude Sonnet 5.5 | 2,00 | 10,00 |
| Średnia | GPT-6.2 Sol | 2,00 | 10,00 |
| Najmocniejsza | Gemini 4 Carbon | 4,00 | 20,00 |
| Najmocniejsza | Claude Opus 5.5 | 4,00 | 20,00 |
| Najmocniejsza | GPT-6.2 Astra | 8,00 | 40,00 |
| Najmocniejsza | Claude Fable 5.2 | 8,00 | 40,00 |

Źródła: [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Google](https://ai.google.dev/gemini-api/docs/pricing). Stan na 2 grudnia 2026 roku. Klasę wyznaczamy według pozycji modelu w ofercie dostawcy, a nie według samej ceny.

Google zapowiedział już podwyżkę: od 1 stycznia 2027 roku Gemini 3.8 Flash będzie kosztował 1,50 i 7,50 USD. Cennik trzeba więc sprawdzać regularnie, a proces warto budować tak, żeby dało się w nim wymienić model.

### Ile to wychodzi w praktyce

Policzyliśmy trzy scenariusze dla różnych modeli. Liczby tokenów to nasze założenia, które podajemy, żeby można je było podmienić na własne:

| Scenariusz | Tani model | Średni model | Najmocniejszy model |
|---|---:|---:|---:|
| **A. Odczyt 1 000 dokumentów miesięcznie** (3 000 tokenów na wejściu, 500 na wyjściu) | 2 zł | 45 zł | 180 zł |
| **B. Asystent wiedzy dla 20 osób**, po 10 pytań dziennie na osobę przez 21 dni (8 000 i 500 tokenów na pytanie) | 18 zł | 360 zł | 1 440 zł |
| **C. Agent, 500 uruchomień miesięcznie**, po 15 kroków (30 000 i 1 000 tokenów na krok) | 107 zł | 2 142 zł | 8 570 zł |

Przyjęliśmy ceny 0,10 i 0,50 USD dla modelu taniego, 2 i 10 USD dla średniego oraz 8 i 40 USD dla najmocniejszego. W klasie taniej wzięliśmy najniższą stawkę, a w średniej i najmocniejszej najwyższą.

Z tej tabeli wynikają trzy wnioski:

- Ten sam proces może kosztować 80 razy więcej tylko przez wybór modelu. Do odczytu faktur zwykle wystarczy tańszy model, co sprawdzasz na próbce własnych dokumentów.
- Agent kosztuje dużo więcej niż pojedyncze zapytanie, bo w każdym kroku wysyła do modelu cały dotychczasowy kontekst. O tym, jak to ograniczać, pisaliśmy w tekście [o oszczędzaniu tokenów](/blog/oszczedzanie-tokenow-ai-agent).
- Scenariusz A kosztuje mniej niż jedna dniówka pracownika (8 godzin po 60 zł, czyli 480 zł) na każdym modelu, a scenariusz B na tanim i średnim. Przy prostych procesach więcej zapłacisz za budowę rozwiązania niż za sam model.

### Co jeszcze zmienia rachunek

- **Cache.** Powtarzalną część zapytania model może odczytać taniej. W Claude Sonnet 5.5 odczyt z cache kosztuje 0,10 USD zamiast 2 USD. Gdy w scenariuszu C agent odczyta z cache 90% danych wejściowych, rachunek na średnim modelu spada z 2 142 zł do około 620 zł, licząc też dopłatę za zapis do cache.
- **Praca wsadowa.** Zadania, które mogą poczekać, OpenAI i Anthropic rozliczają o 50% taniej.
- **Rezydencja danych.** Przetwarzanie w wybranym regionie podnosi cenę nowszych modeli w API OpenAI o 10%. Anthropic dolicza tyle samo za przetwarzanie wyłącznie w USA.
- **Wyszukiwanie w sieci.** U OpenAI i Anthropic to dodatkowe 10 USD za 1 000 wyszukań, a tokeny z wyników liczą się osobno.
- **Zmiana modelu.** Nowsze modele Claude'a dzielą ten sam tekst na [około 30% więcej tokenów](https://platform.claude.com/docs/en/about-claude/pricing), więc porównuj koszt całego zadania, a nie samą stawkę.
- **Plan darmowy.** Dane z darmowego planu Gemini API [służą Google do ulepszania produktów](https://ai.google.dev/gemini-api/docs/pricing). Dokumenty firmowe wysyłaj wyłącznie w planie płatnym.

Ustaw też limit wydatków u dostawcy, a przy procesach z dużym ruchem także własny limit i alert po stronie systemu.

## 3. Integracja i budowa procesu

To zwykle największa pozycja jednorazowa. Płacisz tu za to, żeby model dostał właściwe dane w odpowiednim momencie, a jego wynik trafił do właściwego systemu.

Na cenę najmocniej wpływają cztery rzeczy:

- Im więcej systemów do połączenia, tym więcej pracy: skrzynka mailowa i arkusz to inna skala niż CRM, ERP i program księgowy naraz.
- Gdy program ma dobre API, integracja idzie szybko. Gdy nie ma, trzeba szukać obejść albo pracować na eksportach plików.
- Faktura w typowym układzie to łatwa część pracy. Czas zabierają wyjątki: korekty, skany słabej jakości i dokumenty w obcych językach.
- Ktoś musi ustalić, kiedy człowiek sprawdza wynik, i przetestować proces na prawdziwych danych.

Nasz OCR do dokumentów czyta około 250 skanów miesięcznie, a jego wdrożenie zajęło ponad 50 godzin pracy jednej osoby. Model działa tu lokalnie, więc nie ma rachunku za API, a spora część tych godzin poszła na połączenie z Office 365.

Do kosztu budowy mogą dojść miesięczne opłaty za subskrypcje narzędzi, na przykład n8n albo Make. Przy kilku działających automatyzacjach w firmie 20-osobowej to zwykle 200-600 zł miesięcznie. Pilotaż jednego procesu kosztuje u nas 4 900-9 900 zł netto. Każde kolejne wdrożenie wyceniamy po pilotażu na 12 900-29 900 zł netto. Więcej o takich wdrożeniach piszemy na stronach o [automatyzacji procesów](/uslugi/automatyzacja) i [agentach AI](/uslugi/agenty).

## 4. Przygotowanie danych

Tej pozycji zwykle nie ma na fakturze, bo płacisz za nią czasem własnych ludzi. AI odpowiada na podstawie tego, co dostanie, więc nieaktualny cennik w firmowym folderze szybko wróci jako błędna odpowiedź do klienta.

Zaplanuj czas na:

- wybór dokumentów, które są aktualne, i wyrzucenie starych wersji,
- uporządkowanie uprawnień, bo Copilot widzi wszystko, do czego ma dostęp dany pracownik,
- wskazanie osoby, która będzie aktualizować te dane po wdrożeniu.

Przy [naszej bazie wiedzy](/blog/baza-wiedzy-ktora-przekonala-sceptykow) do wersji, której zaufał cały zespół, minęły dwa, trzy tygodnie, a regularnie korzysta z niej dziś siedem osób. Ten czas też policz do kosztu.

## 5. Warsztaty i czas zespołu

Licencje bez nauki kończą się zwykle tak samo: po kilku tygodniach korzysta z nich garstka osób. Masz do wyboru trzy formaty:

- Kurs otwarty, za który płacisz od osoby. Daje podstawy, ale ćwiczysz na cudzych przykładach.
- Warsztat zamknięty, za który płacisz od grupy. Program można dopasować do jej pracy.
- Warsztat na materiałach firmy, na którym zespół ćwiczy na własnych ofertach, mailach i dokumentach. Przygotowanie trwa dłużej, ale ludzie wychodzą z gotowymi sposobami pracy.

Nasze [szkolenia AI](/uslugi/szkolenia) prowadzimy w tym trzecim formacie. Cenę warsztatu podajemy po rozmowie, bo zależy od grupy i materiałów, na których ma ćwiczyć. Do ceny warsztatu dolicz czas uczestników: pomnóż liczbę osób przez liczbę godzin i koszt godziny pracy. Przy 12 osobach, 8 godzinach i 60 zł za godzinę to 5 760 zł.

Warsztat może też pomóc w spełnieniu obowiązku z AI Act. Artykuł 4, zmieniony w 2026 roku, [nakazuje firmom stosującym AI wspierać kompetencje](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers) osób, które z niej korzystają. Nie musisz gwarantować konkretnego poziomu wiedzy każdego pracownika, ale takie działania musisz podjąć.

### Dofinansowanie z KFS

Część kosztu szkolenia może pokryć Krajowy Fundusz Szkoleniowy. W 2026 roku [jeden z priorytetów ministra](https://opoczno.praca.gov.pl/documents/d/powiatowy-urzad-pracy-w-opocznie/priorytety-kfs-2026-1-doc) wymienia umiejętności cyfrowe i AI. [Zasady z przykładowego urzędu pracy](https://krosno.praca.gov.pl/documents/d/powiatowy-urzad-pracy-w-krosnie/zasasdy-finansowania-kfs-2026-2-doc) wyglądają tak:

- dofinansowanie do 90% kosztów dla firm do 9 osób i do 70% dla większych, nie więcej niż 200% przeciętnego wynagrodzenia na uczestnika,
- wniosek trzeba złożyć przed rozpoczęciem szkolenia, a ten urząd wymaga co najmniej 45 dni zapasu,
- firma szkoleniowa musi być wpisana do Bazy Usług Rozwojowych,
- fundusz nie płaci za szkolenia, które pracodawca musi zapewnić na podstawie odrębnych przepisów.

Każdy powiatowy urząd pracy ustala własne zasady i terminy naborów, a przyznanie środków nie jest gwarantowane. Zacznij od sprawdzenia ogłoszeń w swoim urzędzie i zapytaj, czy sfinansuje szkolenie związane z art. 4 AI Act.

## 6. RODO i wymagania wobec dostawcy

Gdy do modelu trafiają dane osobowe, potrzebujesz umowy powierzenia z dostawcą, a często także aktualizacji dokumentacji RODO. Policz na to czas prawnika albo inspektora ochrony danych.

Przed zakupem sprawdź przede wszystkim, co oferuje dany plan. W tabeli OpenAI plan Business nie ma rezydencji danych ani certyfikatów ISO 27001, a Enterprise ma jedno i drugie, ale jego cenę ustala się z działem sprzedaży. Jeśli Twoi klienci wymagają przetwarzania danych w UE, ten wymóg może przesądzić o wyborze planu, a tym samym o budżecie.

Rachunki od zagranicznych dostawców przychodzą zwykle w USD albo EUR. Zapytaj księgową, jak rozliczać je w VAT, i uwzględnij w budżecie wahania kursu.

## 7. Utrzymanie

Działająca automatyzacja też wymaga opieki. Dostawcy wycofują stare modele, zmieniają ceny i API, a w firmie pojawiają się nowe typy dokumentów. Gdy program księgowy dostanie aktualizację, proces może przestać działać z dnia na dzień.

Na utrzymanie składają się:

- monitorowanie błędów i kosztów,
- poprawki po zmianach w systemach,
- dostosowanie procesu do nowych wyjątków,
- testy przy zmianie modelu.

Utrzymanie możesz powierzyć własnej osobie, jeśli masz kogoś z czasem i wiedzą, albo wykupić asystę u wykonawcy. Nasza asysta to ustalona z góry miesięczna liczba godzin na zmiany w działającym procesie. Kosztuje 1 900-2 900 zł netto miesięcznie i nie jest obowiązkowa. Przy wyborze oferty porównuj także ten koszt, bo przy dłuższym horyzoncie potrafi zmienić wynik porównania.

## Ile to razem: trzy przykładowe budżety

| Co wdrażasz | Jednorazowo | Co miesiąc |
|---|---|---|
| **Licencje i warsztat dla 10 osób** | cena warsztatu po rozmowie | około 820 zł za licencje |
| **Pilotaż: jeden proces, np. odczyt 1 000 dokumentów** | 4 900-9 900 zł | 2-45 zł za tani lub średni model, do tego narzędzia i nieobowiązkowa asysta (1 900-2 900 zł) |
| **Kolejne wdrożenie po pilotażu, np. agent** | 12 900-29 900 zł | 107-2 142 zł za tani lub średni model w scenariuszu C, do tego narzędzia i nieobowiązkowa asysta (1 900-2 900 zł) |

Kwoty za naszą pracę i licencje są netto.

## Jak nie przepłacić

1. **Zacznij od jednego procesu.** Wybierz powtarzalny, ze sprawdzalnym wynikiem. O kolejnym kroku zdecyduj, gdy pierwszy zadziała na Twoich danych.
2. **Zmierz punkt wyjścia.** Sprawdź, ile razy w miesiącu proces się powtarza, ile trwa i kto go wykonuje. Bez tego nie policzysz zwrotu. Pomoże w tym nasz [kalkulator](/kalkulator).
3. **Sprawdź, co już masz.** Copilot Chat i Gemini w Workspace mogą wystarczyć na pierwsze tygodnie.
4. **Kup licencje dla kilku osób.** Rozszerzaj je, gdy zobaczysz, kto korzysta z nich regularnie.
5. **Testuj najtańszy model, który daje dobry wynik.** Droższy włączaj tylko do zadań, które naprawdę go potrzebują.

Zapytaj też wykonawcę:

- Na czyim koncie będzie rozliczane zużycie modelu i czy zobaczę te rachunki?
- Czy będę mieć dostęp do tego, co zbudowano, także po zakończeniu współpracy?
- Czy będzie można wymienić model bez przebudowy całego procesu?
- Co się stanie, jeśli w pierwszym etapie okaże się, że założenia się nie potwierdzają?
- Ile kosztuje utrzymanie po uruchomieniu?

## Najczęstsze pytania

**Ile kosztuje ChatGPT dla firmy?**
ChatGPT Business kosztuje 20 USD za osobę miesięcznie przy płatności rocznej albo 25 USD przy miesięcznej. Plan jest dostępny od 2 osób. Dostęp do API jest rozliczany osobno. To ceny netto z 2 grudnia 2026 roku.

**Czy płacąc za ChatGPT, mam też API?**
Nie, API to osobny rachunek za zużycie. Firma z planem Business może jednak dostać pulę kredytów API, jeśli spełni warunki OpenAI. API potrzebujesz wtedy, gdy model ma działać wewnątrz Twoich systemów.

**Co we wdrożeniu AI kosztuje najwięcej?**
W prostych procesach najwięcej kosztuje praca: integracja, testy, przygotowanie danych i nauka zespołu. Przy agentach z dużym ruchem zużycie modelu też może stać się dużą pozycją.

**Ile kosztuje model AI miesięcznie?**
To zależy od liczby zapytań i klasy modelu. Odczyt 1 000 dokumentów miesięcznie to według naszych założeń od około 2 zł na tanim modelu do około 180 zł na najmocniejszym (ceny z 2 grudnia 2026 roku).

**Czy można dostać dofinansowanie na wdrożenie AI?**
Na szkolenia tak, na przykład z Krajowego Funduszu Szkoleniowego. Zasady ustala każdy powiatowy urząd pracy, w PUP w Krośnie to do 90% kosztów w firmach do 9 osób i do 70% w większych. Dofinansowanie samego wdrożenia zależy od aktualnych naborów.

**Ile trwa wdrożenie AI?**
Pierwszy proces automatyzujemy i testujemy w ramach pilotażu w 1-2 tygodnie od diagnozy, czyli od rozmowy i przeglądu procesów. Termin i cenę kolejnych wdrożeń ustalamy po pilotażu.

## Co z tym zrobić

Weź jeden proces, który powtarza się co tydzień i zabiera komuś najwięcej czasu. Zapisz, ile razy się powtarza, ile trwa i w jakich systemach się odbywa. Z tymi trzema informacjami każda wycena, także nasza, będzie dokładniejsza.

Jeśli chcesz to przejść razem z nami, umów [bezpłatną 30-minutową rozmowę diagnostyczną](/#kontakt). Podczas rozmowy wskażemy procesy, od których warto zacząć, a po niej podamy cenę pilotażu.

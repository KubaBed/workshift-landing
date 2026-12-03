/**
 * Publikacja postów z bloga na Facebook Page + Instagram (Graph API).
 *
 * Co robi:
 *  - FB feed: PLANUJE natywnie (scheduled_publish_time) - jedno uruchomienie
 *    ustawia wszystkie posty, Meta publikuje o czasie. Link w treści posta.
 *  - IG feed + Stories: Graph API NIE planuje - publikacja jest natychmiastowa.
 *    Skrypt publikuje pozycje, których `publishAt` już minął, a które nie są
 *    w pliku stanu (.social-state.json). Uruchamiaj z crona (np. co 15 min)
 *    albo ręcznie. Po publikacji feedu dodaje link jako pierwszy komentarz.
 *
 * Obrazki: IG wymaga PUBLICZNEGO URL-a - dlatego grafiki leżą w public/social/
 * i są serwowane z workshift.pl/social/... (muszą być wdrożone PRZED runem).
 *
 * Wideo (opcjonalne pola pozycji): `video` (MP4 9:16, IG Reels), `storyVideo` (MP4 9:16,
 * IG Story), `fbVideo` (MP4 1:1, FB), `cover` (PNG okładki Reelsa). Gdy pole jest ustawione,
 * skrypt najpierw próbuje wideo, a przy błędzie publikuje statyczną grafikę (img/story/fbImg).
 *
 * Wymagane env (.env.local, NIE commitować):
 *  - SOCIAL_ACCESS_TOKEN  token użytkownika/systemowy ze scope:
 *      pages_manage_posts, pages_read_engagement, instagram_basic,
 *      instagram_content_publish, business_management
 *  - SOCIAL_PAGE_ID       (opcjonalnie) ID strony FB; bez tego skrypt
 *                         wylistuje strony dostępne dla tokenu.
 *  - SOCIAL_ASSET_BASE    (opcjonalnie) baza URL obrazków,
 *                         domyślnie https://workshift.pl/social
 *
 * Tryby:
 *  node --env-file=.env.local scripts/marketing/social-posts.js --plan       # tylko pokazuje harmonogram
 *  node --env-file=.env.local scripts/marketing/social-posts.js --fb         # planuje wszystkie posty FB
 *  node --env-file=.env.local scripts/marketing/social-posts.js --ig         # publikuje dojrzałe IG (feed+story) - do crona
 *  node --env-file=.env.local scripts/marketing/social-posts.js --ig --force <slug>  # publikuje 1 pozycję IG od razu
 */

import fs from 'node:fs';
import path from 'node:path';

const API = 'https://graph.facebook.com/v21.0';
const TOKEN = process.env.SOCIAL_ACCESS_TOKEN;
const ASSET_BASE = (process.env.SOCIAL_ASSET_BASE || 'https://workshift.pl/social').replace(/\/$/, '');
const STATE_FILE = path.join(process.cwd(), '.social-state.json');
const BLOG_BASE = 'https://workshift.pl/blog';

if (!TOKEN) {
    console.error('Brak SOCIAL_ACCESS_TOKEN. node --env-file=.env.local scripts/marketing/social-posts.js --plan');
    process.exit(1);
}

// ── Harmonogram: 3 posty/tydz (wt/czw/sob) 10:00 Europe/Warsaw ──────────────
// publishAt w ISO z offsetem +02:00 (CEST). Skoryguj daty do woli.
const POSTS = [
    { slug: 'o-co-chodzi-z-tymi-agentami', img: 'WS-post-03-agenci-1080x1080.png', story: 'WS-story-03-agenci-1080x1920.png', publishAt: '2026-07-14T10:00:00+02:00',
      fb: 'Każdy software house, startup i LinkedInowy guru „buduje agenta AI". Tylko że za tym pojęciem stoi zwykle cokolwiek - od chatbota po Excela z dopiętym ChatemGPT. A różnica ma znaczenie, jeśli masz za to zapłacić.\n\nRozłożyłem „agenta" na czynniki pierwsze - konkretnie, bez infantylizacji.',
      ig: '„Buduję agenta AI" 😎 - mówi każdy. A to zwykle chatbot albo Excel z ChatemGPT.\n\nRozkładam pojęcie „agent" na czynniki pierwsze. Co nim jest, a co tylko udaje.\n\n🔗 Cały wpis - link w komentarzu 👇\n.\n#AI #agentAI #automatyzacja #sztucznainteligencja #MŚP #biznes #technologia' },

    { slug: 'zatrudnie-juniora-ai', img: 'WS-post-07-junior-1080x1080.png', story: 'WS-story-07-junior-1080x1920.png', publishAt: '2026-07-16T10:00:00+02:00',
      fb: 'Zatrudnię juniora za 2000$ miesięcznie. Pracuje 24/7, nie bierze L4, nie zapomina o zadaniach.\n\nTwist? To agent AI.\n\nPokazuję junior.so i nową rzeczywistość, w której część powtarzalnej roboty przejmują agenci - i co to znaczy dla małej i średniej firmy.',
      ig: 'Junior, który pracuje 24/7 i nigdy nie bierze L4. 🤖\n\nTwist: to agent AI. Poznaj junior.so i nową rzeczywistość automatyzacji pracy.\n\n🔗 Cały wpis - link w komentarzu 👇\n.\n#AI #agentAI #automatyzacja #sztucznainteligencja #MŚP #biznes #praca' },

    { slug: 'vibe-coding-demokratyzacja-software', img: 'WS-post-06-vibe-coding-1080x1080.png', story: 'WS-story-06-vibe-coding-1080x1920.png', publishAt: '2026-07-18T10:00:00+02:00',
      fb: '„AI w rękach laików to budowa domu narzędziami z Lidla." Słyszę ten argument często. I się z nim nie zgadzam - bo „good enough" dowiezione dzisiaj zwykle bije perfekcję, która nigdy nie wychodzi poza prezentację.\n\nO demokratyzacji tworzenia oprogramowania i sile szybkiego MVP.',
      ig: '„Good enough" dzisiaj > perfekcja, która nigdy nie wychodzi. 🚀\n\nVibe-coding i demokratyzacja tworzenia software\'u - szansa czy problem?\n\n🔗 Link w komentarzu 👇\n.\n#AI #MVP #startup #biznes #nocode #software #innowacje #przedsiębiorczość' },

    { slug: 'pomelli-od-dzis-w-eu', img: 'WS-post-04-pomelli-1080x1080.png', story: 'WS-story-04-pomelli-1080x1920.png', publishAt: '2026-07-21T10:00:00+02:00',
      fb: 'Koniec z szukaniem „logo_final_final_v2.png" po dyskach. 🎨\n\nPomelli od Google jest już dostępne w UE. Pobiera branding wprost z Twojej strony WWW i automatycznie generuje kreacje reklamowe oraz grafiki na social media - spójne z Twoją identyfikacją.\n\nSprawdziłem, jak działa i dla kogo to realna oszczędność czasu.',
      ig: '„logo_final_final_v2.png" - brzmi znajomo? 😅\n\nPomelli od Google (już w UE) bierze branding z Twojej strony i sam robi grafiki social media i reklamy.\n\n🔗 Link w komentarzu 👇\n.\n#AI #marketing #branding #socialmedia #MŚP #grafika #automatyzacja' },

    { slug: 'google-turboquant-kompresja-ai', img: 'WS-post-05-turboquant-1080x1080.png', story: 'WS-story-05-turboquant-1080x1920.png', publishAt: '2026-07-23T10:00:00+02:00',
      fb: 'Potężne AI działające offline, na samym telefonie - bez wysyłania czegokolwiek do chmury?\n\nGoogle zaprezentowało TurboQuant: algorytm bezstratnej kompresji KV cache. W praktyce - szybsze i bardziej prywatne AI działające lokalnie na urządzeniu.\n\nWyjaśniam, co to zmienia dla prywatności i szybkości.',
      ig: 'Mocne AI na samym telefonie, offline? 📱\n\nGoogle TurboQuant - kompresja, która mieści duże modele na urządzeniu. Szybciej i prywatniej.\n\n🔗 Link w komentarzu 👇\n.\n#AI #prywatność #sztucznainteligencja #technologia #innowacje #Google #ondevice' },

    { slug: 'polskie-modele-pllum-w-firmie', img: 'WS-post-02-pllum-1080x1080.png', story: 'WS-story-02-pllum-1080x1920.png', publishAt: '2026-07-25T10:00:00+02:00',
      fb: 'Wysyłasz firmowe dane do amerykańskich modeli AI? Jest polska alternatywa.\n\nMinisterstwo Cyfryzacji wypuściło nową odsłonę PLLuM: 11 modeli w 4 rozmiarach, wszystkie po polsku, wszystkie do lokalnych wdrożeń (dane nie opuszczają Twojej infrastruktury).\n\nTłumaczę, który rozmiar do czego pasuje - także pod kątem RODO.',
      ig: 'Dane firmy lecą do USA za każdym zapytaniem do AI? 🇵🇱\n\nPLLuM od Ministerstwa Cyfryzacji: 11 polskich modeli do wdrożenia lokalnie. Dane zostają u Ciebie.\n\n🔗 Link w komentarzu 👇\n.\n#AI #RODO #PLLuM #sztucznainteligencja #MŚP #bezpieczeństwodanych #polskieAI' },

    { slug: 'open-knowledge-format-google-cloud', img: 'WS-post-01-open-knowledge-format-1080x1080.png', story: 'WS-story-01-open-knowledge-format-1080x1920.png', publishAt: '2026-07-28T10:00:00+02:00',
      fb: '„Nasze AI nic nie wie o naszej firmie" - słyszę to na co drugim spotkaniu.\n\nGoogle Cloud wypuściło Open Knowledge Format: otwartą specyfikację, jak podać agentowi AI wiedzę o firmie. Zero SDK, zero vendor lock-in - katalog plików markdown, które agent czyta jak dokumentację.\n\nCo to znaczy dla polskiej firmy - w środku.',
      ig: 'Twoje AI nie wie nic o Twojej firmie? 🧠\n\nGoogle Cloud pokazało Open Knowledge Format - wiedza firmowa dla agenta bez żadnego SDK. Katalog plików markdown i tyle.\n\n🔗 Cały wpis - link w komentarzu 👇\n.\n#AI #automatyzacja #sztucznainteligencja #MŚP #agentAI #biznes #GoogleCloud' },

    // ── Wydarzenie: prelekcja ai use_case 11.08.2026 ────────────────────────
    // Pozycja wydarzeniowa: własny `link` (zapisy na Lumie) zamiast wpisu na blogu,
    // oraz osobna grafika na FB (16:9 od organizatora) niż na IG (1:1 w brandzie WS).
    { slug: 'ai-use-case-11-08', img: 'WS-post-08-aiusecase-1080x1080.png', fbImg: 'WS-event-aiusecase-fb.jpg',
      story: 'WS-story-08-aiusecase-1080x1920.png', publishAt: '2026-08-06T10:00:00+02:00',
      link: 'https://luma.com/sp9da9rc', linkLabel: '👉 Zapisy:',
      fb: 'Wiedza w firmie zwykle jest. Problem w tym, że siedzi w głowie jednej osoby, która akurat jest na urlopie. 🌴\n\nA że sezon urlopowy w pełni, to zapraszam 11 sierpnia na ai use_case, gdzie opowiem, jak sobie z tym poradziłem (Pawel Sieczkiewicz, dzięki za zaproszenie).\nPrzyjdźcie pogadać po prelekcji i wymienić się doświadczeniami.\n\nA jeżeli chodzi o konkrety:\n- Po pierwsze, firmowa baza wiedzy zbudowana z tego, co firma i tak już miała. Blog, stare oferty, transkrypty rozmów z klientami, stawki opłat. Nic nowego nie trzeba było pisać, trzeba było to poukładać. W efekcie, cały zespół odpowiada klientom tak samo, niezależnie od tego, kto odbiera telefon.\n- Po drugie, inny problem, ale ta sama choroba. Każda kancelaria to zna: dokumenty przychodzą mailem jako skany, często niewyraźne zdjęcia zrobione telefonem pod kątem. O wersji edytowalnej można pomarzyć, więc nie da się znaleźć niczego, dopóki ktoś nie przejrzy tego ręcznie, strona po stronie.\nWdrożyliśmy OCR, który to rozwiązuje. Wysyłasz maila ze skanami na wewnętrzny adres, w odpowiedzi dostajesz plik z edytowalnym tekstem, obrobiony przez bezpieczny, lokalny model.\n\nOpowiem o tym, co zadziałało, ile trwało i gdzie się po drodze wyłożyłem.\n\n11 sierpnia, 18:00, Toast, Targowa 76, Warszawa.',
      ig: 'Wiedza w firmie zwykle jest. Tylko siedzi w głowie jednej osoby, która akurat jest na urlopie. 🌴\n\nA że sezon urlopowy w pełni - 11 sierpnia w Warszawie opowiem, jak sobie z tym poradziłem.\n\n🧠 Firmowa baza wiedzy zbudowana z tego, co firma i tak już miała: bloga, starych ofert, transkryptów rozmów z klientami. Cały zespół odpowiada klientom tak samo, niezależnie od tego, kto odbiera telefon.\n\n📄 OCR dla kancelarii. Wysyłasz maila ze skanami na wewnętrzny adres, w odpowiedzi dostajesz plik z edytowalnym tekstem - obrobiony przez bezpieczny, lokalny model.\n\nBez działu IT. Bez wdrożenia na pół roku.\n\nOpowiem, co zadziałało, ile trwało i gdzie się po drodze wyłożyłem. Przyjdźcie pogadać po prelekcji.\n\n📍 ai use_case · 11.08, 18:00 · Toast, Targowa 76, Warszawa\n\n🔗 Zapisy - link w komentarzu 👇\n.\n#AI #sztucznainteligencja #automatyzacja #MŚP #biznes #kancelaria #legaltech #bazawiedzy #OCR #Warszawa #wydarzenie #przedsiębiorczość' },
    // ── Wpis z 30.08: baza wiedzy, ktora przekonala sceptykow ────────────────
    // Link idzie w PIERWSZYM KOMENTARZU na obu kanalach (FB przez --fb-now).
    { slug: 'baza-wiedzy-ktora-przekonala-sceptykow', img: 'WS-post-09-baza-wiedzy-1080x1080.png', story: 'WS-story-09-baza-wiedzy-1080x1920.png', publishAt: '2026-08-30T10:00:00+02:00',
      fb: 'Sceptyka w zespole nie przekona prezentacja o agentach AI. Przekona go pierwszy moment, w którym coś realnie oszczędza mu czas.\n\nSpisałem całe nasze wdrożenie firmowej bazy wiedzy - uczciwie, z porażką włącznie. Baza poległa na najprostszym pytaniu świata: ile wynosi opłata roczna. W środku siedział stary wpis z bloga ze stawką 100 zł zamiast 200. Trafiło na nową osobę, która nie miała jak wiedzieć, że to nieaktualne.\n\nWe wpisie: z czego zbudowaliśmy bazę (nie napisaliśmy ani jednego nowego dokumentu), ile to naprawdę trwało i dlaczego akurat takie nudne wdrożenie przekonuje sceptyków szybciej niż ambitny projekt.',
      ig: 'Sceptyka w zespole nie przekona prezentacja o agentach AI. 🤷\n\nPrzekona go pierwszy moment, w którym coś realnie oszczędza mu czas.\n\nOpisałem nasze wdrożenie firmowej bazy wiedzy: co zadziałało, ile naprawdę trwało i na czym poległo. Na najprostszym pytaniu świata: ile wynosi opłata roczna. 100 zamiast 200 zł, stary wpis z bloga i nowa osoba, która nie miała jak wiedzieć.\n\nPlus rzecz, w którą naprawdę wierzę: takie z pozoru błahe wdrożenie robi dla adopcji AI więcej niż niejeden ambitny projekt.\n\n🔗 Cały wpis - link w komentarzu 👇\n.\n#AI #bazawiedzy #automatyzacja #sztucznainteligencja #MŚP #biznes #wdrożenieAI #NotebookLM' },
    // ── Wpis z 04.10: drugi mózg agenta (nagranie z webinaru AI Now Polska 15.09) ──
    // FB: --fb planuje natywnie na 8:00 (link w treści). IG: --ig z crona albo
    // --ig --force drugi-mozg-agenta-jak-ciac-tokeny ręcznie o 8:00.
    { slug: 'drugi-mozg-agenta-jak-ciac-tokeny', img: 'WS-post-10-drugi-mozg-1080x1080.png', story: 'WS-story-10-drugi-mozg-1080x1920.png', publishAt: '2026-10-05T08:00:00+02:00',
      fb: 'Mój agent AI spalał 28 686 tokenów, zanim padło pierwsze pytanie. W każdej sesji.\n\nNa webinarze AI Now Polska pokazywałem, jak zbudowałem mu „drugi mózg” i zbiłem to do około 400. Nagranie jest już dostępne, a na blogu spisałem najważniejsze tezy:\n\n- kontekst to RAM, baza wiedzy to dysk: agent sięga tylko po to, czego naprawdę potrzebuje\n- zmierzyłem to: 73% mniej tokenów w oknie i 53% niższy rachunek\n- ile naprawdę dają popularne narzędzia do oszczędzania tokenów (dużo mniej, niż obiecują w dokumentacji)\n- gdzie się wyłożyłem, łącznie z pamięcią, która milczała przez 3,5 miesiąca\n\nNagranie i cały wpis 👇',
      ig: '28 686 tokenów, zanim agent AI zrobi cokolwiek. W każdej sesji. 😬\n\nNa webinarze AI Now Polska pokazałem, jak „drugi mózg” zbija to do ~400. Agent sięga do bazy wiedzy tylko po to, czego naprawdę potrzebuje.\n\n📉 Zmierzyłem: 73% mniej tokenów w oknie i 53% niższy rachunek.\n🧪 Ile naprawdę dają narzędzia do oszczędzania tokenów (dużo mniej, niż obiecują).\n🙈 Gdzie się wyłożyłem.\n\nNagranie jest już na YouTube, a najważniejsze tezy spisałem na blogu.\n\n🔗 Nagranie i cały wpis - link w komentarzu 👇\n.\n#AI #agentAI #sztucznainteligencja #automatyzacja #bazawiedzy #ClaudeCode #tokeny #webinar #MŚP' },

    // ── Wpis z 15.10: DigUp, szukanie plików po zawartości ──────────────────────
    // Link do repo (nie do bloga), zgodnie z zaakceptowanym copy. FB: --fb (link w treści),
    // IG: --ig --force digup-szukanie-plikow-po-zawartosci (link w pierwszym komentarzu).
    { slug: 'digup-szukanie-plikow-po-zawartosci', img: 'WS-post-11-digup-1080x1080.png', story: 'WS-story-11-digup-1080x1920.png', publishAt: '2026-10-15T15:35:00+02:00',
      link: 'https://github.com/ARahim3/DigUp', linkLabel: '🔗',
      fb: 'Pamiętasz, co było w pliku, ale nie pamiętasz, jak się nazywał? 🕵️‍♂️\n\nDigUp to darmowa apka open source, która szuka po zawartości plików. Wpisujesz, co było na zdjęciu albo o czym mówili w nagraniu, a ona otwiera plik we właściwym miejscu, np. film od 42. sekundy.\n\nDziała lokalnie, więc firmowe pliki nie wychodzą z komputera. Pod spodem pracuje EmbeddingGemma 2.',
      ig: 'Pamiętasz, co było w pliku, ale nie pamiętasz nazwy? 🕵️‍♂️\n\nDigUp szuka po zawartości: opisujesz zdjęcie albo fragment nagrania, a apka otwiera plik we właściwym miejscu. Działa lokalnie, pliki nie wychodzą z komputera.\n\nDarmowe i open source.\n\n🔗 Link do repo w komentarzu 👇\n.\n#AI #opensource #produktywność #narzędziaAI #MŚP' },


    // ── Wpis z 28.10: które AI kupić dla firmy (Copilot, Gemini, ChatGPT Business, Claude Team) ──
    // Czas zimowy (CET), wiec offset +01:00. FB: --fb planuje natywnie wideo (link w tresci).
    // IG: --ig --force z jednorazowego wyzwalacza o 9:00, Reels + Story wideo. PNG to fallback, gdy wideo nie przejdzie.
    // Zrodlo wideo: assets/blog/ktore-ai-kupic/motion/ (HyperFrames).
    { slug: 'ktore-ai-kupic-dla-firmy-copilot-chatgpt-claude-gemini', img: 'WS-post-12-ktore-ai-1080x1080.png', fbImg: 'WS-post-12-ktore-ai-fb-1080x1080.png',
      story: 'WS-story-12-ktore-ai-1080x1920.png', publishAt: '2026-10-28T09:00:00+01:00',
      video: 'WS-reel-12-ktore-ai-1080x1920.mp4', storyVideo: 'WS-reel-12-ktore-ai-1080x1920.mp4',
      fbVideo: 'WS-video-12-ktore-ai-fb-1080x1080.mp4', cover: 'WS-reel-12-ktore-ai-cover-1080x1920.png',
      fb: 'Firma kupiła licencje AI dla 300 osób. Po kilku miesiącach regularnie korzystało z nich najwyżej pięć osób. Taką historię opisał na Reddicie administrator IT.\n\nPorównałem cztery pakiety, które kosztują podobnie: Microsoft 365 Copilot Business, Gemini w Google Workspace, ChatGPT Business i Claude Team. Różnią się tym, do jakich narzędzi pasują.\n\nWe wpisie znajdziesz ceny sprawdzone 27 października, podpowiedź, kiedy który pakiet ma sens, i plan 30-dniowego pilotażu na kilku osobach, zanim zapłacisz za wszystkich.',
      ig: '300 licencji AI, a po kilku miesiącach korzysta z nich najwyżej pięć osób. Taką historię opisał na Reddicie administrator IT. 😬\n\nCopilot, Gemini, ChatGPT Business czy Claude Team? Kosztują podobnie, a różnią się tym, do czego pasują.\n\nPorównałem ceny i pułapki każdego z nich. Do tego plan 30-dniowego pilotażu, zanim kupisz licencje dla wszystkich.\n\n🔗 Cały wpis - link w komentarzu 👇\n.\n#AI #MŚP #ChatGPT #Copilot #Gemini #Claude #narzędziaAI #biznes' },

    // ── Webinar De-slop na żywo, Vibers Tribe, 10.11 ─────────────────────────────
    // Czas zimowy (CET), wiec offset +01:00. FB: --fb planuje natywnie wideo (link w tresci).
    // IG: --ig --force z wyzwalacza, Reels + Story wideo. PNG to fallback, gdy wideo nie przejdzie.
    // Zrodlo wideo: repo vibers-tribe-kurs, promo/motion-webinar/ (HyperFrames).
    { slug: 'webinar-de-slop-na-zywo-10-11', img: 'WS-post-13-webinar-1080x1080.png', story: 'WS-story-13-webinar-1080x1920.png', publishAt: '2026-11-05T09:00:00+01:00',
      video: 'WS-reel-13-webinar-1080x1920.mp4', storyVideo: 'WS-reel-13-webinar-1080x1920.mp4',
      fbVideo: 'WS-video-13-webinar-fb-1080x1080.mp4', cover: 'WS-reel-13-webinar-cover-1080x1920.png',
      link: 'https://viberstribe.pl', linkLabel: '👉 Dołączcie do Vibers Tribe:',
      fb: 'Swoją stronę można poprawiać po cichu, aż wyjdzie. Z cudzą przy ludziach tak się nie da.\n\nWe wtorek 10.11 o 17:30 nasz założyciel, Jakub Bednarz, poprowadzi webinar „De-slop na żywo” i przebuduje na nim trzy strony członków Vibers Tribe.\n\n„De-slop” to po prostu przebudowa strony, na której pojawiają się powtarzalne wzorce AI. Chodzi o to, żeby strona mówiła to, co autor chce przekazać, i nie zawierała utartych haseł. Takich. Wiecie. Mocnych. Rewolucyjnych. I zupełnie o niczym.\n\nNie wiemy jeszcze do końca, co z tych stron wyjdzie, ale na żywo zobaczycie:\n\n- jakie zasady i instrukcje Jakub pisze agentowi,\n- co bezlitośnie wyrzuca z draftu,\n- gdzie szuka inspiracji,\n- co robi, kiedy agent proponuje mu coś słabego.\n\nJedną z trzech stron jest SejmPage. To superciekawy projekt i polecamy go sprawdzić. Narzędzie śledzi potencjalne zmiany w prawie dla firm, zanim wejdą w życie, i wysyła mailem konkretne podsumowania.\n\nWebinar jest tylko dla członków Vibers Tribe i odbędzie się w społeczności na platformie Skool. Czeka tam na Was też mini-kurs Jakuba „De-slop. Design z AI od researchu do publikacji”: cztery lekcje wideo i starter pack z materiałami do wdrożenia i testem slopu, więc swój projekt możecie sprawdzić jeszcze przed webinarem.',
      ig: 'Swoją stronę można poprawiać po cichu, aż wyjdzie. Z cudzą przy ludziach tak się nie da.\n\nWe wtorek 10.11 o 17:30 nasz założyciel, Jakub Bednarz, poprowadzi webinar „De-slop na żywo” i przebuduje na nim trzy strony członków Vibers Tribe.\n\n„De-slop” to po prostu przebudowa strony, na której pojawiają się powtarzalne wzorce AI. Chodzi o to, żeby strona mówiła to, co autor chce przekazać, i nie zawierała utartych haseł. Takich. Wiecie. Mocnych. Rewolucyjnych. I zupełnie o niczym.\n\nNie wiemy jeszcze do końca, co z tych stron wyjdzie, ale na żywo zobaczycie:\n\n- jakie zasady i instrukcje Jakub pisze agentowi,\n- co bezlitośnie wyrzuca z draftu,\n- gdzie szuka inspiracji,\n- co robi, kiedy agent proponuje mu coś słabego.\n\nJedną z trzech stron jest SejmPage, superciekawe narzędzie. Śledzi potencjalne zmiany w prawie dla firm, zanim wejdą w życie, i wysyła mailem konkretne podsumowania.\n\nWebinar jest tylko dla członków Vibers Tribe i odbędzie się w społeczności na platformie Skool. Do Vibers Tribe dołączycie przez viberstribe.pl.\n.\n#AI #webdesign #vibecoding #webinar' },

    // ── Wpisy SEO, etap 1: agent AI (przebudowany wpis) i automatyzacja procesów ──
    // Czas zimowy (CET), wiec offset +01:00. IG idzie z LaunchAgenta o 10:00, FB planuje --fb.
    // Wpis o agentach byl juz w harmonogramie 14.07, dlatego osobny slug i `link`.
    // Zrodlo wideo: assets/blog/seo-2026-12/motion/ (HyperFrames).
    { slug: 'agent-ai-2026-12', img: 'WS-post-14-agent-1080x1080.png', story: 'WS-story-14-agent-1080x1920.png', publishAt: '2026-12-08T10:00:00+01:00',
      video: 'WS-reel-14-agent-1080x1920.mp4', storyVideo: 'WS-reel-14-agent-1080x1920.mp4',
      fbVideo: 'WS-video-14-agent-fb-1080x1080.mp4', cover: 'WS-reel-14-agent-cover-1080x1920.png',
      link: 'https://workshift.pl/blog/o-co-chodzi-z-tymi-agentami',
      fb: '„Zbudujemy Ci agenta AI”. Zanim zapytasz o cenę, zapytaj, co dokładnie jest w środku.\n\nChatbot odpowiada na pytanie. Automatyzacja wykonuje kroki, które ktoś zapisał wcześniej. Agent dostaje cel i sam dobiera kolejne kroki.\n\nCzego potrzebujesz, pokaże prosty test. Jeżeli wszystkie kroki zadania da się z góry narysować na schemacie, wystarczy automatyzacja. Agent przydaje się wtedy, gdy schematu nie da się narysować do końca, bo co chwilę trafia się wyjątek.\n\nWe wpisie znajdziesz przykłady z małej firmy, ryzyka i koszty. Piszemy też, gdzie agent jest zbędny.',
      ig: '„Zbudujemy Ci agenta AI”. A co dokładnie jest w środku? 🤔\n\nChatbot odpowiada na pytanie. Automatyzacja wykonuje zapisane kroki. Agent dostaje cel i sam dobiera kolejne kroki.\n\nProsty test: jeżeli wszystkie kroki zadania da się z góry narysować na schemacie, wystarczy automatyzacja.\n\nWe wpisie są przykłady z małej firmy, ryzyka i koszty. Piszemy też, gdzie agent jest zbędny.\n\n🔗 Cały wpis - link w komentarzu 👇\n.\n#AI #agentAI #automatyzacja #MŚP #biznes #sztucznainteligencja' },

    { slug: 'automatyzacja-procesow-biznesowych', img: 'WS-post-15-automatyzacja-1080x1080.png', story: 'WS-story-15-automatyzacja-1080x1920.png', publishAt: '2026-12-10T10:00:00+01:00',
      video: 'WS-reel-15-automatyzacja-1080x1920.mp4', storyVideo: 'WS-reel-15-automatyzacja-1080x1920.mp4',
      fbVideo: 'WS-video-15-automatyzacja-fb-1080x1080.mp4', cover: 'WS-reel-15-automatyzacja-cover-1080x1920.png',
      fb: 'Faktura przychodzi mailem. Ktoś ją zapisuje na dysku, przepisuje kwotę do arkusza, wysyła do akceptacji, a potem przypomina o płatności.\n\nKażdy taki krok trwa chwilę, ale powtarza się dziesiątki razy w miesiącu. Policzmy na przykładowym procesie: 300 razy w miesiącu po 5 minut to 25 godzin. Jeżeli automatyzacja przejmie 80%, zostaje 5 godzin ręcznej pracy.\n\nTo, czy się opłaci, zależy od kosztu wdrożenia i narzędzi oraz od tego, czy wykorzystasz odzyskany czas. Czasem wystarczy funkcja w programie, który już masz.\n\nWe wpisie jest cały rachunek, który powtórzysz na własnych liczbach, i pięć pytań, które pomogą wybrać pierwszy proces.',
      ig: 'Proces, który trwa 5 minut i powtarza się 300 razy w miesiącu, zajmuje 25 godzin. ⏱️\n\nJeżeli automatyzacja przejmie 80%, zostaje 5 godzin ręcznej pracy. To tylko przykład, więc policz to na własnych liczbach.\n\nWe wpisie znajdziesz cały rachunek i pięć pytań, które pomogą wybrać pierwszy proces. Czasem wystarczy funkcja w programie, który już masz.\n\n🔗 Cały wpis - link w komentarzu 👇\n.\n#automatyzacja #AI #MŚP #biznes #procesy #produktywność' },
];

async function graph(pathname, { method = 'GET', params, token = TOKEN } = {}) {
    const url = new URL(API + pathname);
    if (method === 'GET' && params) for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    const body = method === 'POST' && params ? new URLSearchParams({ ...params, access_token: token }) : undefined;
    if (method === 'GET') url.searchParams.set('access_token', token);
    const res = await fetch(url, { method, body });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.error) {
        const e = json.error || {};
        throw new Error(`Graph ${method} ${pathname} → ${e.message || res.status} (code ${e.code ?? '?'})`);
    }
    return json;
}

function loadState() {
    try { return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')); } catch { return {}; }
}
function saveState(s) { fs.writeFileSync(STATE_FILE, JSON.stringify(s, null, 2)); }

const imgUrl = (f) => `${ASSET_BASE}/${f}`;

// Najpierw wideo, przy błędzie statyczna grafika (fallback). Zwraca wynik i użyty tryb.
async function videoOrImage(label, videoFn, imageFn) {
    if (videoFn) {
        try { return { res: await videoFn(), mode: 'video' }; }
        catch (e) { console.log(`  ${label}: wideo nie przeszło (${e.message}), publikuję grafikę`); }
    }
    return { res: await imageFn(), mode: 'image' };
}
// Domyślnie wpis na blogu. Pozycje wydarzeniowe podają własny `link` (np. zapisy na Lumie)
// oraz opcjonalnie `linkLabel` (etykieta przed URL-em w poście FB / komentarzu IG).
const linkFor = (p) => p.link || `${BLOG_BASE}/${p.slug}`;
const fbLinkLine = (p) => `${p.linkLabel || '📖'} ${linkFor(p)}`;
const igLinkLine = (p) => `${p.linkLabel ? p.linkLabel : 'Cały wpis 👉'} ${linkFor(p)}`;

// ── Discovery: strona FB + konto IG ─────────────────────────────────────────
async function resolveTargets() {
    const { data = [] } = await graph('/me/accounts', { params: { fields: 'id,name,access_token,instagram_business_account' } });
    if (!data.length) throw new Error('Token nie widzi żadnej strony FB. Sprawdź scope pages_show_list / pages_manage_posts.');
    let page = process.env.SOCIAL_PAGE_ID ? data.find((p) => p.id === process.env.SOCIAL_PAGE_ID) : (data.length === 1 ? data[0] : null);
    if (!page) {
        console.log('Wiele stron - ustaw SOCIAL_PAGE_ID na jedną z:');
        for (const p of data) console.log(`  ${p.id}  ${p.name}${p.instagram_business_account ? '  (IG: ' + p.instagram_business_account.id + ')' : '  (brak IG)'}`);
        process.exit(2);
    }
    return { pageId: page.id, pageToken: page.access_token, igId: page.instagram_business_account?.id || null };
}

// ── FB: zaplanuj wszystkie posty natywnie ───────────────────────────────────
async function scheduleFacebook({ pageId, pageToken }) {
    const state = loadState();
    for (const p of POSTS) {
        const key = `fb:${p.slug}`;
        if (state[key]) { console.log(`FB pominięty (już zaplanowany): ${p.slug}`); continue; }
        const ts = Math.floor(new Date(p.publishAt).getTime() / 1000);
        if (ts < Math.floor(Date.now() / 1000) + 600) { console.log(`FB pominięty (termin <10 min od teraz): ${p.slug}`); continue; }
        const text = `${p.fb}\n\n${fbLinkLine(p)}`;
        const { res, mode } = await videoOrImage('FB',
            p.fbVideo && (() => graph(`/${pageId}/videos`, {
                method: 'POST',
                token: pageToken,
                params: { file_url: imgUrl(p.fbVideo), description: text, published: 'false', scheduled_publish_time: String(ts) },
            })),
            () => graph(`/${pageId}/photos`, {
                method: 'POST',
                token: pageToken,
                params: { url: imgUrl(p.fbImg || p.img), caption: text, published: 'false', scheduled_publish_time: String(ts) },
            }));
        state[key] = { id: res.id || res.post_id, at: p.publishAt, mode };
        saveState(state);
        console.log(`FB zaplanowany (${mode}): ${p.slug} → ${p.publishAt} (${res.id || res.post_id})`);
    }
}

// FB natychmiast + link w PIERWSZYM KOMENTARZU (zamiast w treści posta).
// Zaplanowanemu postowi nie da się dodać komentarza przed publikacją, więc ten
// tryb publikuje od razu i dopiero wtedy komentuje. Do postów, gdzie zależy nam
// na zasięgu - link w treści go obniża.
async function publishFacebookNow({ pageId, pageToken }, forceSlug) {
    const state = loadState();
    for (const p of POSTS) {
        if (forceSlug && p.slug !== forceSlug) continue;
        const key = `fb:${p.slug}`;
        if (state[key]) { console.log(`FB pominięty (już opublikowany/zaplanowany): ${p.slug}`); continue; }
        const res = await graph(`/${pageId}/photos`, {
            method: 'POST',
            token: pageToken,
            params: { url: imgUrl(p.fbImg || p.img), caption: p.fb, published: 'true' },
        });
        const postId = res.post_id || res.id;
        state[key] = { id: postId, at: new Date().toISOString(), mode: 'now' };
        saveState(state);
        console.log(`FB opublikowany: ${p.slug} (${postId})`);
        try {
            const c = await graph(`/${postId}/comments`, { method: 'POST', token: pageToken, params: { message: fbLinkLine(p) } });
            console.log(`  komentarz z linkiem dodany (${c.id})`);
        } catch (e) { console.log(`  (komentarz FB nie dodany: ${e.message})`); }
    }
}

// Kontener IG przetwarza się asynchronicznie - media_publish przed FINISHED
// zwraca code 9007 "Media ID is not available". Czekamy do skutku (obraz ~60 s, wideo ~5 min).
async function waitForContainer(creationId, tries = 20) {
    for (let i = 0; i < tries; i++) {
        const { status_code } = await graph(`/${creationId}`, { params: { fields: 'status_code' } });
        if (status_code === 'FINISHED') return;
        if (status_code === 'ERROR') throw new Error(`Kontener ${creationId} w stanie ERROR (sprawdź URL/format obrazka).`);
        await new Promise((r) => setTimeout(r, 3000));
    }
    throw new Error(`Kontener ${creationId} nie osiągnął FINISHED w ${tries * 3} s.`);
}

// ── IG: publikuj dojrzałe (feed + story), dodaj link w komentarzu ────────────
async function publishInstagram({ igId }, forceSlug) {
    if (!igId) throw new Error('Strona nie ma podpiętego konta IG Business. Podłącz IG w ustawieniach strony.');
    const state = loadState();
    const now = Date.now();
    for (const p of POSTS) {
        if (forceSlug && p.slug !== forceSlug) continue;
        const due = forceSlug || new Date(p.publishAt).getTime() <= now;
        if (!due) continue;

        // Feed
        const feedKey = `ig:${p.slug}`;
        if (!state[feedKey]) {
            const publish = async (params, tries) => {
                const c = await graph(`/${igId}/media`, { method: 'POST', params });
                await waitForContainer(c.id, tries);
                return graph(`/${igId}/media_publish`, { method: 'POST', params: { creation_id: c.id } });
            };
            const reel = { media_type: 'REELS', video_url: imgUrl(p.video), caption: p.ig, share_to_feed: 'true' };
            if (p.cover) reel.cover_url = imgUrl(p.cover);
            const { res: pub, mode } = await videoOrImage('IG feed',
                p.video && (() => publish(reel, 100)),
                () => publish({ image_url: imgUrl(p.img), caption: p.ig }));
            state[feedKey] = { id: pub.id, at: new Date().toISOString(), mode };
            saveState(state);
            // Link jako pierwszy komentarz (IG nie lubi linków w caption).
            // BYŁO: linkFor(p.slug) - linkFor oczekuje obiektu posta, nie stringa.
            // Dla stringa `p.link` trafiało w String.prototype.link, więc komentarz
            // publikował się jako "Cały wpis 👉 function link() { [native code] }".
            try { await graph(`/${pub.id}/comments`, { method: 'POST', params: { message: igLinkLine(p) } }); } catch (e) { console.log(`  (komentarz IG nie dodany: ${e.message})`); }
            console.log(`IG feed opublikowany (${mode}): ${p.slug} (${pub.id})`);
        }
        // Story
        const storyKey = `ig-story:${p.slug}`;
        if (!state[storyKey]) {
            const publish = async (params, tries) => {
                const c = await graph(`/${igId}/media`, { method: 'POST', params });
                await waitForContainer(c.id, tries);
                return graph(`/${igId}/media_publish`, { method: 'POST', params: { creation_id: c.id } });
            };
            const { res: pub, mode } = await videoOrImage('IG story',
                p.storyVideo && (() => publish({ video_url: imgUrl(p.storyVideo), media_type: 'STORIES' }, 100)),
                () => publish({ image_url: imgUrl(p.story), media_type: 'STORIES' }));
            state[storyKey] = { id: pub.id, at: new Date().toISOString(), mode };
            saveState(state);
            console.log(`IG story opublikowane (${mode}): ${p.slug} (${pub.id})`);
        }
    }
}

// ── main ────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const forceSlug = has('--force') ? args[args.indexOf('--force') + 1] : null;

if (has('--plan') || args.length === 0) {
    console.log('Harmonogram (Europe/Warsaw):\n');
    for (const p of POSTS) console.log(`  ${p.publishAt}  ${p.slug}\n      FB: ${p.fb.split('\n')[0].slice(0, 70)}...\n      IG: ${p.ig.split('\n')[0].slice(0, 70)}...`);
    console.log('\nObrazki (muszą być wdrożone na workshift.pl/social/ PRZED publikacją):');
    console.log(`  baza: ${ASSET_BASE}`);
    console.log('\nUżycie: --fb (planuje FB, link w treści), --fb-now --force <slug> (FB od razu, link w komentarzu),');
    console.log('       --ig (publikuje dojrzałe IG, do crona), --ig --force <slug> (1 od razu)');
    process.exit(0);
}

const targets = await resolveTargets();
console.log(`Strona FB: ${targets.pageId}${targets.igId ? ` · IG: ${targets.igId}` : ' · brak IG'}\n`);
if (has('--fb')) await scheduleFacebook(targets);
if (has('--fb-now')) await publishFacebookNow(targets, forceSlug);
if (has('--ig')) await publishInstagram(targets, forceSlug);
console.log('\nGotowe. Stan zapisany w .social-state.json (idempotencja).');

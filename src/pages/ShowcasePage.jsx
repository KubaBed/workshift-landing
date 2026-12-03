import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Logo } from '@/components/ui/Logo';
import { GradientDivider } from '@/components/ui/GradientDivider';
import { Highlighter } from '@/components/ui/Highlighter';
import { ServiceArticle } from '@/components/ui/ServiceArticle';
import { ServiceFaq } from '@/components/ui/ServiceFaq';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { IntegrationsMarquee } from '@/components/ui/IntegrationsMarquee';
import { AnimatedProcessIcon } from '@/components/ui/AnimatedProcessIcon';
import { LineFigure, LINE_FIGURES } from '@/components/ui/LineFigure';
import { getServiceById } from '@/data/services';
import { BoardSection, PartDivider, ExtraSections } from '@/components/offer/OfferSections';
import { SzkicHowItWorks } from '@/components/szkic/SzkicHowItWorks';
import { SzkicBento } from '@/components/szkic/SzkicBento';
import PromptGenerator from '@/components/ui/PromptGenerator';

// Przykładowa "Część 1 dla zarządu" (dane neutralne, wymyślone). Schemat: pole `board` oferty.
const SAMPLE_OFFER_SECTIONS = [
  {
    type: 'bars',
    label: 'Przykład',
    title: 'Dwie serie: grupa A i grupa B',
    unit: '%',
    decimals: 1,
    max: 60,
    series: [{ name: 'Grupa A', tone: 'main' }, { name: 'Grupa B', tone: 'compare' }],
    rows: [
      { label: 'Kategoria pierwsza', note: 'opis próby', values: [5.8, 17] },
      { label: 'Kategoria druga', values: [14.8, 30.4] },
      { label: 'Kategoria trzecia', values: [45.8, 55] },
    ],
    source: 'dane przykładowe',
  },
  {
    type: 'bars',
    title: 'Jedna seria bez legendy',
    unit: '%',
    max: 45,
    rows: [
      { label: 'Zadanie A', note: 'badanie 1, 450 osób', values: [40] },
      { label: 'Zadanie B', note: 'badanie 2, 760 osób', values: [25] },
      { label: 'Zadanie C', values: [5.4], display: ['ok. 5%'] },
    ],
    source: 'dane przykładowe',
  },
  {
    label: 'Demo',
    title: 'Osadzone demo',
    embed: { src: '/brand/', title: 'Przykładowa strona w ramce', height: 360, note: 'Hasło takie samo jak do oferty.' },
  },
  {
    label: 'Diagram',
    title: 'Diagram wstawiony w ofertę',
    figure: {
      caption: 'Dane przykładowe',
      minWidth: 420,
      svg: `<svg viewBox="0 0 420 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Przykładowy przebieg w trzech krokach">
<rect width="420" height="120" fill="#E6E8DD"/>
<rect x="16" y="36" width="112" height="48" rx="6" fill="#F7F8F3" stroke="#000"/><text x="72" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="13">Zgłoszenie</text>
<rect x="154" y="36" width="112" height="48" rx="6" fill="#9CE069" stroke="#000" stroke-width="1.4"/><text x="210" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="13">Decyzja</text>
<rect x="292" y="36" width="112" height="48" rx="6" fill="#F7F8F3" stroke="#000"/><text x="348" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="13">Wynik</text>
<path d="M128 60 H150 M266 60 H288" stroke="#595959" stroke-width="1.4"/>
</svg>`,
    },
  },
];

const SAMPLE_BOARD = {
  label: 'Część 1 · Dla zarządu',
  title: 'Asystent, który zna Państwa zamówienia, magazyn i faktury',
  lead: 'Proponuję zbudować asystenta: jedną aplikację na komputer i telefon. Asystent zna Państwa umowy z dostawcami, stany magazynowe i faktury. Odpowiada na pytania, pilnuje terminów i przygotowuje zestawienia, które dziś ktoś składa ręcznie.',
  scenesLabel: 'Trzy sytuacje z naszej rozmowy',
  scenes: [
    {
      tag: 'Pierwszy moduł',
      featured: true,
      title: 'Przed rozmową z dostawcą',
      today: 'Przed negocjacjami ktoś ręcznie zbiera ceny, rabaty i reklamacje dostawcy z kilku arkuszy. Każdy sam pilnuje końca umów.',
      assistant: 'Pan otwiera na telefonie kartę dostawcy i widzi jego umowy, obroty i otwarte reklamacje. O końcu umowy asystent przypomina sam, mailem albo w Teams.',
      gain: 'Zespół przestaje składać tabelki przed rozmowami. Koniec każdej umowy widać z wyprzedzeniem.',
    },
    {
      tag: 'Moduł do wyboru',
      title: 'Gdy kończy się towar',
      today: 'Brak towaru widać dopiero wtedy, gdy klient dzwoni z pytaniem o dostawę.',
      assistant: 'Asystent porównuje stany z zamówieniami klientów i podpowiada, co zamówić u którego dostawcy. Zamówienie zatwierdza człowiek.',
      gain: 'Mają Państwo czas, żeby zamówić towar, zanim klient zapyta.',
    },
    {
      tag: 'Moduł do wyboru',
      title: 'Co miesiąc przy fakturach',
      today: 'Faktury kosztowe ktoś porównuje z zamówieniami ręcznie, pozycja po pozycji.',
      assistant: 'Na początku miesiąca lista rozbieżności czeka gotowa. Księgowa ją sprawdza i zatwierdza.',
      gain: 'Księgowa sprawdza tylko rozbieżności zamiast całych faktur.',
    },
  ],
  note: 'W każdej z tych sytuacji decyzję podejmuje człowiek. Przy każdej informacji asystent pokazuje, z którego dokumentu ją wziął.',
  start: {
    title: 'Jak zaczynamy',
    steps: [
      { label: 'Krok 1', title: 'Warsztat w Państwa firmie', meta: '2 tygodnie', price: '4 900 PLN netto', text: 'Przez dzień na miejscu i kilka rozmów przez Teams poznaję, kto czym się zajmuje i gdzie ucieka najwięcej czasu. Na koniec dostają Państwo plan modułów.', note: 'Jeśli umowa obejmie co najmniej dwa moduły, cenę warsztatu odejmujemy od ich ceny.' },
      { label: 'Krok 2', title: 'Pierwszy moduł: karta dostawcy', meta: '4-6 tygodni po warsztacie', price: '19 900 PLN netto', text: 'Asystent wczytuje umowy z dostawcami, prowadzi ich karty i przypomina o terminach. Działa na telefonie i w przeglądarce.' },
      { label: 'Krok 3', title: 'Kolejne moduły, gdy będą potrzebne', meta: 'stała cena za moduł', price: 'od 6 900 PLN netto', text: 'Kolejne moduły wybierają Państwo z listy w części 2.' },
    ],
    example: { label: 'Przykład startu', text: 'Warsztat i pierwszy moduł kosztują razem 24 800 PLN netto.' },
  },
  demo: { label: 'Zobacz, jak to działa', url: 'https://workshift.pl/', text: 'Demo pokazuje te trzy sytuacje na przykładowych danych. Działa na telefonie i na komputerze.', cta: 'Otwórz demo' },
  closing: 'Chętnie przejdę przez demo z Państwem na 30-minutowym spotkaniu na Teams.',
};

/**
 * /showcase - katalog komponentów Workshift.
 *
 * Po co: nowy komponent buduje się TUTAJ, zanim trafi na stronę. Bez tego każdy
 * komponent powstaje od razu w kontekście gotowej sekcji, co zabija eksplorację
 * wariantów (grawitacja prototypu). Patrz vault: wiki/playbooks/design-with-ai-de-slop.md
 *
 * Strona działa też na produkcji (workshift.pl/showcase), żeby dało się wysłać link
 * współpracownikowi. Trzy warstwy odcięcia od wyszukiwarek:
 *   1. nagłówek X-Robots-Tag w vercel.json (działa bez wykonania JS - to ta istotna)
 *   2. meta robots wstrzykiwany poniżej (wzorzec z OfferPage.jsx)
 *   3. Disallow w public/robots.txt, brak wpisu w sitemap.xml
 * Nie ma linku do tej trasy z żadnej strony - dostęp tylko przez wpisanie adresu.
 *
 * Uzupełniaj przy KAŻDYM nowym komponencie w src/components/ui/.
 */

function Section({ id, title, note, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-black/10 py-12">
      <header className="mb-6">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-black/50">{id}</h2>
        <h3 className="mt-1 text-2xl font-normal">{title}</h3>
        {note && <p className="mt-2 max-w-2xl text-sm text-black/60">{note}</p>}
      </header>
      {children}
    </section>
  );
}

function ShowcaseIconTile({ name }) {
  const [active, setActive] = useState(false);
  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className="flex flex-col items-center gap-2 rounded-[10px] border border-black/5 bg-sage p-5 transition-colors hover:border-black/15"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-black/5 bg-white text-black">
        <AnimatedProcessIcon name={name} active={active} />
      </div>
      <span className="font-mono text-xs text-black/50">{name}</span>
    </div>
  );
}

// Opis figur LineFigure: co pokazuje figura i którą usługę mogłaby ilustrować.
const FIGURE_NOTES = {
  relay: {
    label: 'Dane przechodzą przez kolejne kroki procesu',
    text: 'Dane przechodzą przez kolejne kroki. Ścieżka do kafelka pod kursorem zapala się krok po kroku.',
    fit: 'automatyzacja procesów, przepływy danych',
  },
  hub: {
    label: 'Jeden system połączony z ośmioma narzędziami',
    text: 'Jeden system w środku i osiem narzędzi wokół. Kafelek pod kursorem unosi się, a jego połączenie staje się ciągłe.',
    fit: 'integracje narzędzi',
  },
  settle: {
    label: 'Rozrzucone elementy układają się w strukturę',
    text: 'Rozrzucone kafelki układają się w drzewo, gdy kursor podchodzi bliżej.',
    fit: 'audyt, porządkowanie procesów',
  },
  format: {
    label: 'Krzywe wiersze dokumentu wskakują na miejsce',
    text: 'Plik z krzywymi wierszami. Kursor przesuwa się w dół, a wiersze nad nim wskakują na miejsce.',
    fit: 'dokumenty, faktury, OCR',
  },
};

function ShowcaseFigureCard({ name, tone, intensity, play }) {
  const [read, setRead] = useState('rest');
  const note = FIGURE_NOTES[name];
  return (
    <div className={`rounded-lg border p-4 ${tone === 'dark' ? 'border-white/15' : 'border-black/10'}`}>
      <LineFigure figure={name} tone={tone} intensity={intensity} play={play} label={note.label} onRead={setRead} />
      <div className="mt-3 flex items-baseline justify-between gap-4 font-mono text-xs">
        <span>{name}</span>
        <span className="opacity-50" aria-hidden="true">{read}</span>
      </div>
      <p className="mt-2 text-sm opacity-70">{note.text}</p>
      <p className="mt-1 font-mono text-xs opacity-50">pasuje do: {note.fit}</p>
    </div>
  );
}

function Swatch({ name, value, token }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-20 w-full rounded-lg border border-black/10"
        style={{ background: value }}
      />
      <div className="font-mono text-xs leading-relaxed">
        <div>{name}</div>
        <div className="text-black/50">{value}</div>
        <div className="text-black/40">{token}</div>
      </div>
    </div>
  );
}

// Sekcje strony głównej podglądane przez istniejący mechanizm ?preview=<key> w App.jsx
const SECTION_KEYS = [
  'hero', 'quote', 'services', 'process', 'industries', 'metrics',
  'about', 'testimonials', 'faq', 'contact', 'cta', 'footer',
];

const BUTTON_VARIANTS = [
  'accent', 'accent-outline', 'default', 'outline', 'secondary', 'ghost', 'link', 'destructive',
];
const BUTTON_SIZES = ['xs', 'sm', 'default', 'lg'];

export default function ShowcasePage() {
  const [dark, setDark] = useState(false);
  const [figIntensity, setFigIntensity] = useState(0.5);
  const [figPlay, setFigPlay] = useState(false);

  // noindex tylko dla tej trasy. index.html ma już <meta name="robots" content="index, follow">,
  // więc NIE dokładamy drugiego tagu (dwa sprzeczne meta robots to proszenie się o kłopoty) -
  // nadpisujemy istniejący i przywracamy wartość w cleanupie, bo w SPA <head> przeżywa nawigację.
  useEffect(() => {
    const existing = document.querySelector('meta[name="robots"]');
    const meta = existing || document.createElement('meta');
    const prevContent = existing ? existing.getAttribute('content') : null;
    const prevTitle = document.title;

    meta.setAttribute('name', 'robots');
    meta.setAttribute('content', 'noindex,nofollow,noarchive');
    if (!existing) document.head.appendChild(meta);
    document.title = 'Showcase komponentów | Workshift (nieindeksowane)';

    return () => {
      if (existing) {
        meta.setAttribute('content', prevContent);
      } else {
        try { document.head.removeChild(meta); } catch { /* ok */ }
      }
      document.title = prevTitle;
    };
  }, []);

  return (
    <div className={dark ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-sage text-black'}>
      <div className="mx-auto w-full max-w-[1320px] px-5 py-10">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <div>
            <h1 className="text-3xl font-normal">Showcase komponentów</h1>
            <p className="mt-1 text-sm text-black/60">
              Buduj tu komponent, zanim wejdzie na stronę. Strona jest nieindeksowana
              i nigdzie nie podlinkowana.
            </p>
          </div>
          <Button variant="accent-outline" onClick={() => setDark((d) => !d)}>
            Tło: {dark ? 'czarne' : 'sage'}
          </Button>
        </header>

        <nav className="flex flex-wrap gap-x-4 gap-y-1 border-y border-black/10 py-3 font-mono text-xs uppercase tracking-wider">
          {['tokens', 'typografia', 'buttons', 'forms', 'brand', 'figury', 'oferta-zarzad', 'sekcje'].map((id) => (
            <a key={id} href={`#${id}`} className="hover:underline">{id}</a>
          ))}
        </nav>

        <Section
          id="tokens"
          title="Kolory"
          note="Źródło prawdy: src/index.css. Czerń jest tłem SEKCJI, nie motywem strony."
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            <Swatch name="sage" value="#E6E8DD" token="--color-sage / bg-sage" />
            <Swatch name="lime" value="#9CE069" token="--color-lime / bg-lime" />
            <Swatch name="black" value="#000000" token="--color-dark" />
            <Swatch name="muted dark" value="#595959" token="--color-muted-dark" />
            <Swatch name="muted light" value="#AAAAAA" token="--color-muted-light" />
          </div>
        </Section>

        <Section
          id="typografia"
          title="Typografia"
          note="Inter + IBM Plex Mono, self-hosted z public/fonts. Nagłówki mają font-weight 400 - bold (700) jest zarezerwowany dla wordmarku."
        >
          <div className="space-y-4">
            <p className="text-5xl font-normal leading-tight">H1 / 48 / 400 - Automatyzacja bez etatu</p>
            <p className="text-3xl font-normal">H2 / 30 / 400 - Co robimy</p>
            <p className="text-xl font-normal">H3 / 20 / 400 - Jak przebiega wdrożenie</p>
            <p className="max-w-2xl text-base">
              Body / 16 - tekst akapitowy w Inter. Polska typografia: tylko dywiz, nigdy pauza.
            </p>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-black/60">
              Mono / 14 / tracking 0.2em - kicker
            </p>
          </div>
        </Section>

        <Section id="buttons" title="Button" note="src/components/ui/Button.jsx - warianty x rozmiary.">
          <div className="space-y-6">
            <div>
              <p className="mb-3 font-mono text-xs uppercase text-black/50">warianty (size: default)</p>
              <div className="flex flex-wrap gap-3">
                {BUTTON_VARIANTS.map((v) => (
                  <Button key={v} variant={v}>{v}</Button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 font-mono text-xs uppercase text-black/50">rozmiary (variant: accent)</p>
              <div className="flex flex-wrap items-center gap-3">
                {BUTTON_SIZES.map((s) => (
                  <Button key={s} variant="accent" size={s}>{s}</Button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 font-mono text-xs uppercase text-black/50">stany</p>
              <div className="flex flex-wrap gap-3">
                <Button variant="accent" disabled>disabled</Button>
                <Button variant="accent-outline" disabled>disabled outline</Button>
              </div>
            </div>
          </div>
        </Section>

        <Section id="forms" title="Pola formularza" note="Input i Textarea (base-ui).">
          <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
            <Input placeholder="Imię" />
            <Input type="email" placeholder="E-mail" />
            <Input placeholder="Zablokowane" disabled />
            <Input placeholder="Błąd" aria-invalid />
            <Textarea placeholder="Wiadomość" className="sm:col-span-2" rows={4} />
          </div>
        </Section>

        <Section id="prompt-generator" title="Generator promptów" note="src/components/ui/PromptGenerator.jsx - formularz i prompt na żywo, bez AI. Treści: src/data/promptGenerator.js.">
          <PromptGenerator />
        </Section>

        <Section id="brand" title="Elementy marki" note="Logo, divider, highlighter.">
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-8">
              <Logo variant="light" />
              <Logo variant="light" showWordmark={false} />
              <div className="rounded-lg bg-black p-4">
                <Logo variant="dark" />
              </div>
            </div>
            <GradientDivider />
            <p className="max-w-xl text-lg">
              Zdanie z <Highlighter isView>podkreśloną frazą</Highlighter> - highlighter
              wchodzi w akcję po wejściu w viewport.
            </p>
          </div>
        </Section>

        <Section
          id="animated-icons"
          title="AnimatedProcessIcon"
          note="src/components/ui/AnimatedProcessIcon.jsx - ikony procesów animowane framer-motion (wzór heroicons-animated). Najedź, żeby uruchomić animację."
        >
          <div className="flex flex-wrap gap-4">
            {['invoice', 'sync', 'report', 'alert'].map((name) => (
              <ShowcaseIconTile key={name} name={name} />
            ))}
          </div>
        </Section>

        <Section
          id="figury"
          title="LineFigure"
          note="src/components/ui/LineFigure.jsx - izometryczne figury z kreski z pakietu @lucasmarkes/hairline (MIT; cztery figury razem ok. 13 KB gzip, jedna ok. 9 KB, bo silnik jest wspólny). Na stronie wpinaj przez LazyLineFigure (ładuje się przy zbliżeniu do ekranu); żywy przykład: /uslugi/automatyzacja, sekcja „od czego zaczynamy”. Reagują na kursor; przełącznik tła zmienia paletę (sage z czarnym akcentem / czarna sekcja z limonkowym). Odczyt w rogu karty to podpis z pakietu, po angielsku."
        >
          <div className="mb-6 flex flex-wrap items-center gap-6 font-mono text-xs">
            <label className="flex items-center gap-3">
              <span className="uppercase tracking-wider opacity-60">intensity</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={figIntensity}
                onChange={(e) => setFigIntensity(Number(e.target.value))}
                className={`w-40 ${dark ? 'accent-lime' : 'accent-black'}`}
              />
              <span className="w-8 tabular-nums">{figIntensity.toFixed(2)}</span>
            </label>
            <Button variant="accent-outline" size="sm" className={dark ? 'text-white' : ''} onClick={() => setFigPlay((p) => !p)}>
              Autoodtwarzanie: {figPlay ? 'wł.' : 'wył.'}
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {LINE_FIGURES.map((name) => (
              <ShowcaseFigureCard
                key={name}
                name={name}
                tone={dark ? 'dark' : 'sage'}
                intensity={figIntensity}
                play={figPlay}
              />
            ))}
          </div>
        </Section>

        <Section
          id="integrations-marquee"
          title="IntegrationsMarquee"
          note="src/components/ui/IntegrationsMarquee.jsx - pas narzędzi karty toolsMarquee (usługa automatyzacja). Logo SVG self-hosted + monogramy dla narzędzi bez logo. Hover pauzuje; reduced-motion daje statyczną siatkę."
        >
          <div className="rounded-lg border border-black/10 bg-white p-6">
            <IntegrationsMarquee
              tools={getServiceById('automatyzacja')?.innerCards?.find((c) => c.type === 'toolsMarquee')?.tools ?? []}
              badge="i 200+ innych narzędzi z API lub webhookami"
            />
          </div>
        </Section>

        <Section
          id="scroll-reveal"
          title="ScrollReveal"
          note="src/components/ui/ScrollReveal.jsx - scroll-scrubbed word reveal (wzór skiper-ui #70). Słowa wyostrzają się w rytmie scrolla, frazy z highlights dostają tło lime. Opacity startuje z 0.15, nie 0 (SEO)."
        >
          <div className="max-w-2xl rounded-lg border border-black/10 bg-white p-8">
            <ScrollReveal
              text="Automatyzacja AI łączy klasyczne przepływy danych z rozumieniem treści - dzięki temu obejmuje też zadania, które dotąd wymagały człowieka."
              highlights={['rozumieniem treści']}
              className="text-xl md:text-2xl text-black leading-[1.55] tracking-tight"
            />
          </div>
        </Section>

        <Section
          id="service-article"
          title="ServiceArticle + ServiceFaq"
          note="src/components/ui/ServiceArticle.jsx i ServiceFaq.jsx - sekcja artykułowa i FAQ strony usługi (Sprint 1 SEO + redesign). Dane z services.js (seoSections/faq); pola eyebrow/reveal/icon/stats są czysto wizualne. Żywy render: /uslugi/automatyzacja."
        >
          <div className="rounded-lg border border-black/10 bg-white px-6 py-2">
            <ServiceArticle
              sections={getServiceById('automatyzacja')?.seoSections?.filter((s, i) => i < 2 || s.prices)}
              related={[
                { href: '/audyt-ai', label: 'Mikro-audyt AI (4 minuty)' },
                { href: '/kalkulator', label: 'Kalkulator strat czasowych' },
              ]}
            />
            <ServiceFaq faq={getServiceById('automatyzacja')?.faq?.slice(0, 2)} />
            <div className="h-8" />
          </div>
        </Section>

        <Section
          id="oferta-zarzad"
          title="BoardSection + PartDivider (oferta)"
          note="src/components/offer/OfferSections.jsx - Część 1 oferty dla zarządu: sceny Dziś / Z asystentem / Zysk, kroki startu z ceną, demo. Renderuje się tylko, gdy oferta ma pole `board` (wtedy zastępuje W skrócie); PDF ma ten sam układ na dwóch stronach A4. Dane przykładowe."
        >
          <div className="-mx-5 rounded-lg border border-black/10 bg-sage">
            <BoardSection board={SAMPLE_BOARD} validUntil="2026-11-30" />
            <PartDivider part={{ label: 'Część 2', title: 'Szczegóły', text: 'Dla osoby, która przygotowuje decyzję: moduły z cenami, sposób pracy, bezpieczeństwo, ceny i warunki.' }} />
            <div className="h-12" />
          </div>
        </Section>

        <Section
          id="oferta-wykres-demo"
          title="Sekcje oferty: wykres (bars), demo (embed) i diagram (figure)"
          note="src/components/offer/OfferSections.jsx - `type: 'bars'` (serie: main zieleń, compare niebieski; paleta sprawdzona walidatorem dataviz) i pole `embed` (leniwy iframe + link do nowego okna). W PDF wykres ma ten sam układ, a zamiast iframe jest `image`. Pole `figure.svg`: diagram wstawiony wprost w stronę (na telefonie przewijany w poziomie) i jako wektor w PDF. Dane przykładowe."
        >
          <div className="-mx-5 rounded-lg border border-black/10 bg-sage">
            <ExtraSections sections={SAMPLE_OFFER_SECTIONS} />
          </div>
        </Section>

        <Section
          id="szkic-jak-dziala"
          title="Szkic: Jak to działa (kroki z wizualizacją)"
          note="src/components/szkic/SzkicHowItWorks.jsx - lista 3 kroków po lewej, obraz kroku w oknie Maca po prawej. Krok przełącza się sam co 6,5 s, najechanie zatrzymuje, klik wybiera. Na telefonie kroki pod sobą. Teksty robocze (przed akceptacją audytu), obrazy to zaślepki do czasu nagrania promocyjnego."
        >
          <div className="-mx-5 rounded-lg border border-black/10 bg-sage">
            <SzkicHowItWorks />
          </div>
        </Section>

        <Section
          id="szkic-bento"
          title="Szkic: kafelki zamiast czarnej sekcji prywatności"
          note="src/components/szkic/SzkicBento.jsx - duży czarny kafelek o nagraniach na Macu, silniki transkrypcji i trzy małe kafelki. Teksty robocze (przed akceptacją audytu)."
        >
          <div className="-mx-5 rounded-lg border border-black/10 bg-sage">
            <SzkicBento />
          </div>
        </Section>

        <Section
          id="sekcje"
          title="Sekcje strony głównej"
          note="Podgląd pojedynczej sekcji przez istniejący mechanizm ?preview= w App.jsx."
        >
          <div className="flex flex-wrap gap-2">
            {SECTION_KEYS.map((key) => (
              <a
                key={key}
                href={`/?preview=${key}`}
                className="rounded-lg border border-black/20 px-3 py-1.5 font-mono text-xs hover:bg-lime"
              >
                {key}
              </a>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

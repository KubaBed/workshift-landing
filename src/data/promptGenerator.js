/**
 * Generator promptów na /prompty. Czytają go dwie warstwy:
 *   - PromptGenerator.jsx i PromptyPage.jsx (to, co widzi człowiek),
 *   - scripts/seo-routes.mjs (statyczny fallback dla crawlerów bez JS).
 * Zmiana tekstu tutaj zmienia obie naraz.
 *
 * Generator działa bez AI: składa prompt z szablonu w przeglądarce, nic nie wysyła na serwer.
 */

export const GENERATOR_HERO = {
    eyebrow: 'Bezpłatne narzędzie',
    title: 'Generator i baza promptów AI',
    lead:
        'Złóż własny prompt w generatorze albo weź gotowy z bazy: 200 polskich promptów i 12 person AI ' +
        'do ChatGPT, Claude i Gemini.',
};

export const GENERATOR_COPY = {
    heading: 'Generator promptów po polsku',
    lead:
        'Wpisz, co AI ma zrobić, a generator ułoży prompt z rolą, kontekstem i formatem odpowiedzi. ' +
        'Skopiujesz go jednym kliknięciem i wkleisz do ChatGPT, Claude albo Gemini.',
    outputLabel: 'Twój prompt',
    empty: 'Zacznij od pola „Co ma zrobić?”, a tutaj pojawi się gotowy prompt.',
    copy: 'Kopiuj prompt',
    copied: 'Skopiowano prompt',
    reset: 'Wyczyść',
    privacy: 'Prompt powstaje w Twojej przeglądarce. Nie wysyłamy go na żaden serwer.',
    libraryHeading: 'Baza promptów do skopiowania',
};

export const GENERATOR_FIELDS = {
    role: {
        label: 'Kim ma być AI? (opcjonalnie)',
        placeholder: 'np. specjalista obsługi klienta w sklepie internetowym',
        suggestions: ['specjalista HR', 'copywriter', 'analityk danych', 'handlowiec B2B', 'prawnik'],
    },
    task: {
        label: 'Co ma zrobić?',
        placeholder: 'np. napisz odpowiedź na reklamację klienta, który od dwóch tygodni czeka na zwrot pieniędzy',
    },
    context: {
        label: 'Co powinno wiedzieć? (opcjonalnie)',
        placeholder: 'np. jesteśmy sklepem internetowym z kosmetykami, klient zamówił u nas pierwszy raz',
    },
    format: {
        label: 'Jak ma wyglądać odpowiedź?',
        options: [
            { key: 'akapit', label: 'Krótki akapit', phrase: 'krótkiego akapitu' },
            { key: 'lista', label: 'Lista punktów', phrase: 'listy punktów' },
            { key: 'tabela', label: 'Tabela', phrase: 'tabeli' },
            { key: 'email', label: 'E-mail', phrase: 'gotowego e-maila' },
            { key: 'plan', label: 'Plan krok po kroku', phrase: 'planu krok po kroku' },
        ],
    },
    tone: {
        label: 'Jakim tonem ma pisać?',
        options: [
            { key: 'rzeczowy', label: 'Rzeczowy', phrase: 'rzeczowo' },
            { key: 'przyjazny', label: 'Przyjazny', phrase: 'przyjaźnie' },
            { key: 'formalny', label: 'Formalny', phrase: 'formalnie' },
        ],
    },
    ask: {
        label: 'Niech AI dopyta, jeśli czegoś mu brakuje',
    },
};

export const GENERATOR_DEFAULTS = {
    role: '',
    task: '',
    context: '',
    format: 'lista',
    tone: 'rzeczowy',
    ask: true,
};

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const withPeriod = (text) => {
    const t = text.trim();
    return /[.!?…]$/.test(t) ? t : `${t}.`;
};

/** Składa prompt z odpowiedzi w formularzu. Bez zadania zwraca pusty tekst. */
export function buildPrompt(values) {
    const task = values.task?.trim();
    if (!task) return '';

    const format = GENERATOR_FIELDS.format.options.find((o) => o.key === values.format);
    const tone = GENERATOR_FIELDS.tone.options.find((o) => o.key === values.tone);
    const lines = [];

    if (values.role?.trim()) lines.push(`Działaj jako ${values.role.trim().replace(/[.]+$/, '')}.`);
    lines.push(capitalize(withPeriod(task)));
    if (values.context?.trim()) lines.push(`Kontekst: ${withPeriod(values.context)}`);
    if (format) lines.push(`Odpowiedz w formie ${format.phrase}.`);
    if (tone) lines.push(`Pisz ${tone.phrase}, po polsku.`);
    if (values.ask) lines.push('Jeśli brakuje Ci informacji potrzebnych do dobrej odpowiedzi, najpierw zadaj mi pytania.');

    return lines.join('\n\n');
}

export const PROMPT_HOWTO = {
    heading: 'Jak napisać dobry prompt',
    lead:
        'Generator wyżej pyta o te same części, z których składa się dobry prompt. ' +
        'Każdą możesz też dopisać sam, pisząc prompt od zera.',
    steps: [
        {
            title: 'Rola',
            text:
                'Napisz, kim ma być AI, np. „Działaj jako księgowy w małym biurze rachunkowym”. ' +
                'Od roli zależy słownictwo i to, jak szczegółowo AI odpowie.',
        },
        {
            title: 'Zadanie',
            text:
                'Wydaj jedno konkretne polecenie z czasownikiem: napisz, podsumuj, porównaj, policz. ' +
                'Zamiast „pomóż z mailem” napisz, do kogo jest e-mail i w jakiej sprawie.',
        },
        {
            title: 'Kontekst',
            text:
                'Dodaj to, czego AI nie wie: kim jest odbiorca, co już się wydarzyło, jakie masz ograniczenia. ' +
                'Każda luka, którą AI musi samo wypełnić, to miejsce na zmyślenie.',
        },
        {
            title: 'Format',
            text:
                'Określ, jak ma wyglądać odpowiedź: lista, tabela, e-mail, maksymalna długość. ' +
                'Wtedy nie musisz jej przerabiać.',
        },
        {
            title: 'Pytania zwrotne',
            text:
                'Pozwól AI dopytać, zanim odpowie. Jedno zdanie „jeśli czegoś brakuje, zapytaj” ' +
                'często oszczędza kilku wiadomości z poprawkami.',
        },
    ],
};

export const GENERATOR_META = {
    title: 'Generator promptów i baza promptów po polsku | Workshift',
    description:
        'Bezpłatny generator promptów: opisz zadanie, a dostaniesz gotowy prompt do ChatGPT, Claude i Gemini. ' +
        'Do tego 200 polskich promptów i 12 person AI.',
};

/** Twarda spacja po jednoliterowych spójnikach i przyimkach (tylko tekst na stronie, nie prompt do skopiowania). */
export function orphans(text) {
    const re = /(^|[\s(„])([aiouwzAIOUWZ]) /g;
    return text.replace(re, '$1$2\u00a0').replace(re, '$1$2\u00a0');
}

/**
 * Consent management - RODO/GDPR compliant.
 *
 * Strategia: block-by-default. Skrypty analityczne (GA4 + Clarity + PostHog)
 * ładują się DOPIERO po jawnej zgodzie usera. Vercel Analytics (cookieless)
 * leci od razu - nie wymaga consent.
 *
 * Przechowywanie: localStorage z wersją (CONSENT_VERSION). Bump wersji
 * gdy zmienisz zakres cookies = wszyscy userzy znów zobaczą banner.
 *
 * Granularność: 2 kategorie poza "necessary":
 *   - analytics: GA4 + PostHog product analytics (page views, events, funnels)
 *   - marketing: Meta Pixel + Google Ads (pomiar konwersji, remarketing)
 *   - recordings: Clarity + PostHog session replay (heatmaps, nagrania)
 *
 * API:
 *   getConsent()                  → { analytics, recordings, timestamp, version } | null
 *   setConsent({ analytics, recordings })  → zapisz + załaduj/wyłącz skrypty
 *   hasConsent('analytics')       → boolean
 *   onConsentChange(handler)      → subscribe (returns unsubscribe)
 */

const STORAGE_KEY = 'workshift_consent';
// v3: dodano kategorię "marketing" (Meta Pixel). Bump wymusza re-zgodę u wszystkich
// userów - prawnie wymagane przy dodaniu nowego celu (reklama/remarketing).
// v4: w kategorii "marketing" doszedł nowy odbiorca danych (Google Ads).
export const CONSENT_VERSION = 4;

const GA4_ID = 'G-B6VJVVFPLR';
// Google Ads: identyfikator tagu (AW-...) i etykiety działań konwersji z konta
// (Cele > Konwersje > konfiguracja tagu). Pusta etykieta = zdarzenie nie jest konwersją.
const GOOGLE_ADS_ID = 'AW-18613130740';
const GOOGLE_ADS_CONVERSIONS = {
    contact_form_submit: '-Pv3CKuDh8UdEPSrt6tF', // działanie „submit_lead_form” (formularz kontaktowy)
    calendar_open: '',
    audit_complete: '',
};
// Zdarzenia przekazywane do GA4 (po zgodzie "analytics"). Kluczowe zdarzenia GA4
// można zaimportować do Google Ads jako konwersje bez dodatkowego kodu.
const GA4_EVENTS = {
    contact_form_submit: 'generate_lead',
    calendar_open: 'calendar_open',
    audit_complete: 'audit_complete',
};
const CLARITY_ID = 'wifxjjszyz';
const POSTHOG_KEY = 'phc_yhszHMhh3GTgz6bnNTdDmmMtScC4oduLw7BoasWYafKL';
const POSTHOG_HOST = 'https://eu.i.posthog.com';
// Meta Pixel ID (z Meta Events Manager). Pusty = loader no-opuje.
const META_PIXEL_ID = '1350172243839037';

// Custom event name dla cross-component communication.
const CHANGE_EVENT = 'workshift:consent-change';

export function getConsent() {
    if (typeof window === 'undefined') return null;
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        // Stale version = traktuj jak brak consent (re-prompt usera).
        if (parsed.version !== CONSENT_VERSION) return null;
        return parsed;
    } catch {
        return null;
    }
}

export function hasConsent(category) {
    const c = getConsent();
    return !!(c && c[category]);
}

export function setConsent({ analytics = false, recordings = false, marketing = false } = {}) {
    const value = {
        analytics,
        recordings,
        marketing,
        timestamp: Date.now(),
        version: CONSENT_VERSION,
    };
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
        // Private mode / quota exceeded - nadal stosuj ustawienia w session.
    }

    updateGoogleConsent({ analytics, marketing });
    if (analytics) loadGA4();
    if (recordings) loadClarity();
    // PostHog: analityka przy dowolnej zgodzie, nagrania sesji tylko przy zgodzie "recordings"
    if (analytics || recordings) loadPostHog({ recordings });
    if (marketing) loadMetaPixel();
    if (marketing) loadGoogleAds();
    // Note: nie odładowujemy skryptów po withdrawal - wymagałoby reload.
    // Banner pokazuje to userowi i sugeruje refresh.

    // Emit event dla innych komponentów (np. footer link "zmień zgodę").
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: value }));
}

export function onConsentChange(handler) {
    const wrapped = (e) => handler(e.detail);
    window.addEventListener(CHANGE_EVENT, wrapped);
    return () => window.removeEventListener(CHANGE_EVENT, wrapped);
}

/** Otwórz banner z dowolnego miejsca (np. link w stopce). */
export function openConsentBanner() {
    window.dispatchEvent(new CustomEvent('workshift:consent-open'));
}

// ─── Dynamic script loaders ────────────────────────────────────────────

function loadOnce(id, injector) {
    if (document.getElementById(id)) return;
    injector(id);
}

// Consent Mode v2. Tag Google ładujemy dopiero po zgodzie (block-by-default), a stan
// zgody przekazujemy mu wprost: "analytics" steruje analytics_storage, "marketing"
// steruje ad_storage, ad_user_data i ad_personalization. Domyślnie wszystko denied.
function ensureGtag() {
    if (typeof window.gtag === 'function') return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
    });
}

function updateGoogleConsent({ analytics = false, marketing = false } = {}) {
    ensureGtag();
    const ads = marketing ? 'granted' : 'denied';
    window.gtag('consent', 'update', {
        ad_storage: ads,
        ad_user_data: ads,
        ad_personalization: ads,
        analytics_storage: analytics ? 'granted' : 'denied',
    });
}

// Jeden skrypt gtag.js obsługuje GA4 i Google Ads; kolejne identyfikatory dochodzą przez config.
function loadGtagScript(tagId) {
    loadOnce('gtag-loader', (id) => {
        const s = document.createElement('script');
        s.id = id;
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${tagId}`;
        document.head.appendChild(s);
        window.gtag('js', new Date());
    });
}

const gtagConfigured = new Set();
function configureGtag(tagId, params) {
    if (gtagConfigured.has(tagId)) return;
    gtagConfigured.add(tagId);
    ensureGtag();
    loadGtagScript(tagId);
    // gtag pomija config, gdy trzeci argument istnieje, ale nie jest obiektem (np. undefined).
    if (params) window.gtag('config', tagId, params);
    else window.gtag('config', tagId);
}

function loadGA4() {
    configureGtag(GA4_ID, { anonymize_ip: true });
}

function loadGoogleAds() {
    if (!GOOGLE_ADS_ID) return; // brak ID → no-op (infra gotowa, czeka na konto)
    configureGtag(GOOGLE_ADS_ID);
}

/**
 * Przekaż zdarzenie do Google: GA4 przy zgodzie "analytics", konwersję Google Ads
 * przy zgodzie "marketing". Bez zgody albo bez identyfikatorów = cichy no-op.
 * Wołane z track() w analytics.js, więc nazwy to stałe EVENTS.
 */
export function trackGoogle(name) {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
    try {
        if (GA4_EVENTS[name] && hasConsent('analytics')) {
            window.gtag('event', GA4_EVENTS[name], { send_to: GA4_ID });
        }
        const label = GOOGLE_ADS_CONVERSIONS[name];
        if (GOOGLE_ADS_ID && label && hasConsent('marketing')) {
            window.gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${label}` });
        }
    } catch {
        // Ad blocker / network → nie blokuj user flow.
    }
}

function loadClarity() {
    loadOnce('clarity-loader', () => {
        // Original Clarity snippet, just dropped into body programmatically.
        (function (c, l, a, r, i, t, y) {
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
            t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
            t.id = 'clarity-loader';
            y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
        })(window, document, 'clarity', 'script', CLARITY_ID);
    });
}

function loadPostHog({ recordings = false } = {}) {
    // Już zainicjalizowany (np. zgoda rozszerzona w tej samej sesji): tylko włącz nagrania.
    if (window.posthog?.__loaded) {
        if (recordings) window.posthog.startSessionRecording();
        return;
    }
    loadOnce('posthog-loader', async (id) => {
        try {
            const { default: posthog } = await import('posthog-js');
            posthog.init(POSTHOG_KEY, {
                api_host: POSTHOG_HOST,
                persistence: 'localStorage+cookie',
                autocapture: true,
                capture_pageview: true,
                capture_pageleave: true,
                disable_session_recording: !recordings,
            });
            window.posthog = posthog;
        } catch (err) {
            // Ad blocker / network → nie blokuj user flow.
        }
    });
}

function loadMetaPixel() {
    if (!META_PIXEL_ID) return; // brak ID → no-op (infra gotowa, czeka na ID)
    loadOnce('meta-pixel-loader', () => {
        /* eslint-disable */
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0; t.id = 'meta-pixel-loader';
            t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        /* eslint-enable */
        // Wyłącz automatyczne eventy Meta (SubscribedButtonClick itp.) - wysyłamy
        // tylko własne, intencjonalne konwersje (PageView/Lead/Contact/CompleteRegistration).
        window.fbq('set', 'autoConfig', false, META_PIXEL_ID);
        window.fbq('init', META_PIXEL_ID);
        window.fbq('track', 'PageView');
    });
}

/**
 * Wyślij event do Meta Pixel. Odpala TYLKO gdy pixel jest załadowany
 * (czyli gdy user dał zgodę "marketing"). Bez zgody = cichy no-op,
 * więc można wołać bezpiecznie z dowolnego miejsca bez sprawdzania zgody.
 *
 * @param {string} event - standardowy ('Lead'|'Contact'|'CompleteRegistration') lub własny
 * @param {object} [params]
 * @param {{ custom?: boolean, eventId?: string }} [opts] - custom=true → trackCustom
 *        (event spoza standardu Meta); eventId → wspólny identyfikator z CAPI do
 *        deduplikacji (Meta liczy pixel+CAPI o tym samym eventID jako jeden event).
 */
export function trackPixel(event, params = {}, { custom = false, eventId } = {}) {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
    try {
        if (eventId) {
            window.fbq(custom ? 'trackCustom' : 'track', event, params, { eventID: eventId });
        } else {
            window.fbq(custom ? 'trackCustom' : 'track', event, params);
        }
    } catch {
        // SDK error (ad blocker / network) → nie blokuj user flow.
    }
}

/**
 * Wywołaj raz przy bootstrapie aplikacji - jeśli user już zaakceptował
 * w poprzedniej wizycie, załaduj skrypty od razu (bez wyświetlania bannera).
 */
export function bootstrapConsent() {
    const c = getConsent();
    if (!c) return;
    // Skrypty z poprzedniej zgody (PostHog to ok. 64 KB gzip) nie konkurują z pierwszym
    // malowaniem strony o łącze i procesor: startują po zdarzeniu load, w wolnej chwili.
    afterLoad(() => {
        updateGoogleConsent(c);
        if (c.analytics) loadGA4();
        if (c.recordings) loadClarity();
        if (c.analytics || c.recordings) loadPostHog({ recordings: c.recordings });
        if (c.marketing) loadMetaPixel();
        if (c.marketing) loadGoogleAds();
    });
}

function afterLoad(fn) {
    const run = () => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 1000 }) : setTimeout(fn, 0));
    if (document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });
}

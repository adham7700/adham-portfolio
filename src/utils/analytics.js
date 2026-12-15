const STORAGE_KEY = "adham_portfolio_analytics_v1";

function readStore() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch {
        // ignore storage errors
    }
    return {
        visits: 0,
        sources: {},
        events: [],
    };
}

function writeStore(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
        // ignore storage errors
    }
}

export function detectTrafficSource() {
    const params = new URLSearchParams(window.location.search);
    const utm = params.get("utm_source");
    if (utm) return utm.toLowerCase();

    const ref = (document.referrer || "").toLowerCase();
    if (ref.includes("linkedin")) return "linkedin";
    if (ref.includes("github")) return "github";
    if (ref.includes("mail.google") || ref.includes("gmail")) return "gmail";
    if (ref.includes("whatsapp")) return "whatsapp";
    if (ref.includes("google")) return "google";
    return "direct";
}

export function recordVisit() {
    const source = detectTrafficSource();
    const store = readStore();
    store.visits += 1;
    store.sources[source] = (store.sources[source] || 0) + 1;
    store.events = [
        { type: "page_view", source, time: new Date().toISOString() },
        ...store.events,
    ].slice(0, 30);
    writeStore(store);

    if (window.umami && typeof window.umami.track === "function") {
        window.umami.track("portfolio_visit", { source });
    }
    return store;
}

export function trackEvent(type, detail = "") {
    const source = detectTrafficSource();
    const store = readStore();
    store.events = [
        { type, detail, source, time: new Date().toISOString() },
        ...store.events,
    ].slice(0, 30);
    writeStore(store);

    if (window.umami && typeof window.umami.track === "function") {
        window.umami.track(type, { source, detail });
    }
}

export function getAnalyticsSnapshot() {
    return readStore();
}

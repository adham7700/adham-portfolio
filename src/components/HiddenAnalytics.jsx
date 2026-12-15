import { useEffect, useState } from "react";
import { X, Copy, Check, BarChart3 } from "lucide-react";
import {
    recordVisit,
    getAnalyticsSnapshot,
    trackEvent,
} from "../utils/analytics";

const UTM_PLATFORMS = [
    { id: "linkedin", label: "LinkedIn", query: "?utm_source=linkedin&utm_medium=profile&utm_campaign=cv" },
    { id: "github", label: "GitHub", query: "?utm_source=github&utm_medium=profile&utm_campaign=cv" },
    { id: "gmail", label: "Gmail", query: "?utm_source=gmail&utm_medium=email&utm_campaign=cv" },
    { id: "whatsapp", label: "WhatsApp", query: "?utm_source=whatsapp&utm_medium=message&utm_campaign=cv" },
];

function HiddenAnalytics() {
    const [open, setOpen] = useState(false);
    const [stats, setStats] = useState(() => getAnalyticsSnapshot());
    const [copiedId, setCopiedId] = useState(null);

    useEffect(() => {
        const updated = recordVisit();
        setStats(updated);

        const params = new URLSearchParams(window.location.search);
        if (params.get("admin") === "stats") {
            setOpen(true);
        }

        const onKeyDown = (e) => {
            if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
                e.preventDefault();
                setStats(getAnalyticsSnapshot());
                setOpen((prev) => !prev);
            }
        };

        const onGlobalClick = (e) => {
            const link = e.target.closest("a");
            if (!link) return;
            const href = link.getAttribute("href") || "";
            if (href.includes("Adham_Mohamed_CV.pdf")) trackEvent("cv_download", "PDF");
            else if (href.includes("github.com")) trackEvent("github_click", href);
            else if (href.includes("linkedin.com")) trackEvent("linkedin_click", href);
            else if (href.startsWith("mailto:")) trackEvent("email_click", href);
            else if (href.includes("vercel.app")) trackEvent("project_demo_click", href);
        };

        window.addEventListener("keydown", onKeyDown);
        document.addEventListener("click", onGlobalClick);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("click", onGlobalClick);
        };
    }, []);

    if (!open) return null;

    const origin = window.location.origin;

    const copyLink = async (id, query) => {
        try {
            await navigator.clipboard.writeText(`${origin}/${query}`);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 1800);
        } catch {
            // ignore clipboard failure
        }
    };

    return (
        <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Private Portfolio Analytics"
            onClick={() => setOpen(false)}
        >
            <div className="analytics-modal" onClick={(e) => e.stopPropagation()}>
                <div className="lightbox-header">
                    <span className="lightbox-kicker" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                        <BarChart3 size={16} />
                        ADHAM / PRIVATE ANALYTICS (Ctrl+Shift+A)
                    </span>
                    <button
                        type="button"
                        className="lightbox-close"
                        aria-label="Close analytics"
                        onClick={() => setOpen(false)}
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="analytics-body">
                    <div className="analytics-kpis">
                        <div className="analytics-kpi">
                            <span>Recorded Visits (This Browser)</span>
                            <strong>{stats.visits}</strong>
                        </div>
                        <div className="analytics-kpi">
                            <span>Tracked Sources</span>
                            <strong>{Object.keys(stats.sources).length}</strong>
                        </div>
                    </div>

                    <div className="analytics-block">
                        <h4>Traffic Sources</h4>
                        <ul className="analytics-list">
                            {Object.entries(stats.sources).map(([src, count]) => (
                                <li key={src}>
                                    <span className="tag">{src}</span>
                                    <strong>{count}</strong>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="analytics-block">
                        <h4>Copy Platform Tracking Links (UTM)</h4>
                        <div className="analytics-utm-grid">
                            {UTM_PLATFORMS.map((p) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    className="proj-win-btn"
                                    onClick={() => copyLink(p.id, p.query)}
                                >
                                    {copiedId === p.id ? <Check size={12} /> : <Copy size={12} />}
                                    <span>{copiedId === p.id ? `Copied ${p.label}` : `Copy ${p.label} Link`}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HiddenAnalytics;

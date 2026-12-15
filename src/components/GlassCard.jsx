import { useRef } from "react";

function GlassCard({
    children,
    className = "",
    accent = "green",
    enableTilt = true,
}) {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const el = cardRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);

        if (enableTilt && window.innerWidth > 1024) {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (!reduced) {
                const rx = ((y / rect.height) - 0.5) * -7;
                const ry = ((x / rect.width) - 0.5) * 7;
                el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
                el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
            }
        }
    };

    const handleMouseLeave = () => {
        const el = cardRef.current;
        if (!el) return;
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
    };

    return (
        <article
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`gh-glass-card accent-${accent} ${className}`}
        >
            <div className="gh-glass-spotlight" aria-hidden="true" />
            <div className="gh-glass-content">{children}</div>
        </article>
    );
}

export default GlassCard;

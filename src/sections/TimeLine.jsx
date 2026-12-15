import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "./Section";
import { timeline } from "../data/timeline";

gsap.registerPlugin(ScrollTrigger);

function Timeline() {
    const listRef = useRef(null);

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced || !listRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".timeline-line-fill",
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: listRef.current,
                        start: "top 75%",
                        end: "bottom 75%",
                        scrub: 0.4,
                    },
                }
            );

            gsap.utils.toArray(".timeline-entry").forEach((entry, idx) => {
                const isLeft = idx % 2 === 0;
                const dot = entry.querySelector(".timeline-dot");
                const card = entry.querySelector(".timeline-card");

                if (dot) {
                    gsap.from(dot, {
                        scale: 0,
                        opacity: 0,
                        duration: 0.4,
                        ease: "back.out(2)",
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                            trigger: entry,
                            start: "top 82%",
                            once: true,
                        },
                    });
                }

                if (card) {
                    gsap.from(card, {
                        x: window.innerWidth > 900 ? (isLeft ? -36 : 36) : 0,
                        y: window.innerWidth > 900 ? 12 : 24,
                        opacity: 0,
                        duration: 0.55,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                        scrollTrigger: {
                            trigger: entry,
                            start: "top 82%",
                            once: true,
                        },
                    });
                }
            });
        }, listRef);

        return () => ctx.revert();
    }, []);

    return (
        <Section id="timeline" title="Experience & Education">
            <div className="timeline-wrap" ref={listRef}>
                <div className="timeline-line" aria-hidden="true">
                    <div className="timeline-line-fill" />
                </div>

                <ol className="timeline-alt">
                    {timeline.map((item, idx) => (
                        <li
                            key={item.id}
                            className={`timeline-entry ${idx % 2 === 0 ? "left" : "right"}`}
                        >
                            <span className="timeline-dot" aria-hidden="true" />
                            <div className="timeline-card">
                                <div className="timeline-meta">
                                    <span className="year">{item.date}</span>
                                    <span className="timeline-type">{item.type}</span>
                                </div>
                                <h3 className="timeline-title">{item.title}</h3>
                                <p className="timeline-place">{item.place}</p>
                                {item.details && item.details.length > 0 && (
                                    <ul className="timeline-details">
                                        {item.details.map((line, i) => (
                                            <li key={i}>{line}</li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </Section>
    );
}

export default Timeline;

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Server, Layout, Database, Wrench } from "lucide-react";
import Section from "./Section";
import { skillCategories } from "../data/skills";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
    backend: Server,
    frontend: Layout,
    databases: Database,
    tools: Wrench,
};

const ASSEMBLY_VECTORS = [
    { x: -34, y: -14 },
    { x: 30, y: -18 },
    { x: -24, y: 22 },
    { x: 34, y: 16 },
    { x: 0, y: -26 },
    { x: -30, y: 8 },
    { x: 26, y: -10 },
    { x: 0, y: 24 },
];

function Skills() {
    const gridRef = useRef(null);

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced || !gridRef.current) return;

        const isMobile = window.innerWidth <= 768;
        const cardOffset = isMobile ? 28 : 60;
        const vecScale = isMobile ? 0.45 : 1;

        const ctx = gsap.context(() => {
            const sectionEl = gridRef.current.closest("section") || gridRef.current;
            const heading = sectionEl.querySelector(".section-title");
            const cards = gsap.utils.toArray(".skill-card");

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionEl,
                    start: "top 88%",
                    end: "top 18%",
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                },
            });

            if (heading) {
                tl.from(heading, {
                    x: -36,
                    opacity: 0,
                    filter: "blur(4px)",
                    duration: 0.35,
                    ease: "power2.out",
                });
            }

            cards.forEach((card, cardIdx) => {
                const fromLeft = cardIdx % 2 === 0;
                const icon = card.querySelector(".skill-icon");
                const badges = card.querySelectorAll(".skill-badge");
                const startAt = 0.12 + cardIdx * 0.12;

                tl.from(
                    card,
                    {
                        x: fromLeft ? -cardOffset : cardOffset,
                        y: 18,
                        scale: 0.95,
                        opacity: 0,
                        filter: "blur(4px)",
                        duration: 0.45,
                        ease: "power2.out",
                    },
                    startAt
                );

                if (icon) {
                    tl.from(
                        icon,
                        {
                            scale: 0.65,
                            rotate: fromLeft ? -16 : 16,
                            opacity: 0,
                            duration: 0.3,
                            ease: "power2.out",
                        },
                        startAt + 0.08
                    );
                }

                if (badges.length) {
                    tl.from(
                        badges,
                        {
                            x: (i) => ASSEMBLY_VECTORS[i % ASSEMBLY_VECTORS.length].x * vecScale,
                            y: (i) => ASSEMBLY_VECTORS[i % ASSEMBLY_VECTORS.length].y * vecScale,
                            scale: 0.84,
                            opacity: 0,
                            duration: 0.38,
                            stagger: 0.03,
                            ease: "power2.out",
                        },
                        startAt + 0.12
                    );
                }
            });
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <Section id="skills" title="Skills">
            <div className="skills-grid" ref={gridRef}>
                {skillCategories.map((group) => {
                    const Icon = iconMap[group.id] || Server;
                    return (
                        <article
                            key={group.id}
                            className={`skill-card accent-${group.accent}`}
                        >
                            <div className="skill-card-head">
                                <span className="skill-icon">
                                    <Icon size={18} />
                                </span>
                                <div>
                                    <h3>{group.title}</h3>
                                    <p className="muted">{group.subtitle}</p>
                                </div>
                            </div>

                            <ul className="skill-items">
                                {group.items.map((skill) => (
                                    <li key={skill} className="skill-badge">
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    );
                })}
            </div>
        </Section>
    );
}

export default Skills;

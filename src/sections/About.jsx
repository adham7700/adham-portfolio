import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, BookOpen, Award } from "lucide-react";
import Section from "./Section";
import { profile } from "../data/profile";

gsap.registerPlugin(ScrollTrigger);

function About() {
    const aboutRef = useRef(null);

    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced || !aboutRef.current) return;

        const isMobile = window.innerWidth <= 768;
        const offsetX = isMobile ? 28 : 64;

        const ctx = gsap.context(() => {
            const sectionEl = aboutRef.current.closest("section") || aboutRef.current;
            const heading = sectionEl.querySelector(".section-title");

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionEl,
                    start: "top 88%",
                    end: "top 24%",
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                },
            });

            if (heading) {
                tl.from(heading, {
                    x: -offsetX,
                    opacity: 0,
                    filter: "blur(5px)",
                    duration: 0.45,
                    ease: "power2.out",
                });
            }

            tl.from(
                ".about-left-item",
                {
                    x: -offsetX,
                    opacity: 0,
                    filter: "blur(4px)",
                    duration: 0.55,
                    stagger: 0.12,
                    ease: "power2.out",
                },
                heading ? 0.1 : 0
            );

            tl.from(
                ".about-right-card",
                {
                    x: offsetX,
                    opacity: 0,
                    scale: 0.95,
                    filter: "blur(5px)",
                    duration: 0.6,
                    stagger: 0.16,
                    ease: "power2.out",
                },
                0.15
            );
        }, aboutRef);

        return () => ctx.revert();
    }, []);

    return (
        <Section id="about" title="About()">
            <div className="about-grid" ref={aboutRef}>
                <div className="about-copy">
                    <p className="about-lead about-left-item">
                        I&apos;m <strong>{profile.name}</strong>, a Computer Science graduate
                        from Ain Shams University specializing in{" "}
                        <span className="green">.NET backend engineering</span> and{" "}
                        <span className="cyan">full-stack web development</span>.
                    </p>
                    <p className="muted about-left-item">
                        I focus on building secure, maintainable RESTful APIs with ASP.NET
                        Core and Node.js, optimizing SQL Server and MongoDB queries with
                        indexing, aggregation pipelines, and Redis caching, and delivering
                        responsive React interfaces end-to-end.
                    </p>
                    <p className="muted about-left-item">
                        Alongside production full-stack systems, I enjoy structured problem
                        solving (Coach Academy Level 1 &amp; 2) and applied AI research —
                        having published a real-time Arabic Sign Language Recognition paper
                        at NILES 2024.
                    </p>

                    <div className="about-cta-row about-left-item">
                        <Link to="/projects" className="btn-primary">
                            <span>Inspect Project Case Studies</span>
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                <div className="about-highlights">
                    <div className="highlight-card about-right-card">
                        <span className="highlight-icon">
                            <BookOpen size={18} />
                        </span>
                        <div>
                            <span className="highlight-kicker">PUBLISHED RESEARCH · OCT 2024</span>
                            <h3>{profile.publication.title}</h3>
                            <p className="muted">
                                {profile.publication.venue} · {profile.publication.paperId}
                            </p>
                        </div>
                    </div>

                    <div className="highlight-card about-right-card">
                        <span className="highlight-icon cyan-icon">
                            <Award size={18} />
                        </span>
                        <div>
                            <span className="highlight-kicker">ENGINEERING FOCUS</span>
                            <h3>Clean Architecture &amp; Problem Solving</h3>
                            <p className="muted">
                                Onion Architecture, JWT/OAuth2 RBAC, real-time Socket.io
                                workflows, and Coach Academy Problem Solving (Level 1 &amp; 2).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}

export default About;

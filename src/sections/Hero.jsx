import { lazy, Suspense, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { Zap, ShieldCheck, Layers, Users, Globe, Code2 } from "lucide-react";
import { projects } from "../data/projects";
import GlassCard from "../components/GlassCard";

const Laptop3D = lazy(() => import("../components/Laptop"));

const heroFeatures = [
    {
        id: "fast",
        title: "FAST & SCALABLE",
        text: "Performance-focused solutions built for any scale.",
        icon: Zap,
    },
    {
        id: "clean",
        title: "CLEAN & SECURE",
        text: "Clean code, best practices and security by design.",
        icon: ShieldCheck,
    },
    {
        id: "stack",
        title: "MODERN STACK",
        text: "Using the latest tools to build the future.",
        icon: Layers,
    },
    {
        id: "client",
        title: "CLIENT FOCUSED",
        text: "Your goals are my priority. Let's build your success.",
        icon: Users,
    },
];

function Hero() {
    const navigate = useNavigate();
    const heroRef = useRef(null);

    useEffect(() => {
        const prefersReduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReduced || !heroRef.current) return;

        const ctx = gsap.context(() => {
            gsap.from(".hero-reveal", {
                y: 20,
                opacity: 0,
                duration: 0.6,
                stagger: 0.07,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });

            gsap.from(".home-proj-card", {
                y: 24,
                opacity: 0,
                duration: 0.55,
                stagger: 0.09,
                delay: 0.18,
                ease: "power3.out",
                clearProps: "transform,opacity",
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <header id="home" className="hero-wrapper" ref={heroRef}>
            <div className="hero">
                <div className="hero-left">
                    <h1 className="hero-reveal">
                        <span className="hero-line-top">
                            I BUILD <span className="code-badge">{"</>"}</span>
                        </span>
                        <span className="gradient">DIGITAL</span>
                        <span className="hero-line-bottom">EXPERIENCES</span>
                    </h1>

                    <p className="hero-tagline hero-reveal">
                        CLEAN CODE. MODERN DESIGN.
                        <br />
                        <span className="green">REAL RESULTS.</span>
                    </p>

                    <p className="muted hero-sub hero-reveal">
                        Backend Developer — Node.js · Express · MongoDB · React. Crafting
                        fast, scalable APIs and modern web apps that drive impact.{" "}
                        <a
                            href="https://payment-order-manager-app.vercel.app/"
                            target="_blank"
                            rel="noreferrer"
                            className="green"
                            style={{ textDecoration: "underline", fontWeight: 600 }}
                        >
                            Live Demo ↗
                        </a>
                    </p>

                    {/* 4 Compact Inline Feature Highlights beneath Hero Text */}
                    <ul className="hero-features hero-reveal">
                        {heroFeatures.map((f) => {
                            const Icon = f.icon;
                            return (
                                <li key={f.id} className="hero-feature-item">
                                    <span className="hero-feature-icon">
                                        <Icon size={20} />
                                    </span>
                                    <strong>{f.title}</strong>
                                    <span>{f.text}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="hero-right">
                    <Suspense
                        fallback={
                            <div className="scene-loading">
                                <span className="tag">Initializing 3D Workspace...</span>
                            </div>
                        }
                    >
                        <Laptop3D onOpenProjects={() => navigate("/projects")} />
                    </Suspense>
                </div>
            </div>

            {/* Immediately Beneath Hero: </> PROJECTS THAT SPEAK </> + 4 Code-Editor GlassCards */}
            <section
                className="projects-speak-strip"
                aria-label="Projects Overview"
            >
                <h2 className="projects-speak-heading">
                    <span className="tag">{"</>"}</span>{" "}
                    <span className="green">PROJECTS</span> THAT SPEAK{" "}
                    <span className="tag">{"</>"}</span>
                </h2>

                <div className="projects-speak-grid">
                    {projects.slice(0, 4).map((p, idx) => (
                        <GlassCard
                            key={p.id}
                            accent={idx % 2 === 0 ? "green" : "cyan"}
                            className="home-proj-card proj-code-window"
                        >
                            <div className="proj-win-bar">
                                <div className="proj-win-left">
                                    <span className="dot red" />
                                    <span className="dot yellow" />
                                    <span className="dot green" />
                                    <h3 className="proj-win-title">{p.name}</h3>
                                </div>
                                <span className="proj-win-file">☆ {p.file}</span>
                            </div>

                            <pre className="proj-win-code">
                                <code>
                                    {p.code.map((tok, i) => (
                                        <span key={i} className={`tok-${tok.cls}`}>
                                            {tok.text}
                                        </span>
                                    ))}
                                </code>
                            </pre>

                            <div className="proj-win-footer">
                                <div className="proj-win-tags">
                                    {p.stack.slice(0, 3).map((tech) => (
                                        <span key={tech} className="proj-win-tag">
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="proj-win-actions">
                                    {p.liveUrl ? (
                                        <a
                                            href={p.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="proj-win-btn"
                                        >
                                            <Globe size={11} />
                                            <span>Live</span>
                                        </a>
                                    ) : (
                                        <Link to="/projects" className="proj-win-btn">
                                            <Globe size={11} />
                                            <span>Details</span>
                                        </Link>
                                    )}
                                    {p.githubUrl && (
                                        <a
                                            href={p.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="proj-win-btn"
                                        >
                                            <Code2 size={11} />
                                            <span>Code</span>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </section>
        </header>
    );
}

export default Hero;

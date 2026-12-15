import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, Download } from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import ProjectCard from "../components/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

function ProjectsPage() {
    const pageRef = useRef(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });

        const prefersReduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReduced || !pageRef.current) return;

        const isMobile = window.innerWidth <= 768;
        const offsetX = isMobile ? 28 : 72;

        const ctx = gsap.context(() => {
            gsap.from(".projects-page-hero", {
                y: -20,
                opacity: 0,
                filter: "blur(5px)",
                duration: 0.75,
                ease: "power3.out",
                clearProps: "transform,opacity,filter",
            });

            gsap.utils.toArray(".project-item-wrap").forEach((wrap, idx) => {
                const fromLeft = idx % 2 === 0;
                const card = wrap.querySelector(".project-showcase-card");
                const details = wrap.querySelectorAll(".project-detail-box");
                const badges = wrap.querySelectorAll(".project-tech-badge");

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: wrap,
                        start: "top 82%",
                        once: true,
                    },
                });

                if (card) {
                    tl.from(card, {
                        x: fromLeft ? -offsetX : offsetX,
                        scale: 0.96,
                        opacity: 0,
                        filter: "blur(5px)",
                        duration: 0.85,
                        ease: "power3.out",
                        clearProps: "transform,opacity,filter",
                    });
                }

                if (details.length) {
                    tl.from(
                        details,
                        {
                            y: 14,
                            opacity: 0,
                            duration: 0.5,
                            stagger: 0.08,
                            ease: "power2.out",
                            clearProps: "transform,opacity",
                        },
                        "-=0.4"
                    );
                }

                if (badges.length) {
                    tl.from(
                        badges,
                        {
                            scale: 0.9,
                            opacity: 0,
                            duration: 0.4,
                            stagger: 0.04,
                            ease: "power2.out",
                            clearProps: "transform,opacity",
                        },
                        "-=0.25"
                    );
                }
            });
        }, pageRef);

        return () => ctx.revert();
    }, []);

    return (
        <main className="projects-page" ref={pageRef}>
            <header className="projects-page-hero">
                <Link to="/" className="back-link">
                    <ArrowLeft size={15} />
                    <span>Back to Home</span>
                </Link>

                <div className="projects-page-title-row">
                    <div>
                        <span className="section-kicker">{"//"} SELECTED ENGINEERING WORK</span>
                        <h1>
                            Featured <span className="green">Projects</span>
                        </h1>
                        <p className="muted projects-page-intro">
                            Real systems I engineered across .NET backend services, full-stack
                            web applications, networking automation, and legacy Android UI innovation.
                        </p>
                    </div>

                    <a
                        href={profile.cvUrl}
                        download={profile.cvFileName}
                        className="btn-secondary"
                    >
                        <Download size={16} />
                        <span>Download CV</span>
                    </a>
                </div>
            </header>

            <div className="projects-showcase-list">
                {projects.map((project) => (
                    <div key={project.id} className="project-item-wrap">
                        <ProjectCard project={project} />
                    </div>
                ))}
            </div>
        </main>
    );
}

export default ProjectsPage;

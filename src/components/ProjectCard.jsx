import { ExternalLink, Maximize2 } from "lucide-react";
import { GithubIcon } from "./BrandIcons";

function ProjectCard({ project, onOpenImage }) {
    return (
        <article className="project-showcase-card">
            <div className="project-card-header">
                <div>
                    <span className="project-category">{project.category}</span>
                    <h3>{project.name}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                </div>

                <div className="project-card-links">
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link-btn"
                        >
                            <GithubIcon size={15} />
                            <span>GitHub</span>
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link-btn primary"
                        >
                            <ExternalLink size={15} />
                            <span>Live Demo</span>
                        </a>
                    )}
                </div>
            </div>

            {/* Exactly TWO consistent-aspect-ratio image slots */}
            <div className="project-gallery">
                {project.images.slice(0, 2).map((img, idx) => (
                    <figure key={img.src} className="project-figure">
                        <button
                            type="button"
                            className="project-img-btn"
                            onClick={() => onOpenImage(project, idx)}
                            aria-label={`Open ${project.name} — ${img.label} in full preview`}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                decoding="async"
                            />
                            <span className="project-img-badge">{img.label}</span>
                            <span className="project-img-zoom" aria-hidden="true">
                                <Maximize2 size={15} />
                                <span>Preview</span>
                            </span>
                        </button>
                        <figcaption>{img.caption}</figcaption>
                    </figure>
                ))}
            </div>

            <div className="project-details-grid">
                <div className="project-detail-box">
                    <h4>Purpose</h4>
                    <p>{project.purpose}</p>
                </div>
                <div className="project-detail-box">
                    <h4>Main Technical Challenge</h4>
                    <p>{project.challenge}</p>
                </div>
                <div className="project-detail-box">
                    <h4>My Contribution</h4>
                    <p>{project.contribution}</p>
                </div>
            </div>

            <div className="project-tech-row" aria-label="Technologies used">
                {project.stack.map((tech) => (
                    <span key={tech} className="project-tech-badge">
                        {tech}
                    </span>
                ))}
            </div>
        </article>
    );
}

export default ProjectCard;

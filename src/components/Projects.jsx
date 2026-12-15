import ProjectCard from "./ProjectCard";
import { projects } from "../data/projects";

function Projects() {
    return (
        <section id="projects" className="projects-showcase">
            <h2 className="projects-heading">
                <span className="tag">{"</>"}</span>{" "}
                <span className="green">PROJECTS</span> THAT SPEAK{" "}
                <span className="tag">{"</>"}</span>
            </h2>

            <div className="projects-grid">
                {projects.map((p) => (
                    <ProjectCard
                        key={p.id}
                        name={p.name}
                        file={p.file}
                        stack={p.stack}
                        code={p.code}
                        liveUrl={p.liveUrl}
                        codeUrl={p.codeUrl}
                    />
                ))}
            </div>
        </section>
    );
}

export default Projects;

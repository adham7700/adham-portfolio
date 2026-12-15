import { Mail, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import Section from "./Section";
import { profile } from "../data/profile";

const CURRENT_YEAR = new Date().getFullYear();

function Contact() {
    return (
        <Section id="contact" title="Contact">
            <div className="contact-panel">
                <div className="contact-copy">
                    <span className="section-kicker">{"//"} LET&apos;S WORK TOGETHER</span>
                    <h3>Open to .NET Backend &amp; Full Stack Opportunities</h3>
                    <p className="muted">
                        Whether you&apos;re hiring for a backend or full-stack role, or want
                        to discuss a software project, feel free to reach out directly.
                    </p>
                    <p className="contact-location">
                        <MapPin size={15} />
                        <span>{profile.location}</span>
                    </p>
                </div>

                <div className="contact-actions">
                    <a href={`mailto:${profile.email}`} className="contact-card">
                        <Mail size={18} />
                        <div>
                            <span className="contact-label">Email</span>
                            <strong>{profile.email}</strong>
                        </div>
                    </a>

                    <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-card"
                    >
                        <GithubIcon size={18} />
                        <div>
                            <span className="contact-label">GitHub</span>
                            <strong>github.com/adham7700</strong>
                        </div>
                    </a>

                    <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="contact-card"
                    >
                        <LinkedinIcon size={18} />
                        <div>
                            <span className="contact-label">LinkedIn</span>
                            <strong>linkedin.com/in/adham-mohamed12</strong>
                        </div>
                    </a>

                    <a
                        href={profile.cvUrl}
                        download={profile.cvFileName}
                        className="contact-card accent-card"
                    >
                        <Download size={18} />
                        <div>
                            <span className="contact-label">Resume</span>
                            <strong>Download CV (PDF)</strong>
                        </div>
                    </a>
                </div>
            </div>

            <footer className="site-footer">
                <span>© {CURRENT_YEAR} {profile.name}</span>
                <span className="muted">Backend Developer — Node.js · Express · MongoDB · React</span>
            </footer>
        </Section>
    );
}

export default Contact;

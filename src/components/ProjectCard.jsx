import { ArrowUpRight, ExternalLink, FileText, Github, ImageIcon, ShieldCheck, Activity, Network, Code2 } from "./Icons";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";

const art = [ShieldCheck, Activity, Network, Code2];

export default function ProjectCard({ project, index = 0, featured = false }) {
  const Art = art[index % art.length];
  const codeLabel = project.codeLabel || "View Code";
  const codeUrl = project.codeHref || project.href || profile.github;
  const docsUrl = project.docs || (project.href ? `${project.href}#readme` : profile.github);
  const topUrl = project.liveHref || project.href;
  return (
    <Reveal delay={index * 0.07}>
      <article className="project-card">
        <div className={project.image ? "project-art has-image" : "project-art"}>
          {!project.image && <span className="project-index">{project.number}</span>}
          {project.image ? (
            <img className="project-art-image" src={project.image} alt={project.title} />
          ) : (
            <>
              <Art size={54} strokeWidth={1.15} />
              <span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" />
              {topUrl ? <a href={topUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}><ExternalLink size={18} /></a> : <ArrowUpRight className="project-arrow" size={21} />}
            </>
          )}
        </div>
        <div className="project-content">
          {project.image ? (
            <div className="card-kicker-row">
              <span className="project-index-inline">{project.number}</span>
              <span className="card-kicker">{project.category}</span>
            </div>
          ) : (
            <span className="card-kicker">{project.category}</span>
          )}
          {featured && (
            <div className="featured-pill">Featured Project</div>
          )}
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {featured && project.details && (
            <p className="project-details-copy">{project.details}</p>
          )}
          <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="project-footer">
            <span className="project-status">{project.status}</span>
            <div className="project-actions">
              <a
                className="project-code-btn"
                href={codeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${codeLabel} for ${project.title}`}
              >
                {project.codeLabel ? <ImageIcon size={14} /> : <Github size={14} />}
                <span>{codeLabel}</span>
              </a>
              <a
                className="project-code-btn"
                href={docsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View documentation for ${project.title}`}
              >
                <FileText size={14} />
                <span>Documentation</span>
              </a>
              {project.liveHref && (
                <a
                  className="project-code-btn"
                  href={project.liveHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open live site for ${project.title}`}
                >
                  <ExternalLink size={14} />
                  <span>Live Site</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

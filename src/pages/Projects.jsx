import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ExternalLink, FileText, Github, ImageIcon } from "../components/Icons";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import { profile, projects } from "../data/portfolio";

const filters = ["All", "Cybersecurity", "SIEM", "Network Security", "Web Security"];
const matchesFilter = (p, f) => {
  if (f === "All") return true;
  if (f === "Cybersecurity") return /Cybersecurity|AI/i.test(p.category);
  if (f === "SIEM") return /SIEM/i.test(p.category);
  if (f === "Network Security") return /Network/i.test(p.category);
  return /Web Security/i.test(p.category);
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const { pathname } = useLocation();
  const scrollToContact = (e) => {
    if (pathname === "/") {
      const target = document.getElementById("contact");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };
  const visible = useMemo(() => projects.filter((p) => matchesFilter(p, filter)), [filter]);
  const counts = useMemo(
    () => Object.fromEntries(filters.map((f) => [f, projects.filter((p) => matchesFilter(p, f)).length])),
    []
  );
  return (
    <div className="container page-shell">
      <div className="projects-header">
        <PageIntro
          eyebrow="Selected work"
          title="Projects built to"
          accent="solve problems"
          description="A collection of hands-on projects and labs across security monitoring, network reconnaissance, web security and automation."
        />
        <div className="projects-controls">
          <div className="filter-row" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f}
                className={filter === f ? "filter-chip active" : "filter-chip"}
                onClick={() => setFilter(f)}
              >
                {f} <span className="filter-count">{counts[f]}</span>
              </button>
            ))}
          </div>
          <span className="projects-count">
            Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>
      <div className="project-showcase-list">
        {visible.map((p, i) => {
          const codeLabel = p.codeLabel || "View Code";
          const codeUrl = p.codeHref || p.href || profile.github;
          const docsUrl = p.docs || (p.href ? `${p.href}#readme` : profile.github);
          return (
            <Reveal key={p.number} delay={i * 0.06}>
              <article className={i % 2 === 1 ? "project-showcase-row is-reversed" : "project-showcase-row"}>
                <div className="project-showcase-media">
                  {p.image && <img src={p.image} alt={p.title} />}
                </div>
                <div className="project-showcase-body">
                  <div className="project-showcase-meta">
                    <span className="project-index-inline">{p.number}</span>
                    <span className="card-kicker">{p.category}</span>
                    <span className="project-showcase-status">{p.status}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p className="project-showcase-desc">{p.description}</p>
                  {p.details && <p className="project-showcase-details">{p.details}</p>}
                  <div className="tag-list">
                    {p.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-showcase-actions">
                    <a className="project-code-btn" href={codeUrl} target="_blank" rel="noreferrer">
                      {p.codeLabel ? <ImageIcon size={14} /> : <Github size={14} />}
                      <span>{codeLabel}</span>
                    </a>
                    <a className="project-code-btn" href={docsUrl} target="_blank" rel="noreferrer">
                      <FileText size={14} />
                      <span>Documentation</span>
                    </a>
                    {p.liveHref && (
                      <a className="project-code-btn" href={p.liveHref} target="_blank" rel="noreferrer">
                        <ExternalLink size={14} />
                        <span>Live Site</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <div className="project-note">
        <strong>Want to know more?</strong>
        <span>Ask me about the approach, tools and lessons behind any project.</span>
        <Link to="/contact" onClick={scrollToContact}>Get in touch →</Link>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowRight,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Github,
  Image as ImageIcon,
  Layers3,
  CalendarDays,
  Network,
  ScanSearch,
  Zap,
  Cloud,
  TerminalSquare,
} from "lucide-react";
import { profile, projects } from "../data/portfolio";
import { useTheme } from "../components/ThemeContext";
import "./Home.css";

const expertise = [
  { name: "Python", Icon: TerminalSquare },
  { name: "Splunk", Icon: Layers3 },
  { name: "Nmap", Icon: ScanSearch },
  { name: "Burp Suite", Icon: Zap },
  { name: "Networking", Icon: Network },
  { name: "AWS", Icon: Cloud },
];

const highlights = [
  { Icon: Layers3, value: "5+", label: "Projects" },
  { Icon: BriefcaseBusiness, value: "3", label: "Internships" },
  { Icon: CalendarDays, value: profile.graduation, label: "Graduating Batch" },
];

export default function Home() {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] || projects[0];
  const stepProject = (delta) => {
    setActiveIndex((prev) => (prev + delta + projects.length) % projects.length);
  };
  const codeLabel = activeProject.codeLabel || "View Code";
  const codeUrl = activeProject.codeHref || activeProject.href || profile.github;
  const docsUrl = activeProject.docs || (activeProject.href ? `${activeProject.href}#readme` : profile.github);
  const scrollToSection = (e, id) => {
    if (pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };
  return (
    <div className="reference-home" id="top">
      <section className="reference-hero reference-container">
        <div className="reference-hero-copy">
          <span className="reference-availability">
            <span className="availability-dot" />
            Available for Opportunities
          </span>

          <motion.h1
            className="reference-headline"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>Security-minded.</span>
            <em>Systems-focused.</em>
          </motion.h1>

          <p className="reference-summary">
            A cybersecurity enthusiast and final-year CSE student, focused on
            threat detection, network security, vulnerability assessment and
            building secure, real-world solutions.
          </p>

          <div className="reference-actions">
            <Link to="/contact" onClick={(e) => scrollToSection(e, "contact")} className="reference-button reference-button-primary reference-hire-button">
              <BriefcaseBusiness size={19} /> Hire Me <ArrowRight size={19} />
            </Link>
            <Link to="/projects" onClick={(e) => scrollToSection(e, "projects")} className="reference-button reference-button-outline">
              View Projects <ArrowRight size={19} />
            </Link>
            <a href={profile.cv} download className="reference-button reference-button-outline">
              <ArrowDownToLine size={19} /> Download CV
            </a>
          </div>
        </div>

        <div className="reference-art">
          <img
            src={theme === "dark" ? "/shield-art.webp" : "/shield-light.webp"}
            alt="Green glass cybersecurity shield with orbital rings"
            className="reference-shield-image"
          />
        </div>

        <aside className="reference-highlights" aria-label="Profile highlights">
          {highlights.map(({ Icon, value, label }) => (
            <div className="reference-highlight" key={label}>
              <Icon className="reference-highlight-icon" size={29} strokeWidth={1.9} />
              <span className="reference-highlight-divider" />
              <span className="reference-highlight-text">
                <strong>{value}</strong>
                <small>{label}</small>
              </span>
            </div>
          ))}
        </aside>
      </section>

      <section className="reference-expertise reference-container" aria-label="My expertise">
        <h2>My Expertise</h2>
        {expertise.map(({ name, Icon }) => (
          <div className="reference-expertise-item" key={name}>
            <Icon size={27} strokeWidth={2} />
            <span>{name}</span>
          </div>
        ))}
      </section>

      <section className="reference-projects reference-container">
        <div className="reference-projects-header">
          <div className="reference-project-intro">
            <span className="reference-eyebrow"><i /> Featured Work</span>
            <h2>Selected <em>Projects</em></h2>
            <p>
              Real-world projects that showcase my skills in cybersecurity,
              monitoring and automation.
            </p>
          </div>

          <div className="reference-projects-controls">
            <div className="project-scroll-group" aria-label="Switch featured project">
              <button
                type="button"
                className="project-scroll-btn"
                onClick={() => stepProject(-1)}
                aria-label="Previous project"
              >
                <ChevronLeft size={19} />
              </button>
              <span className="project-counter">
                {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="project-scroll-btn"
                onClick={() => stepProject(1)}
                aria-label="Next project"
              >
                <ChevronRight size={19} />
              </button>
            </div>
            <Link to="/projects" onClick={(e) => scrollToSection(e, "projects")} className="reference-all-projects">
              View All Projects <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="spotlight-layout">
          <div className="spotlight-stage-wrap">
            <button
              type="button"
              className="spotlight-side-btn spotlight-side-prev"
              onClick={() => stepProject(-1)}
              aria-label="Previous project"
            >
              <ChevronLeft size={20} />
            </button>
            <motion.article
              key={activeProject.number}
              className="spotlight-stage"
              initial={{ opacity: 0.4, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
            <div className="spotlight-media">
              {activeProject.image && (
                <img src={activeProject.image} alt={activeProject.title} />
              )}
            </div>

            <div className="spotlight-body">
              <div className="card-kicker-row">
                <span className="project-index-inline">{activeProject.number}</span>
                <span className="card-kicker">{activeProject.category}</span>
                <span className="spotlight-status">{activeProject.status}</span>
              </div>
              <h3>{activeProject.title}</h3>
              <p className="spotlight-summary">{activeProject.description}</p>
              {activeProject.details && (
                <p className="spotlight-details">{activeProject.details}</p>
              )}
              <div className="tag-list">
                {activeProject.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="spotlight-actions">
                <a className="project-code-btn" href={codeUrl} target="_blank" rel="noreferrer">
                  {activeProject.codeLabel ? <ImageIcon size={14} /> : <Github size={14} />}
                  <span>{codeLabel}</span>
                </a>
                <a className="project-code-btn" href={docsUrl} target="_blank" rel="noreferrer">
                  <FileText size={14} />
                  <span>Documentation</span>
                </a>
                {activeProject.liveHref && (
                  <a className="project-code-btn" href={activeProject.liveHref} target="_blank" rel="noreferrer">
                    <ExternalLink size={14} />
                    <span>Live Site</span>
                  </a>
                )}
              </div>
            </div>
            </motion.article>
            <button
              type="button"
              className="spotlight-side-btn spotlight-side-next"
              onClick={() => stepProject(1)}
              aria-label="Next project"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="spotlight-rail" role="tablist" aria-label="Select a project">
            {projects.map((project, index) => (
              <button
                key={project.number}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className={index === activeIndex ? "spotlight-tab active" : "spotlight-tab"}
                onClick={() => setActiveIndex(index)}
              >
                <div className="spotlight-tab-thumb">
                  {project.image && <img src={project.image} alt="" />}
                </div>
                <div className="spotlight-tab-copy">
                  <small>{project.number} · {project.category.split("·")[0].trim()}</small>
                  <strong>{project.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

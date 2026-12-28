import { ArrowDownToLine, ArrowRight, CalendarDays, Eye, Linkedin } from "../components/Icons";
import { Link, useLocation } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import { experiences, profile } from "../data/portfolio";

export default function Experience() {
  const { pathname } = useLocation();
  const scrollToProjects = (e) => {
    if (pathname === "/") {
      const target = document.getElementById("projects");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="container page-shell">
      <PageIntro
        eyebrow="Experience"
        title="My professional"
        accent="journey"
        description="A timeline of practical experience, virtual programmes and hands-on learning in cybersecurity."
      />
      <div className="experience-layout">
        <div className="timeline experience-timeline">
          {experiences.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="timeline-row">
                <div className="timeline-date-pill">
                  <CalendarDays size={14} />
                  <span>{item.period}</span>
                </div>
                <div className="timeline-node" aria-hidden="true" />
                <article className="experience-card">
                  <div className="experience-top">
                    <div>
                      <h2>{item.title}</h2>
                      <h3>{item.organization}</h3>
                    </div>
                    <span className="experience-kind">{item.kind}</span>
                  </div>
                  <ul>
                    {item.description.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <div className="tag-list">
                    {item.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  {(item.certificate || item.offerLetter || item.linkedin !== "") && (
                    <div className="experience-actions">
                      {item.offerLetter && (
                        <a
                          className="cert-btn"
                          href={item.offerLetter}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Show offer letter for ${item.title}`}
                        >
                          <Eye size={13} />
                          <span>Show Offer Letter</span>
                        </a>
                      )}
                      {item.certificate && (
                        <>
                          <a
                            className="cert-btn"
                            href={item.certificate}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Show certificate for ${item.title}`}
                          >
                            <Eye size={13} />
                            <span>Show Certificate</span>
                          </a>
                          <a
                            className="cert-btn"
                            href={item.certificate}
                            download
                            aria-label={`Download certificate for ${item.title}`}
                          >
                            <ArrowDownToLine size={13} />
                            <span>Download Certificate</span>
                          </a>
                        </>
                      )}
                      {item.linkedin !== "" && (
                        <a
                          className="cert-btn"
                          href={item.linkedin || profile.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`LinkedIn for ${item.title}`}
                        >
                          <Linkedin size={13} />
                          <span>LinkedIn</span>
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </div>
            </Reveal>
          ))}
        </div>

        <aside className="journey-aside">
          <span className="eyebrow"><i /> My approach</span>
          <h2>Learn → Build → <em>Secure</em></h2>
          <p>
            I value practical learning, careful testing and clear communication. Each project is an opportunity to strengthen my technical foundation.
          </p>
          <div className="approach-list">
            {[
              "Stay curious and keep learning",
              "Test carefully and document findings",
              "Think about impact and remediation",
              "Build repeatable, practical solutions",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Link className="button button-primary" to="/projects" onClick={scrollToProjects}>
            Explore my projects <ArrowRight size={17} />
          </Link>
        </aside>
      </div>
    </div>
  );
}

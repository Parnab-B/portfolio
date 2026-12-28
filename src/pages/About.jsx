import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  ExternalLink,
  Linkedin,
  ShieldCheck,
  Network,
  ScanSearch,
  Code2,
  GraduationCap,
  CalendarDays,
  Layers3,
} from "../components/Icons";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import { profile, skills, education, certifications, momentAlbums, tryhackmeBadges } from "../data/portfolio";

const focus = [
  { icon: ShieldCheck, title: "Threat Detection" },
  { icon: Network, title: "Network Security" },
  { icon: Layers3, title: "Penetration Testing" },
  { icon: Code2, title: "Security Automation" },
];

const glance = [
  { icon: GraduationCap, title: "B.Tech (CSE)", subtitle: profile.university },
  { icon: CalendarDays, title: "Graduating Batch", subtitle: profile.graduation },
];

const approach = [
  "Learn → Build → Secure",
  "Hands-on, practical and tool-focused",
  "Solve real security problems",
  "Continuously upskill and adapt",
];

function MomentAlbumCard({ album }) {
  const [active, setActive] = useState(0);
  const total = album.photos.length;
  const step = (delta) => setActive((prev) => (prev + delta + total) % total);

  return (
    <article className="moment-card-album">
      <div className="moment-stage">
        <div
          className="moment-track"
          style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
        >
          {album.photos.map((photo) => (
            <figure className="moment-slide" key={photo.title}>
              <img src={photo.image} alt={photo.title} loading="lazy" />
            </figure>
          ))}
        </div>

        <button
          type="button"
          className="moment-side-btn moment-side-prev"
          onClick={() => step(-1)}
          aria-label={`Previous photo in ${album.title}`}
        >
          <ChevronLeft size={17} />
        </button>
        <button
          type="button"
          className="moment-side-btn moment-side-next"
          onClick={() => step(1)}
          aria-label={`Next photo in ${album.title}`}
        >
          <ChevronRight size={17} />
        </button>

        <span className="moment-counter">
          {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>

        <div className="moment-dots" role="tablist" aria-label={`Photos in ${album.title}`}>
          {album.photos.map((photo, idx) => (
            <button
              key={photo.title}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Show photo ${idx + 1}`}
              className={idx === active ? "moment-dot active" : "moment-dot"}
              onClick={() => setActive(idx)}
            />
          ))}
        </div>
      </div>

      <div className="moment-card-body">
        <div className="moment-card-meta">
          <span className="moment-folder-badge">Album · {total} Photos</span>
          {album.linkedin && (
            <a
              className="cert-btn"
              href={album.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`View LinkedIn post for ${album.title}`}
            >
              <Linkedin size={13} />
              <span>LinkedIn Post</span>
            </a>
          )}
        </div>
        <h3>{album.title}</h3>
        <p>{album.location}</p>
      </div>
    </article>
  );
}

export default function About() {
  const { pathname } = useLocation();
  const [hasPhoto, setHasPhoto] = useState(true);

  const scrollToContact = (e) => {
    if (pathname === "/") {
      const target = document.getElementById("contact");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="container page-shell">
      <div className="about-hero">
        <div className="about-hero-copy">
          <PageIntro
            eyebrow="About me"
            title="Get to know"
            accent="me better"
          />
          <div className="about-copy">
            <p>
              I’m {profile.name}, a cybersecurity enthusiast and final-year CSE student, passionate about building secure systems, detecting threats, and solving real-world security challenges.
            </p>
            <div className="inline-actions">
              <a className="button button-primary" href={profile.cv} download>
                <ArrowDownToLine size={17} /> Download CV
              </a>
              <Link className="button button-outline" to="/contact" onClick={scrollToContact}>
                Let’s Connect <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        <Reveal>
          <div className="profile-art profile-blob">
            {hasPhoto ? (
              <img
                src="/my_image.png"
                alt={profile.name}
                className="profile-photo"
                onError={() => setHasPhoto(false)}
              />
            ) : (
              <>
                <div className="profile-monogram">PB</div>
                <span className="profile-caption">Security-minded by practice</span>
              </>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="glance-card" aria-label="At a glance">
            <h2>At a Glance</h2>
            <div className="glance-list">
              {glance.map(({ icon: Icon, title, subtitle }) => (
                <div className="glance-item" key={title}>
                  <span className="glance-icon"><Icon size={20} /></span>
                  <div>
                    <strong>{title}</strong>
                    <small>{subtitle}</small>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </Reveal>
      </div>

      <section className="section about-focus-approach">
        <div>
          <h2 className="about-subhead">
            <ScanSearch size={22} />
            <span>My Focus Areas</span>
          </h2>
          <div className="focus-grid">
            {focus.map(({ icon: Icon, title }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <article className="focus-card">
                  <Icon size={26} />
                  <h3>{title}</h3>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <aside className="approach-card">
          <h2 className="about-subhead">
            <Layers3 size={22} />
            <span>My Approach</span>
          </h2>
          <div className="approach-list approach-badges">
            {approach.map((item) => (
              <span key={item}>
                <i className="approach-check" aria-hidden="true"><Check size={12} strokeWidth={3} /></i>
                {item}
              </span>
            ))}
          </div>
        </aside>
      </section>

      <section className="section two-column-section">
        <div>
          <span className="eyebrow"><i /> Technical toolkit</span>
          <h2>Skills I’m <em>building on</em></h2>
          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skill-group" key={group.group}>
                <h3>{group.group}</h3>
                <div className="tag-list">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <span className="eyebrow"><i /> Education</span>
          <h2>Academic <em>journey</em></h2>
          <div className="timeline simple-timeline">
            {education.map((item) => (
              <article className="timeline-card" key={item.qualification}>
                <span className="timeline-period">{item.period}</span>
                <h3>{item.qualification}</h3>
                <p>{item.institute}</p>
                {item.result && <strong>{item.result}</strong>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cert-section">
        <span className="eyebrow"><i /> Learning & development</span>
        <h2>Certifications & <em>training</em></h2>
        <div className="cert-grid">
          {certifications.map((c) => (
            <article className="cert-item" key={c.title}>
              <div className="cert-info">
                <Check size={18} />
                <div>
                  <strong>{c.title}</strong>
                  <small>{c.issuer}</small>
                </div>
              </div>
              <div className="cert-actions">
                <a className="cert-btn" href={c.file} target="_blank" rel="noreferrer" aria-label={`Show ${c.title}`}>
                  <Eye size={13} />
                  <span>Show</span>
                </a>
                <a className="cert-btn" href={c.file} download aria-label={`Download ${c.title}`}>
                  <ArrowDownToLine size={13} />
                  <span>Download</span>
                </a>
                {c.linkedin && (
                  <a className="cert-btn" href={c.linkedin} target="_blank" rel="noreferrer" aria-label={`LinkedIn for ${c.title}`}>
                    <Linkedin size={13} />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section moments-section">
        <span className="eyebrow"><i /> Memories</span>
        <h2>Some memorable <em>moments</em></h2>
        <div className="moment-albums-list">
          {momentAlbums.map((album, i) => (
            <Reveal key={album.title} delay={i * 0.06}>
              <MomentAlbumCard album={album} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section thm-section">
        <span className="eyebrow"><i /> TryHackMe</span>
        <h2>TryHackMe <em>badges</em></h2>
        <div className="thm-grid">
          {tryhackmeBadges.map((badge, i) => (
            <Reveal key={badge.href} delay={i * 0.04}>
              <a className="thm-card" href={badge.href} target="_blank" rel="noreferrer">
                <span className="thm-index">{String(i + 1).padStart(2, "0")}</span>
                <div className="thm-copy">
                  <small>{badge.platform}</small>
                  <strong>{badge.title}</strong>
                </div>
                <span className="thm-link-icon"><ExternalLink size={15} /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

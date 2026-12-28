import { useState } from "react";
import { Github, Linkedin, Mail, Phone, ArrowRight, Send, ExternalLink, Check } from "../components/Icons";
import { profile } from "../data/portfolio";

const topics = ["SOC / Security Role", "Project Collaboration", "Vulnerability Assessment", "General Inquiry"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: form.subject || `Portfolio enquiry from ${form.name}`,
          message: form.message,
          _template: "table",
        }),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="container page-shell contact-shell">
      <div className="contact-layout">
        <div className="contact-panel">
          <span className="eyebrow"><i /> Contact</span>
          <h1 className="contact-heading">
            Let’s work <em>together</em>
          </h1>
          <p className="contact-lead">
            Have an opportunity, a project idea or a cybersecurity conversation in mind? I’d be glad to hear from you.
          </p>

          <div className="contact-availability-card">
            <span className="availability"><i /> {profile.availability}</span>
            <p>Open to SOC Analyst, Security Analyst, and penetration testing opportunities.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <a className="contact-card-main" href={`mailto:${profile.email}`}>
                <span><Mail size={18} /></span>
                <div>
                  <small>Email</small>
                  <strong>{profile.email}</strong>
                </div>
              </a>
              <button type="button" className="contact-copy-btn" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check size={14} /> : "Copy"}
              </button>
            </div>

            <a className="contact-card contact-card-link" href={`tel:${profile.phone}`}>
              <span><Phone size={18} /></span>
              <div>
                <small>Phone</small>
                <strong>{profile.phone}</strong>
              </div>
              <ExternalLink size={15} />
            </a>

            <a className="contact-card contact-card-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span><Linkedin size={18} /></span>
              <div>
                <small>LinkedIn</small>
                <strong>bhattacharyaparnab</strong>
              </div>
              <ExternalLink size={15} />
            </a>

            <a className="contact-card contact-card-link" href={profile.github} target="_blank" rel="noreferrer">
              <span><Github size={18} /></span>
              <div>
                <small>GitHub</small>
                <strong>Parnab-B</strong>
              </div>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <div className="contact-form-head">
            <h2><Send size={19} /> Send a message</h2>
            <span className="contact-form-badge">Quick reply</span>
          </div>

          <div className="contact-topics" role="group" aria-label="Quick subject topics">
            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                className={form.subject === topic ? "topic-chip active" : "topic-chip"}
                onClick={() => setForm({ ...form, subject: topic })}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="form-row">
            <label>
              Your name *
              <input name="name" value={form.name} onChange={update} required placeholder="Your name" />
            </label>
            <label>
              Your email *
              <input name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com" />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" />
          </label>
          <label>
            Message *
            <textarea name="message" value={form.message} onChange={update} required rows="4" placeholder="Write your message here..." />
          </label>
          <button className="button button-primary submit-button" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send message"} <ArrowRight size={18} />
          </button>
          {status === "sent" && (
            <p className="form-feedback is-success">
              Message sent successfully! Thank you for reaching out.
            </p>
          )}
          {status === "error" && (
            <p className="form-feedback is-error">
              Could not send right now. Please email directly at{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
          <p className="form-hint">Messages are delivered directly to {profile.name}.</p>
        </form>
      </div>
    </div>
  );
}

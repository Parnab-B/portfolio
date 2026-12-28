import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Phone, ArrowRight, Send, ExternalLink, Check } from "../components/Icons";
import { profile } from "../data/portfolio";

const topics = ["SOC / Security Role", "Project Collaboration", "Vulnerability Assessment", "General Inquiry"];

const EMAIL_REGEX = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

function isValidEmail(value) {
  const trimmed = value.trim();
  if (!EMAIL_REGEX.test(trimmed)) return false;
  const [local, domain] = trimmed.split("@");
  if (!local || !domain || local.includes("..") || domain.includes("..")) return false;
  const tld = domain.split(".").pop() || "";
  return tld.length >= 2 && !/^\d+$/.test(tld);
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (status !== "sent") return;
    const timer = setTimeout(() => setStatus("idle"), 6000);
    return () => clearTimeout(timer);
  }, [status]);

  const update = (e) => {
    const { name, value } = e.target;
    if (status !== "idle") {
      setStatus("idle");
      setErrorMsg("");
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateEmailOnBlur = () => {
    if (form.email.trim() && !isValidEmail(form.email)) {
      setErrors((prev) => ({ ...prev, email: "Enter a valid email" }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name";
    if (!isValidEmail(form.email)) nextErrors.email = "Enter a valid email";
    if (!form.message.trim()) nextErrors.message = "Please enter a message";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const selectTopic = (topic) => {
    if (status !== "idle") {
      setStatus("idle");
      setErrorMsg("");
    }
    setForm((prev) => ({ ...prev, subject: topic }));
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const openMailClient = () => {
    const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!validateForm()) return;

    setStatus("sending");
    setErrorMsg("");

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 18000);
    const subjectLine = form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`;

    try {
      const useWeb3Forms = Boolean(profile.web3formsKey);
      const endpoint = useWeb3Forms
        ? "https://api.web3forms.com/submit"
        : `https://formsubmit.co/ajax/${profile.formsubmitId || profile.email}`;

      const payload = useWeb3Forms
        ? {
            access_key: profile.web3formsKey,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: subjectLine,
            message: form.message.trim(),
          }
        : {
            name: form.name.trim(),
            email: form.email.trim(),
            _replyto: form.email.trim(),
            _subject: subjectLine,
            message: form.message.trim(),
            _captcha: "false",
            _template: "table",
          };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));
      const ok = res.ok && data.success !== false && data.success !== "false";
      if (!ok) {
        throw new Error(data.message || "Delivery service rejected the request.");
      }

      setStatus("sent");
      setErrors({});
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      if (err.name === "AbortError") {
        setErrorMsg("The mail relay took too long to respond.");
      } else {
        setErrorMsg(err.message || "Could not send right now.");
      }
    } finally {
      clearTimeout(timeoutId);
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

        <form className="contact-form" onSubmit={submit} noValidate>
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
                onClick={() => selectTopic(topic)}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="form-row">
            <label>
              Your name *
              <input
                name="name"
                value={form.name}
                onChange={update}
                className={errors.name ? "input-invalid" : ""}
                aria-invalid={Boolean(errors.name)}
                placeholder="Your name"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </label>
            <label>
              Your email *
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                onBlur={validateEmailOnBlur}
                className={errors.email ? "input-invalid" : ""}
                aria-invalid={Boolean(errors.email)}
                placeholder="you@example.com"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>
          </div>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" />
          </label>
          <label>
            Message *
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              rows="4"
              className={errors.message ? "input-invalid" : ""}
              aria-invalid={Boolean(errors.message)}
              placeholder="Write your message here..."
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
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
            <div className="form-feedback is-error">
              <span>{errorMsg}</span>{" "}
              <button type="button" className="feedback-fallback-btn" onClick={openMailClient}>
                Send via Email App →
              </button>
            </div>
          )}
          <p className="form-hint">Messages are delivered directly to {profile.name}.</p>
        </form>
      </div>
    </div>
  );
}

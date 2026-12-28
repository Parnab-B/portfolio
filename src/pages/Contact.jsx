
import { useEffect, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  Send,
  ExternalLink,
  Check,
} from "../components/Icons";
import { profile } from "../data/portfolio";

// Web3Forms configuration
const WEB3FORMS_ACCESS_KEY =
  "1e7602a5-fcf2-49c7-a0f0-a17ecc1cf874";

const WEB3FORMS_URL =
  "https://api.web3forms.com/submit";

const CONTACT_EMAIL = "parnabb750@gmail.com";

const topics = [
  "SOC / Security Role",
  "Project Collaboration",
  "Vulnerability Assessment",
  "General Inquiry",
];

const EMAIL_REGEX =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

function isValidEmailSyntax(value) {
  const email = value.trim().toLowerCase();

  if (!EMAIL_REGEX.test(email)) return false;

  const [local, domain] = email.split("@");

  if (
    !local ||
    !domain ||
    local.includes("..") ||
    domain.includes("..")
  ) {
    return false;
  }

  return true;
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (status !== "sent") return;

    const timer = setTimeout(() => {
      setStatus("idle");
    }, 6000);

    return () => clearTimeout(timer);
  }, [status]);

  const update = (e) => {
    const { name, value } = e.target;

    if (status !== "idle") {
      setStatus("idle");
      setErrorMsg("");
    }

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateEmailOnBlur = () => {
    const email = form.email.trim();

    if (!email) return;

    setErrors((prev) => ({
      ...prev,
      email: isValidEmailSyntax(email)
        ? ""
        : "Please enter a valid email address.",
    }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!isValidEmailSyntax(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please enter your query.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const selectTopic = (topic) => {
    setForm((prev) => ({
      ...prev,
      subject: topic,
    }));

    setStatus("idle");
    setErrorMsg("");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);

      setTimeout(() => setCopied(false), 1800);
    } catch {
      setErrorMsg("Unable to copy email address.");
    }
  };

  const openMailClient = () => {
    const subject = encodeURIComponent(
      form.subject || `Portfolio enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const submit = async (e) => {
    e.preventDefault();

    if (status === "sending") return;

    setErrorMsg("");

    if (!validateForm()) return;

    setStatus("sending");

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 15000);

    const subjectLine =
      form.subject.trim() ||
      `Portfolio enquiry from ${form.name.trim()}`;

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,

          name: form.name.trim(),
          email: form.email.trim(),

          subject: subjectLine,

          message: form.message.trim(),

          from_name: "Parnab Bhattacharya Portfolio",

          replyto: form.email.trim(),

          // Honeypot field for basic spam protection
          botcheck: "",
        }),

        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok || data.success !== true) {
        throw new Error(
          data.message || "Unable to send your query. Please try again."
        );
      }

      // Success
      setStatus("sent");
      setErrors({});

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (err) {
      setStatus("error");

      if (err.name === "AbortError") {
        setErrorMsg(
          "Request timed out. Please try again or use the email option below."
        );
      } else {
        setErrorMsg(
          err.message ||
          "Something went wrong. Please try again."
        );
      }

    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <div className="container page-shell contact-shell">
      <div className="contact-layout">

        {/* Contact information */}

        <div className="contact-panel">

          <span className="eyebrow">
            <i /> Contact
          </span>

          <h1 className="contact-heading">
            Let’s work <em>together</em>
          </h1>

          <p className="contact-lead">
            Have an opportunity, a project idea or a cybersecurity
            conversation in mind? I’d be glad to hear from you.
          </p>

          <div className="contact-availability-card">

            <span className="availability">
              <i /> {profile.availability}
            </span>

            <p>
              Open to SOC Analyst, Security Analyst, and penetration
              testing opportunities.
            </p>

          </div>

          <div className="contact-grid">

            {/* Email */}

            <div className="contact-card">

              <a
                className="contact-card-main"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                <span>
                  <Mail size={18} />
                </span>

                <div>
                  <small>Email</small>
                  <strong>{CONTACT_EMAIL}</strong>
                </div>
              </a>

              <button
                type="button"
                className="contact-copy-btn"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : "Copy"}
              </button>

            </div>

            {/* Phone */}

            <a
              className="contact-card contact-card-link"
              href={`tel:${profile.phone}`}
            >
              <span>
                <Phone size={18} />
              </span>

              <div>
                <small>Phone</small>
                <strong>{profile.phone}</strong>
              </div>

              <ExternalLink size={15} />
            </a>

            {/* LinkedIn */}

            <a
              className="contact-card contact-card-link"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <Linkedin size={18} />
              </span>

              <div>
                <small>LinkedIn</small>
                <strong>bhattacharyaparnab</strong>
              </div>

              <ExternalLink size={15} />
            </a>

            {/* GitHub */}

            <a
              className="contact-card contact-card-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <Github size={18} />
              </span>

              <div>
                <small>GitHub</small>
                <strong>Parnab-B</strong>
              </div>

              <ExternalLink size={15} />
            </a>

          </div>
        </div>

        {/* Public query form */}

        <form
          className="contact-form"
          onSubmit={submit}
          noValidate
        >

          <div className="contact-form-head">

            <h2>
              <Send size={19} /> Send a message
            </h2>

            <span className="contact-form-badge">
              Quick reply
            </span>

          </div>

          {/* Query topics */}

          <div
            className="contact-topics"
            role="group"
            aria-label="Query topics"
          >

            {topics.map((topic) => (
              <button
                key={topic}
                type="button"
                className={
                  form.subject === topic
                    ? "topic-chip active"
                    : "topic-chip"
                }
                onClick={() => selectTopic(topic)}
              >
                {topic}
              </button>
            ))}

          </div>

          {/* Name and email */}

          <div className="form-row">

            <label>
              Your name *

              <input
                name="name"
                value={form.name}
                onChange={update}
                className={
                  errors.name ? "input-invalid" : ""
                }
                aria-invalid={Boolean(errors.name)}
                placeholder="Your name"
                autoComplete="name"
                required
              />

              {errors.name && (
                <span className="field-error">
                  {errors.name}
                </span>
              )}

            </label>

            <label>
              Your email *

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                onBlur={validateEmailOnBlur}
                className={
                  errors.email ? "input-invalid" : ""
                }
                aria-invalid={Boolean(errors.email)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />

              {errors.email && (
                <span className="field-error">
                  {errors.email}
                </span>
              )}

            </label>

          </div>

          {/* Subject */}

          <label>
            Subject

            <input
              name="subject"
              value={form.subject}
              onChange={update}
              placeholder="What would you like to discuss?"
            />

          </label>

          {/* Query message */}

          <label>
            Message *

            <textarea
              name="message"
              value={form.message}
              onChange={update}
              rows="4"
              className={
                errors.message ? "input-invalid" : ""
              }
              aria-invalid={Boolean(errors.message)}
              placeholder="Write your question or query here..."
              required
            />

            {errors.message && (
              <span className="field-error">
                {errors.message}
              </span>
            )}

          </label>

          {/* Submit button */}

          <button
            className="button button-primary submit-button"
            type="submit"
            disabled={status === "sending"}
          >

            {status === "sending"
              ? "Sending..."
              : "Send message"}

            <ArrowRight size={18} />

          </button>

          {/* Success notification */}

          {status === "sent" && (
            <p className="form-feedback is-success">
              <Check size={16} />
              Your query has been submitted successfully!
              Thank you for reaching out.
            </p>
          )}

          {/* Error notification */}

          {status === "error" && (
            <div className="form-feedback is-error">

              <span>{errorMsg}</span>{" "}

              <button
                type="button"
                className="feedback-fallback-btn"
                onClick={openMailClient}
              >
                Send via Email App →
              </button>

            </div>
          )}

          <p className="form-hint">
            Messages are delivered directly to Parnab Bhattacharya.
          </p>

        </form>

      </div>
    </div>
  );
}

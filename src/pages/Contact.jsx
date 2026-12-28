// import { useEffect, useState } from "react";
// import { Github, Linkedin, Mail, Phone, ArrowRight, Send, ExternalLink, Check } from "../components/Icons";
// import { profile } from "../data/portfolio";

// const topics = ["SOC / Security Role", "Project Collaboration", "Vulnerability Assessment", "General Inquiry"];

// const EMAIL_REGEX = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
// const TYPO_DOMAINS = new Set([
//   "gamil.com", "gmial.com", "gmal.com", "gmaill.com", "gnail.com", "gmail.co", "gmail.con", "gmail.cm", "gmail.om",
//   "yaho.com", "yahooo.com", "yhoo.com", "yahoo.con",
//   "hotmal.com", "hotnail.com", "hotmai.com", "hotmail.con",
//   "outlok.com", "outloo.com", "outlook.con",
// ]);
// const BLOCKED_DOMAINS = new Set([
//   "example.com", "example.org", "example.net", "test.com", "fake.com", "invalid.com",
//   "mailinator.com", "tempmail.com", "10minutemail.com", "guerrillamail.com", "yopmail.com",
// ]);

// function isValidEmailSyntax(value) {
//   const trimmed = value.trim().toLowerCase();
//   if (!EMAIL_REGEX.test(trimmed)) return false;
//   const [local, domain] = trimmed.split("@");
//   if (!local || !domain || local.includes("..") || domain.includes("..")) return false;
//   if (TYPO_DOMAINS.has(domain) || BLOCKED_DOMAINS.has(domain)) return false;
//   const tld = domain.split(".").pop() || "";
//   return tld.length >= 2 && !/^\d+$/.test(tld);
// }

// async function hasValidMailServer(email) {
//   const domain = email.trim().toLowerCase().split("@")[1];
//   if (!domain) return false;
//   const controller = new AbortController();
//   const timer = setTimeout(() => controller.abort(), 2500);
//   try {
//     const res = await fetch(
//       `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`,
//       { headers: { Accept: "application/dns-json" }, signal: controller.signal }
//     );
//     if (!res.ok) return true;
//     const data = await res.json();
//     if (data.Status === 3) return false; // NXDOMAIN — domain does not exist
//     if (data.Status === 0) {
//       return Array.isArray(data.Answer) && data.Answer.some((rec) => rec.type === 15);
//     }
//     return true;
//   } catch {
//     return true; // Do not block if DNS lookup itself is unreachable/offline
//   } finally {
//     clearTimeout(timer);
//   }
// }

// export default function Contact() {
//   const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
//   const [errors, setErrors] = useState({});
//   const [copied, setCopied] = useState(false);
//   const [status, setStatus] = useState("idle"); // idle | sending | sent | error
//   const [errorMsg, setErrorMsg] = useState("");

//   useEffect(() => {
//     if (status !== "sent") return;
//     const timer = setTimeout(() => setStatus("idle"), 6000);
//     return () => clearTimeout(timer);
//   }, [status]);

//   const update = (e) => {
//     const { name, value } = e.target;
//     if (status !== "idle") {
//       setStatus("idle");
//       setErrorMsg("");
//     }
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: "" }));
//     }
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const validateEmailOnBlur = async () => {
//     const email = form.email.trim();
//     if (!email) return;
//     if (!isValidEmailSyntax(email)) {
//       setErrors((prev) => ({ ...prev, email: "Invalid email" }));
//       return;
//     }
//     const mxOk = await hasValidMailServer(email);
//     if (!mxOk) {
//       setErrors((prev) => ({ ...prev, email: "Invalid email" }));
//     }
//   };

//   const validateForm = async () => {
//     const nextErrors = {};
//     if (!form.name.trim()) nextErrors.name = "Please enter your name";
//     const email = form.email.trim();
//     if (!isValidEmailSyntax(email)) {
//       nextErrors.email = "Invalid email";
//     } else if (!(await hasValidMailServer(email))) {
//       nextErrors.email = "Invalid email";
//     }
//     if (!form.message.trim()) nextErrors.message = "Please enter a message";
//     setErrors(nextErrors);
//     return Object.keys(nextErrors).length === 0;
//   };

//   const selectTopic = (topic) => {
//     if (status !== "idle") {
//       setStatus("idle");
//       setErrorMsg("");
//     }
//     setForm((prev) => ({ ...prev, subject: topic }));
//   };

//   const copyEmail = () => {
//     navigator.clipboard?.writeText(profile.email);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1800);
//   };

//   const openMailClient = () => {
//     const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`);
//     const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
//     window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
//   };

//   const submit = async (e) => {
//     e.preventDefault();
//     if (status === "sending") return;
//     setErrorMsg("");
//     setStatus("sending");

//     const isValid = await validateForm();
//     if (!isValid) {
//       setStatus("idle");
//       return;
//     }

//     const controller = new AbortController();
//     const timeoutId = setTimeout(() => controller.abort(), 25000);
//     const subjectLine = form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`;

//     try {
//       const useWeb3Forms = Boolean(profile.web3formsKey);
//       let res;

//       if (useWeb3Forms) {
//         res = await fetch("https://api.web3forms.com/submit", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Accept: "application/json",
//           },
//           body: JSON.stringify({
//             access_key: profile.web3formsKey,
//             name: form.name.trim(),
//             email: form.email.trim(),
//             subject: subjectLine,
//             message: form.message.trim(),
//           }),
//           signal: controller.signal,
//         });
//       } else {
//         const body = new FormData();
//         body.append("name", form.name.trim());
//         body.append("email", form.email.trim());
//         body.append("_replyto", form.email.trim());
//         body.append("_subject", subjectLine);
//         body.append("message", form.message.trim());
//         body.append("_captcha", "false");
//         body.append("_template", "table");

//         res = await fetch(
//           "https://formsubmit.co/ajax/32b19714d446ff82041dd23197b0b0fb",
//           {
//             method: "POST",
//             headers: { Accept: "application/json" },
//             body,
//             signal: controller.signal,
//           }
//         );
//       }

//       const data = await res.json().catch(() => ({}));
//       const ok = res.ok && data.success !== false && data.success !== "false";
//       if (!ok) {
//         throw new Error(data.message || "Delivery service rejected the request.");
//       }

//       setStatus("sent");
//       setErrors({});
//       setForm({ name: "", email: "", subject: "", message: "" });
//     } catch (err) {
//       setStatus("error");
//       if (err.name === "AbortError") {
//         setErrorMsg("FormSubmit did not respond in time (common on localhost or unactivated domains).");
//       } else {
//         setErrorMsg(err.message || "Could not send right now.");
//       }
//     } finally {
//       clearTimeout(timeoutId);
//     }
//   };

//   return (
//     <div className="container page-shell contact-shell">
//       <div className="contact-layout">
//         <div className="contact-panel">
//           <span className="eyebrow"><i /> Contact</span>
//           <h1 className="contact-heading">
//             Let’s work <em>together</em>
//           </h1>
//           <p className="contact-lead">
//             Have an opportunity, a project idea or a cybersecurity conversation in mind? I’d be glad to hear from you.
//           </p>

//           <div className="contact-availability-card">
//             <span className="availability"><i /> {profile.availability}</span>
//             <p>Open to SOC Analyst, Security Analyst, and penetration testing opportunities.</p>
//           </div>

//           <div className="contact-grid">
//             <div className="contact-card">
//               <a className="contact-card-main" href={`mailto:${profile.email}`}>
//                 <span><Mail size={18} /></span>
//                 <div>
//                   <small>Email</small>
//                   <strong>{profile.email}</strong>
//                 </div>
//               </a>
//               <button type="button" className="contact-copy-btn" onClick={copyEmail} aria-label="Copy email address">
//                 {copied ? <Check size={14} /> : "Copy"}
//               </button>
//             </div>

//             <a className="contact-card contact-card-link" href={`tel:${profile.phone}`}>
//               <span><Phone size={18} /></span>
//               <div>
//                 <small>Phone</small>
//                 <strong>{profile.phone}</strong>
//               </div>
//               <ExternalLink size={15} />
//             </a>

//             <a className="contact-card contact-card-link" href={profile.linkedin} target="_blank" rel="noreferrer">
//               <span><Linkedin size={18} /></span>
//               <div>
//                 <small>LinkedIn</small>
//                 <strong>bhattacharyaparnab</strong>
//               </div>
//               <ExternalLink size={15} />
//             </a>

//             <a className="contact-card contact-card-link" href={profile.github} target="_blank" rel="noreferrer">
//               <span><Github size={18} /></span>
//               <div>
//                 <small>GitHub</small>
//                 <strong>Parnab-B</strong>
//               </div>
//               <ExternalLink size={15} />
//             </a>
//           </div>
//         </div>

//         <form className="contact-form" onSubmit={submit} noValidate>
//           <div className="contact-form-head">
//             <h2><Send size={19} /> Send a message</h2>
//             <span className="contact-form-badge">Quick reply</span>
//           </div>

//           <div className="contact-topics" role="group" aria-label="Quick subject topics">
//             {topics.map((topic) => (
//               <button
//                 key={topic}
//                 type="button"
//                 className={form.subject === topic ? "topic-chip active" : "topic-chip"}
//                 onClick={() => selectTopic(topic)}
//               >
//                 {topic}
//               </button>
//             ))}
//           </div>

//           <div className="form-row">
//             <label>
//               Your name *
//               <input
//                 name="name"
//                 value={form.name}
//                 onChange={update}
//                 className={errors.name ? "input-invalid" : ""}
//                 aria-invalid={Boolean(errors.name)}
//                 placeholder="Your name"
//               />
//               {errors.name && <span className="field-error">{errors.name}</span>}
//             </label>
//             <label>
//               Your email *
//               <input
//                 name="email"
//                 type="email"
//                 value={form.email}
//                 onChange={update}
//                 onBlur={validateEmailOnBlur}
//                 className={errors.email ? "input-invalid" : ""}
//                 aria-invalid={Boolean(errors.email)}
//                 placeholder="you@example.com"
//               />
//               {errors.email && <span className="field-error">{errors.email}</span>}
//             </label>
//           </div>
//           <label>
//             Subject
//             <input name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" />
//           </label>
//           <label>
//             Message *
//             <textarea
//               name="message"
//               value={form.message}
//               onChange={update}
//               rows="4"
//               className={errors.message ? "input-invalid" : ""}
//               aria-invalid={Boolean(errors.message)}
//               placeholder="Write your message here..."
//             />
//             {errors.message && <span className="field-error">{errors.message}</span>}
//           </label>
//           <button className="button button-primary submit-button" type="submit" disabled={status === "sending"}>
//             {status === "sending" ? "Sending..." : "Send message"} <ArrowRight size={18} />
//           </button>
//           {status === "sent" && (
//             <p className="form-feedback is-success">
//               Message sent successfully! Thank you for reaching out.
//             </p>
//           )}
//           {status === "error" && (
//             <div className="form-feedback is-error">
//               <span>{errorMsg}</span>{" "}
//               <button type="button" className="feedback-fallback-btn" onClick={openMailClient}>
//                 Send via Email App →
//               </button>
//             </div>
//           )}
//           <p className="form-hint">Messages are delivered directly to {profile.name}.</p>
//         </form>
//       </div>
//     </div>
//   );
// }





















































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

const CONTACT_EMAIL = "parnabb750@gmail.com";

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const topics = [
  "SOC / Security Role",
  "Project Collaboration",
  "Vulnerability Assessment",
  "General Inquiry",
];

const EMAIL_REGEX =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;

const TYPO_DOMAINS = new Set([
  "gamil.com",
  "gmial.com",
  "gmal.com",
  "gmaill.com",
  "gnail.com",
  "gmail.co",
  "gmail.con",
  "gmail.cm",
  "gmail.om",
  "yaho.com",
  "yahooo.com",
  "yhoo.com",
  "yahoo.con",
  "hotmal.com",
  "hotnail.com",
  "hotmai.com",
  "hotmail.con",
  "outlok.com",
  "outloo.com",
  "outlook.con",
]);

const BLOCKED_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "fake.com",
  "invalid.com",
  "mailinator.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "yopmail.com",
]);

function isValidEmailSyntax(value) {
  const trimmed = value.trim().toLowerCase();

  if (!EMAIL_REGEX.test(trimmed)) return false;

  const [local, domain] = trimmed.split("@");

  if (
    !local ||
    !domain ||
    local.includes("..") ||
    domain.includes("..")
  ) {
    return false;
  }

  if (TYPO_DOMAINS.has(domain) || BLOCKED_DOMAINS.has(domain)) {
    return false;
  }

  const tld = domain.split(".").pop() || "";

  return tld.length >= 2 && !/^\d+$/.test(tld);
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

  // Fast email validation without external DNS requests
  const validateEmailOnBlur = () => {
    const email = form.email.trim();

    if (!email) return;

    setErrors((prev) => ({
      ...prev,
      email: isValidEmailSyntax(email) ? "" : "Invalid email",
    }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name";
    }

    const email = form.email.trim();

    if (!isValidEmailSyntax(email)) {
      nextErrors.email = "Invalid email";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please enter a message";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const selectTopic = (topic) => {
    if (status !== "idle") {
      setStatus("idle");
      setErrorMsg("");
    }

    setForm((prev) => ({
      ...prev,
      subject: topic,
    }));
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

    // Validate before starting the network request
    const isValid = validateForm();

    if (!isValid) return;

    setStatus("sending");

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 15000);

    const subjectLine =
      form.subject.trim() ||
      `Portfolio enquiry from ${form.name.trim()}`;

    try {
      const res = await fetch(FORMSUBMIT_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          _subject: subjectLine,
          message: form.message.trim(),
          _template: "table",
        }),

        signal: controller.signal,
      });

      const data = await res.json().catch(() => ({}));

      const ok =
        res.ok &&
        data.success !== false &&
        data.success !== "false";

      if (!ok) {
        throw new Error(
          data.message || "Message delivery failed. Please try again."
        );
      }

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
          err.message || "Could not send your message. Please try again."
        );
      }
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <div className="container page-shell contact-shell">
      <div className="contact-layout">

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

          <div
            className="contact-topics"
            role="group"
            aria-label="Quick subject topics"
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
                className={errors.email ? "input-invalid" : ""}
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

          <label>
            Subject

            <input
              name="subject"
              value={form.subject}
              onChange={update}
              placeholder="What would you like to discuss?"
            />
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
              required
            />

            {errors.message && (
              <span className="field-error">
                {errors.message}
              </span>
            )}
          </label>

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

          {status === "sent" && (
            <p className="form-feedback is-success">
              Message sent successfully! Thank you for reaching out.
            </p>
          )}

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

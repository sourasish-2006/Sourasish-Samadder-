"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);

  const github = SOCIAL_LINKS.find((s) => s.id === "github")!;
  const linkedin = SOCIAL_LINKS.find((s) => s.id === "linkedin")!;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const validate = (formData: FormData): FormErrors => {
    const errors: FormErrors = {};
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "Please enter a valid email address.";
    if (subject.length < 3) errors.subject = "Please add a short subject.";
    if (message.length < 10)
      errors.message = "Please write at least 10 characters in your message.";
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check for spam bots
    if (String(formData.get("botcheck") ?? "").length > 0) {
      return;
    }

    const errors = validate(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus("loading");
    setErrorMsg("");

    formData.append("access_key", SITE.web3formsKey);
    formData.append("from_name", `${SITE.name} Portfolio`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const json = await res.json().catch(() => null);

      if (res.ok && json?.success) {
        setStatus("success");
        form.reset();
        setFieldErrors({});
      } else {
        setStatus("error");
        setErrorMsg(
          json?.message ||
            "The form service could not send your message right now. Please email me directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Network error while sending your message. Please check your connection or email me directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border"
    >
      <div className="portfolio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Info & direct actions */}
          <div className="lg:col-span-5">
            <SectionHeading
              index="08"
              eyebrow="Let's Talk"
              title="Let's build something"
              emphasis="meaningful."
              description="Open to internship discussions, hackathon collaborations, open-source projects, and technical conversations."
              className="mb-8"
            />

            <div className="space-y-3">
              {/* Email + copy card */}
              <Card className="p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-accent/20 text-accent flex items-center justify-center shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-text-primary group-hover:text-accent transition-colors truncate">
                      {SITE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="touch-target shrink-0 px-2.5 h-9 rounded-lg border border-card-border bg-surface text-xs font-medium text-text-secondary hover:text-text-primary hover:border-border-strong inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-[var(--success)]" />
                      <span className="hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </Card>

              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card interactive className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#0a66c2]/10 border border-[#0a66c2]/20 text-[#0a66c2] dark:text-[#60a5fa] flex items-center justify-center shrink-0">
                      <LinkedInIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-text-primary truncate">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-text-muted shrink-0" />
                </Card>
              </a>

              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card interactive className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-muted border border-card-border text-text-primary flex items-center justify-center shrink-0">
                      <GitHubIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-text-muted">
                        GitHub
                      </p>
                      <p className="text-sm font-medium text-text-primary truncate">
                        {github.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-text-muted shrink-0" />
                </Card>
              </a>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <Card className="p-5 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot spam trap */}
                <input
                  type="text"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-text-secondary"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-name-error" : undefined
                      }
                      className="w-full rounded-[var(--radius-input)] border border-border-strong bg-input-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-secondary focus:ring-2 focus:ring-[var(--focus-ring)] transition-all"
                    />
                    {fieldErrors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="text-xs text-[var(--danger)]"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-text-secondary"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-email-error" : undefined
                      }
                      className="w-full rounded-[var(--radius-input)] border border-border-strong bg-input-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-secondary focus:ring-2 focus:ring-[var(--focus-ring)] transition-all"
                    />
                    {fieldErrors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="text-xs text-[var(--danger)]"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-text-secondary"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Internship, project collaboration, or question"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={
                      fieldErrors.subject ? "contact-subject-error" : undefined
                    }
                    className="w-full rounded-[var(--radius-input)] border border-border-strong bg-input-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-secondary focus:ring-2 focus:ring-[var(--focus-ring)] transition-all"
                  />
                  {fieldErrors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="text-xs text-[var(--danger)]"
                    >
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your idea, role, or project..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-message-error" : undefined
                    }
                    className="w-full rounded-[var(--radius-input)] border border-border-strong bg-input-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-secondary focus:ring-2 focus:ring-[var(--focus-ring)] transition-all resize-none"
                  />
                  {fieldErrors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="text-xs text-[var(--danger)]"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--success)]/30 bg-[var(--success-soft)] px-4 py-3 text-xs sm:text-sm text-[var(--success)]"
                  >
                    <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
                    <span>
                      Your message was sent successfully. I&apos;ll get back to
                      you as soon as I can!
                    </span>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--danger)]/30 bg-[var(--danger-soft)] px-4 py-3 text-xs sm:text-sm text-[var(--danger)]"
                  >
                    <AlertCircle size={17} className="shrink-0 mt-0.5" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={status === "loading"}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

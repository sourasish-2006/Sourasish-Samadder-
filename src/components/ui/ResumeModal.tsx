"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Printer, Mail, MapPin, ExternalLink } from "lucide-react";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { EDUCATION } from "@/data/education";
import { SKILL_CATEGORIES } from "@/data/skills";
import { projects } from "@/data/projects";
import { Button } from "./Button";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[125] flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-[20px] border border-card-border bg-surface-elevated shadow-[var(--shadow-hover)]"
          >
            {/* Sticky toolbar (hidden on print) */}
            <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-card-border bg-surface-elevated/95 backdrop-blur-md">
              <div>
                <h2
                  id="resume-modal-title"
                  className="text-sm sm:text-base font-bold text-text-primary"
                >
                  Resume Summary
                </h2>
                <p className="text-xs text-text-muted">
                  Compiled directly from verified portfolio data · Save as PDF via Print
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button onClick={handlePrint} variant="primary" size="sm">
                  <Printer size={14} />
                  Print / Save PDF
                </Button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="touch-target w-9 h-9 rounded-full border border-card-border bg-muted flex items-center justify-center text-text-secondary hover:text-text-primary cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Printable resume body */}
            <div className="resume-printable p-6 sm:p-8 space-y-6 text-text-primary">
              <header className="pb-5 border-b border-card-border">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {SITE.name}
                </h1>
                <p className="text-sm font-medium text-secondary mt-1">
                  {SITE.headline}
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-xs text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} />
                    {SITE.location}
                  </span>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-secondary"
                  >
                    <Mail size={13} />
                    {SITE.email}
                  </a>
                  <a
                    href={SOCIAL_LINKS[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-secondary"
                  >
                    <ExternalLink size={13} />
                    github.com/sourasish-2006
                  </a>
                </div>
              </header>

              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-2">
                  Summary
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {SITE.heroDescription}
                </p>
              </section>

              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-2.5">
                  Education
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div>
                    <p className="text-sm font-bold text-text-primary">
                      {EDUCATION.degree} in {EDUCATION.major}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {EDUCATION.institution}, {EDUCATION.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-text-muted shrink-0">
                    {EDUCATION.period}
                  </span>
                </div>
              </section>

              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-2.5">
                  Technical Skills
                </h3>
                <div className="space-y-2 text-sm">
                  {SKILL_CATEGORIES.map((cat) => (
                    <p key={cat.id} className="text-text-secondary leading-relaxed">
                      <span className="font-semibold text-text-primary">
                        {cat.title}:{" "}
                      </span>
                      {cat.skills.map((s) => s.name).join(", ")}
                    </p>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-3">
                  Selected Projects
                </h3>
                <div className="space-y-4">
                  {projects.filter((p) => p.featured).map((project) => (
                    <div key={project.id} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-text-primary">
                          {project.title}
                        </p>
                        <span className="text-[11px] font-mono text-text-muted">
                          {project.technologies.slice(0, 4).join(" · ")}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

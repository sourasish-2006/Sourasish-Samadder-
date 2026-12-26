"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Code2,
  ExternalLink,
  CheckCircle2,
  Clock,
  Info,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-[20px] border border-card-border bg-surface-elevated shadow-[var(--shadow-hover)] p-5 sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <Badge variant="secondary">{project.eyebrow}</Badge>
                  {project.featured && <Badge variant="accent">Featured</Badge>}
                </div>
                <h2
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary leading-snug"
                >
                  {project.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="touch-target shrink-0 w-9 h-9 rounded-full border border-card-border bg-muted flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Visual banner */}
            <div className="mb-6">
              <ProjectVisual variant={project.visual} />
            </div>

            {/* Overview */}
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
              {project.summary}
            </p>

            {/* Problem / Solution / Contribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="rounded-xl border border-card-border bg-surface p-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-text-muted mb-2">
                  Problem Solved
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-card-border bg-surface p-4">
                <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-text-muted mb-2">
                  Approach &amp; Solution
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-card-border bg-surface p-4 mb-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-text-muted mb-2">
                My Contribution
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {project.contribution}
              </p>
            </div>

            {/* Implemented vs Planned */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[var(--success)]" />
                  Implemented Highlights
                </h3>
                <ul className="space-y-2">
                  {project.implementedFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="text-sm text-text-secondary flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--success)] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.plannedFeatures && project.plannedFeatures.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                    <Clock size={16} className="text-[var(--warning)]" />
                    Planned / Proposed Scope
                  </h3>
                  <ul className="space-y-2">
                    {project.plannedFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="text-sm text-text-secondary flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--warning)] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Technologies */}
            <div className="mb-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-text-muted mb-2.5">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="neutral">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Honesty note if repo isn't published yet */}
            {project.note && (
              <div className="flex items-start gap-2.5 rounded-xl border border-card-border bg-muted px-4 py-3 text-xs text-text-secondary mb-6">
                <Info size={15} className="shrink-0 mt-0.5 text-text-muted" />
                <span>{project.note}</span>
              </div>
            )}

            {/* Footer actions */}
            <div className="pt-4 border-t border-card-border flex flex-wrap items-center justify-end gap-3">
              {project.githubUrl && (
                <Button
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="md"
                >
                  <Code2 size={16} />
                  View Source on GitHub
                </Button>
              )}
              {project.liveUrl && (
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                >
                  <ExternalLink size={16} />
                  Open Live Demo
                </Button>
              )}
              <Button onClick={onClose} variant="ghost" size="md">
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

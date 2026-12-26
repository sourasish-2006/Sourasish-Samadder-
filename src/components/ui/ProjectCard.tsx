"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
}

export function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="h-full"
    >
      <Card
        spotlight
        interactive
        className="group h-full flex flex-col p-4 sm:p-5"
      >
        {/* Visual Preview */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-xl"
          aria-label={`View details for ${project.title}`}
        >
          <ProjectVisual variant={project.visual} />
        </button>

        {/* Body */}
        <div className="flex-1 flex flex-col pt-4 sm:pt-5">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <Badge variant={project.featured ? "secondary" : "neutral"}>
              {project.eyebrow}
            </Badge>
            {project.featured && (
              <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                Featured
              </span>
            )}
          </div>

          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-text-primary leading-snug mb-2 group-hover:text-secondary transition-colors">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left cursor-pointer hover:underline underline-offset-4 decoration-secondary/40"
            >
              {project.shortTitle}
            </button>
          </h3>

          <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">
            {project.summary}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-muted border border-card-border text-text-secondary"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-1 text-[11px] font-mono text-text-muted">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="pt-3.5 border-t border-card-border flex items-center justify-between gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-primary hover:text-secondary transition-colors cursor-pointer py-1"
            >
              <span>Inspect details</span>
              <ArrowUpRight size={14} />
            </button>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.shortTitle} source code on GitHub`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-card-border bg-surface-elevated text-xs font-medium text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
                >
                  <Code2 size={13} />
                  <span>Code</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo for ${project.shortTitle}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--accent-soft)] border border-accent/25 text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors"
                >
                  <ExternalLink size={13} />
                  <span>Live</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.article>
  );
}

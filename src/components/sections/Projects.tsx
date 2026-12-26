"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, List, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import {
  projects,
  PROJECT_FILTERS,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border bg-surface/60 theme-surface"
    >
      <div className="portfolio-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            index="03"
            eyebrow="Selected Work"
            title="Real projects built to solve"
            emphasis="practical"
            titleAfter="problems."
            description="Authentic repositories spanning full-stack web platforms, disaster-risk AI/ML exploration, data analysis, and developer tooling."
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {PROJECT_FILTERS.map((item) => {
                const isSelected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isSelected}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={cn(
                      "px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.08em] font-semibold border transition-colors cursor-pointer touch-target",
                      isSelected
                        ? "bg-primary text-[var(--primary-foreground)] border-transparent"
                        : "bg-surface-elevated text-text-secondary border-card-border hover:text-text-primary hover:border-border-strong"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Grid vs Editorial Index Toggle */}
            <div
              role="group"
              aria-label="Project display layout"
              className="inline-flex items-center p-1 rounded-full border border-card-border bg-surface-elevated"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                aria-label="Grid view"
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full font-mono text-[11px] transition-colors cursor-pointer",
                  viewMode === "grid"
                    ? "bg-primary text-[var(--primary-foreground)]"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                <LayoutGrid size={13} />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-pressed={viewMode === "index"}
                aria-label="Index list view"
                className={cn(
                  "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full font-mono text-[11px] transition-colors cursor-pointer",
                  viewMode === "index"
                    ? "bg-primary text-[var(--primary-foreground)]"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                <List size={13} />
                <span className="hidden sm:inline">Index</span>
              </button>
            </div>
          </div>
        </div>

        {viewMode === "grid" ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelected}
              />
            ))}
          </motion.div>
        ) : (
          <div className="border-t border-card-border divide-y divide-card-border">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="group py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-muted/60 px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="flex items-start sm:items-center gap-4 sm:gap-6 text-left min-w-0 flex-1 cursor-pointer"
                >
                  <span className="font-mono text-xs text-text-muted shrink-0 pt-1 sm:pt-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-text-primary group-hover:text-secondary transition-colors">
                      {project.shortTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary mt-0.5 line-clamp-1">
                      {project.summary}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0 flex-wrap">
                  <Badge variant="neutral" className="font-mono text-[10px] uppercase">
                    {project.eyebrow}
                  </Badge>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.shortTitle} source code`}
                      className="p-2 rounded-full border border-card-border text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors"
                    >
                      <Code2 size={14} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.shortTitle} live demo`}
                      className="p-2 rounded-full border border-card-border text-secondary hover:border-secondary transition-colors"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Inspect ${project.shortTitle}`}
                    className="w-9 h-9 rounded-full border border-border-strong flex items-center justify-center text-text-primary group-hover:bg-primary group-hover:text-[var(--primary-foreground)] transition-colors cursor-pointer"
                  >
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}

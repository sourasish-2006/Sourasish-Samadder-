"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILL_FILTERS,
  type SkillCategoryId,
} from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const CATEGORY_ICONS: Record<Exclude<SkillCategoryId, "all">, React.ReactNode> = {
  languages: <Code2 size={18} />,
  frontend: <Layout size={18} />,
  backend: <Server size={18} />,
  "ai-data": <BrainCircuit size={18} />,
  tools: <Wrench size={18} />,
};

export function Skills() {
  const [active, setActive] = useState<SkillCategoryId>("all");

  const visibleCategories =
    active === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === active);

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border"
    >
      <div className="portfolio-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            index="02"
            eyebrow="Technical Arsenal"
            title="Tools & stacks I"
            emphasis="build"
            titleAfter="with."
            description="Organized across full-stack engineering, machine learning, data analysis, and developer workflows."
            className="mb-0"
          />

          {/* Filter pills */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            {SKILL_FILTERS.map((filter) => {
              const isSelected = active === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActive(filter.id)}
                  className={cn(
                    "relative px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer touch-target",
                    isSelected
                      ? "bg-primary text-[var(--primary-foreground)] border-transparent"
                      : "bg-surface-elevated text-text-secondary border-card-border hover:text-text-primary hover:border-border-strong"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className={cn(
            "grid gap-5",
            visibleCategories.length === 1
              ? "grid-cols-1 max-w-2xl"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => (
              <motion.div
                layout
                key={category.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.28 }}
                className={cn(
                  active === "all" && category.id === "ai-data" && "lg:col-span-2"
                )}
              >
                <Card spotlight interactive className="h-full p-5 sm:p-6">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-[var(--secondary-soft)] border border-secondary/20 text-secondary flex items-center justify-center shrink-0">
                      {CATEGORY_ICONS[category.id]}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-text-primary leading-snug">
                        {category.title}
                      </h3>
                      <p className="text-xs text-text-muted mt-0.5 leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-card-border">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-surface border border-card-border hover:border-border-strong transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-medium text-text-primary truncate">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[10px] text-text-muted shrink-0">
                          {skill.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

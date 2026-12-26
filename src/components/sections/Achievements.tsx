"use client";

import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  PlusCircle,
  GitBranch,
  BadgeCheck,
  Trophy,
  BarChart3,
} from "lucide-react";
import { ACHIEVEMENTS, type AchievementItem } from "@/data/achievements";
import { LINKEDIN_PROFILE } from "@/data/linkedin";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const CATEGORY_ICON: Record<AchievementItem["category"], React.ReactNode> = {
  Certification: <BadgeCheck size={18} />,
  "Data Track": <BarChart3 size={18} />,
  "Open Source": <GitBranch size={18} />,
  Hackathon: <Trophy size={18} />,
};

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="06"
          eyebrow="Certifications, Programs & Milestones"
          title="Verified credentials &"
          emphasis="community work."
          description="Certifications, open-source programs, and hackathon participation verified across GitHub and public records. Formal corporate internships will be added as completed — never fabricated."
        />

        {/* Open-Source & Hackathon Practical Experience Strip */}
        {LINKEDIN_PROFILE.experience.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            {LINKEDIN_PROFILE.experience.map((exp, idx) => (
              <motion.div
                key={exp.organization}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card spotlight interactive className="h-full p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <Badge variant="secondary" className="mb-2">
                        {exp.employmentType}
                      </Badge>
                      <h3 className="text-lg font-bold text-text-primary leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-text-secondary">
                        {exp.organization}
                      </p>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-[var(--secondary-soft)] border border-secondary/20 text-secondary flex items-center justify-center shrink-0">
                      <Award size={17} />
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-sm text-text-secondary mb-4">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  {exp.technologies && (
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-card-border">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-muted border border-card-border text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Certifications & Verified Milestones Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
            >
              <Card
                spotlight
                interactive
                className="h-full p-5 sm:p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] border border-accent/20 text-accent flex items-center justify-center">
                    {CATEGORY_ICON[item.category]}
                  </div>
                  {item.date && (
                    <span className="font-mono text-xs text-text-muted">
                      {item.date}
                    </span>
                  )}
                </div>

                <Badge
                  variant={item.category === "Certification" ? "accent" : "neutral"}
                  className="w-fit mb-3"
                >
                  {item.category}
                </Badge>

                <h3 className="text-base font-bold text-text-primary leading-snug mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-secondary mb-3">
                  {item.issuer}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-1">
                  {item.description}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-primary hover:text-accent transition-colors pt-3 border-t border-card-border"
                  >
                    <span>{item.linkLabel ?? "View Credential"}</span>
                    <ExternalLink size={13} />
                  </a>
                )}
              </Card>
            </motion.div>
          ))}

          {/* Extensible slot for internships & future credentials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="lg:col-span-3"
          >
            <div className="rounded-[var(--radius-card)] border border-dashed border-border-strong bg-surface/60 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <PlusCircle size={20} className="text-text-muted shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-text-primary">
                    Internships &amp; Additional Verified Credentials
                  </p>
                  <p className="text-xs text-text-muted">
                    No formal corporate internships are listed publicly yet —
                    new internships, credential IDs, and verification links can
                    be added directly in{" "}
                    <code className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-muted">
                      src/data/linkedin.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
              <a
                href={LINKEDIN_PROFILE.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-secondary hover:underline whitespace-nowrap"
              >
                <span>View Full LinkedIn</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

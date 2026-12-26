"use client";

import { motion } from "framer-motion";
import { GraduationCap, School, MapPin, Calendar } from "lucide-react";
import { EDUCATION, SCHOOL_EDUCATION } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border bg-surface/55 theme-surface"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic foundation in"
          emphasis="Computer Science."
          description="Building strong theoretical depth in algorithms, databases, operating systems, data science, and software engineering."
        />

        <div className="space-y-5">
          {/* University Degree */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
          >
            <Card spotlight className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl accent-gradient-bg text-white flex items-center justify-center shrink-0 shadow-sm">
                    <GraduationCap size={24} />
                  </div>
                  <div>
                    <Badge variant="secondary" className="mb-2.5">
                      Undergraduate Degree
                    </Badge>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
                      {EDUCATION.degree} — {EDUCATION.major}
                    </h3>
                    <p className="text-base font-medium text-text-secondary mt-1">
                      {EDUCATION.institution}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-xs sm:text-sm text-text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} />
                        {EDUCATION.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <Calendar size={14} />
                        {EDUCATION.period}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-card-border">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-3">
                  Core Coursework &amp; Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION.focusAreas.map((area) => (
                    <Badge key={area} variant="neutral" className="px-3 py-1.5">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Higher Secondary School */}
          {SCHOOL_EDUCATION.map((school) => (
            <motion.div
              key={school.institution}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.08 }}
            >
              <Card spotlight interactive className="p-5 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] border border-accent/20 text-accent flex items-center justify-center shrink-0">
                    <School size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <Badge variant="neutral">{school.board}</Badge>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-text-primary">
                      {school.qualification} ({school.board})
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-text-secondary mt-0.5">
                      {school.institution}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-text-muted mt-2">
                      <MapPin size={14} />
                      {school.location}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

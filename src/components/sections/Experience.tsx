"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Sparkles,
  TrendingUp,
  Award,
} from "lucide-react";
import { JOURNEY_TIMELINE } from "@/data/education";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const ICONS = [
  <GraduationCap key="2024" size={18} />,
  <Code2 key="2025" size={18} />,
  <Sparkles key="2026" size={18} />,
  <TrendingUp key="2027" size={18} />,
  <Award key="2028" size={18} />,
];

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border overflow-x-clip"
    >
      <div className="portfolio-container">
        <SectionHeading
          index="04"
          eyebrow="Experience & Journey"
          title="My engineering"
          emphasis="timeline."
          description="Key milestones from starting B.Tech Computer Science & Engineering through hackathons, AI/ML exploration, and preparing for software engineering."
          align="center"
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] md:left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-border-strong"
          >
            <motion.div
              style={{ height }}
              className="w-full accent-gradient-bg"
            />
          </div>

          <div className="space-y-8 sm:space-y-10 md:space-y-12">
            {JOURNEY_TIMELINE.map((item, idx) => {
              const isRight = idx % 2 === 0;
              return (
                <div
                  key={item.year}
                  className={`relative flex items-start md:items-center ${
                    isRight ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[19px] md:left-1/2 top-5 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-10 h-10 rounded-full border border-border-strong bg-surface-elevated text-secondary shadow-[var(--shadow)] flex items-center justify-center z-10 theme-surface"
                  >
                    {ICONS[idx]}
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isRight
                        ? "md:pl-10 lg:pl-14 text-left"
                        : "md:pr-10 lg:pr-14 text-left md:text-right"
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.4 }}
                    >
                      <Card spotlight interactive className="p-5 sm:p-6">
                        <div
                          className={`flex items-center gap-2 mb-3 flex-wrap ${
                            isRight
                              ? "justify-start"
                              : "justify-start md:justify-end"
                          }`}
                        >
                          <Badge variant="accent" className="font-mono font-bold">
                            {item.year}
                          </Badge>
                          <Badge variant="neutral">{item.kind}</Badge>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-text-primary leading-snug mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {item.description}
                        </p>
                      </Card>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

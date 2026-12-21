"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  Code2,
  Sparkles,
  TrendingUp,
  Award,
} from "lucide-react";
import { GlassCard } from "./GlassCard";

const EXPERIENCES = [
  {
    year: "2024",
    title: "Started B.Tech Computer Science & Engineering",
    description:
      "Started my journey in Computer Science and Engineering, developing strong foundations in programming, mathematics, and core computer science concepts.",
    icon: <GraduationCap size={18} className="sm:w-5 sm:h-5" />,
  },
  {
    year: "2025",
    title: "Hackathons & Development",
    description:
      "Participated in hackathons, explored full-stack development, worked on real-world projects, and strengthened my programming skills.",
    icon: <Code2 size={18} className="sm:w-5 sm:h-5" />,
  },
  {
    year: "2026",
    title: "AI/ML & Advanced Development",
    description:
      "Exploring Artificial Intelligence, Machine Learning, Data Science, and advanced software development while building innovative technology-driven projects.",
    icon: <Sparkles size={18} className="sm:w-5 sm:h-5" />,
  },
  {
    year: "2027",
    title: "Advanced Learning & Professional Growth",
    description:
      "Focusing on advanced computer science concepts, industry-oriented projects, competitive programming, and professional development.",
    icon: <TrendingUp size={18} className="sm:w-5 sm:h-5" />,
  },
  {
    year: "2028",
    title: "Expected Graduation",
    description:
      "Expected to complete my Bachelor of Technology in Computer Science and Engineering, ready to contribute to the software engineering industry.",
    icon: <Award size={18} className="sm:w-5 sm:h-5" />,
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 lg:py-32 bg-background/85 relative overflow-x-clip theme-surface"
      ref={containerRef}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-14 sm:mb-20 lg:mb-24"
        >
          <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-brand-neon mb-3">
            2024 – 2028
          </span>
          <h2 className="text-[clamp(1.85rem,4.5vw,3.25rem)] font-bold tracking-tighter mb-3 text-foreground">
            THE JOURNEY
          </h2>
          <p className="text-sm sm:text-base text-foreground-muted max-w-xl mx-auto">
            My academic path in B.Tech CSE so far and where I&apos;m heading.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Vertical Track */}
          <div className="absolute left-[20px] sm:left-[24px] md:left-1/2 top-2 bottom-2 w-[2px] bg-border-strong -translate-x-1/2 rounded-full">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full rounded-full bg-gradient-to-b from-brand-neon via-brand-purple to-brand-neon"
            />
          </div>

          <div className="space-y-8 sm:space-y-12 md:space-y-16 lg:space-y-20">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={exp.year}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Milestone Node Icon */}
                  <div className="absolute left-[20px] sm:left-[24px] md:left-1/2 top-5 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-surface-solid border-2 border-brand-neon flex items-center justify-center text-brand-neon z-10 shadow-[0_0_20px_var(--brand-glow)] theme-surface">
                    {exp.icon}
                  </div>

                  {/* Timeline Card */}
                  <div
                    className={`w-full md:w-1/2 pl-12 sm:pl-16 md:pl-0 ${
                      isEven
                        ? "md:pl-12 lg:pl-16 text-left"
                        : "md:pr-12 lg:pr-16 text-left md:text-right"
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 24, x: 0 }}
                      whileInView={{ opacity: 1, y: 0, x: 0 }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                      <GlassCard
                        tilt={true}
                        className="p-5 sm:p-6 lg:p-8 hover:border-brand-neon/40"
                      >
                        <div
                          className={`flex items-center gap-3 mb-3 ${
                            isEven ? "justify-start" : "justify-start md:justify-end"
                          }`}
                        >
                          <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-neon/10 border border-brand-neon/25 text-brand-neon font-mono font-bold text-sm sm:text-base tracking-wide">
                            {exp.year}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-2.5 text-foreground leading-snug">
                          {exp.title}
                        </h3>
                        <p className="text-sm sm:text-base text-foreground-muted leading-relaxed">
                          {exp.description}
                        </p>
                      </GlassCard>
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

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Calendar, GraduationCap, Code, Trophy } from "lucide-react";
import { GlassCard } from "./GlassCard";

const EXPERIENCES = [
  {
    year: "2023",
    title: "Started BTech CSE",
    description: "Began my journey in Computer Science and Engineering, building foundational knowledge in programming and mathematics.",
    icon: <GraduationCap size={20} />,
  },
  {
    year: "2024",
    title: "First Hackathon & Open Source",
    description: "Participated in multiple hackathons, started contributing to open source, and built my first full-stack projects.",
    icon: <Code size={20} />,
  },
  {
    year: "2025",
    title: "AI/ML Exploration",
    description: "Deep dive into Data Science and Machine Learning. Developed the Flash Flood Prediction System.",
    icon: <Trophy size={20} />,
  },
  {
    year: "2026",
    title: "Future Endeavors",
    description: "Graduation and stepping into the professional software engineering world.",
    icon: <Calendar size={20} />,
  }
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-32 bg-background relative" ref={containerRef}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">THE JOURNEY</h2>
          <p className="text-foreground/50">My path so far and where I&apos;m heading.</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-foreground/10 -translate-x-1/2">
            <motion.div 
              style={{ height: lineHeight }}
              className="w-full bg-brand-neon"
            />
          </div>

          <div className="space-y-24">
            {EXPERIENCES.map((exp, idx) => (
              <div key={exp.year} className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Center Icon */}
                <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background border-2 border-brand-neon flex items-center justify-center text-brand-neon z-10 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                  {exp.icon}
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${idx % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                  >
                    <GlassCard tilt={true} className="p-8">
                      <span className="text-brand-neon font-mono font-bold text-xl mb-2 block">{exp.year}</span>
                      <h3 className="text-2xl font-bold mb-3">{exp.title}</h3>
                      <p className="text-foreground/60 leading-relaxed">{exp.description}</p>
                    </GlassCard>
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


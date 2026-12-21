"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Braces,
  Database,
  Palette,
  Cpu,
  GitBranch,
  Layout,
} from "lucide-react";

const TECHNOLOGIES = [
  { name: "Next.js", icon: <Layout size={22} className="sm:w-6 sm:h-6" /> },
  { name: "React", icon: <Code2 size={22} className="sm:w-6 sm:h-6" /> },
  { name: "TypeScript", icon: <Braces size={22} className="sm:w-6 sm:h-6" /> },
  { name: "Tailwind CSS", icon: <Palette size={22} className="sm:w-6 sm:h-6" /> },
  { name: "Framer Motion", icon: <Cpu size={22} className="sm:w-6 sm:h-6" /> },
  { name: "Three.js", icon: <Database size={22} className="sm:w-6 sm:h-6" /> },
  { name: "GitHub", icon: <GitBranch size={22} className="sm:w-6 sm:h-6" /> },
];

export function TechStack() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 border-y border-border-subtle bg-background-subtle/85 relative overflow-hidden theme-surface">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center space-y-10 sm:space-y-12">
          <div className="text-center space-y-3">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs sm:text-sm font-bold tracking-[0.26em] uppercase text-brand-neon"
            >
              THIS WEBSITE IS BUILT WITH
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="text-foreground-muted text-sm"
            >
              Crafted with modern web technologies.
            </motion.p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-7 md:gap-9 lg:gap-11 max-w-4xl">
            {TECHNOLOGIES.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4, scale: 1.04 }}
                className="group relative flex flex-col items-center justify-center gap-2.5 min-w-[78px] sm:min-w-[88px] cursor-default"
              >
                <div className="absolute inset-0 bg-brand-neon/15 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-surface-solid border border-border-subtle shadow-[var(--card-shadow)] flex items-center justify-center text-foreground-muted group-hover:border-brand-neon/50 group-hover:text-brand-neon group-hover:shadow-[var(--card-shadow-hover)] transition-all relative z-10 theme-surface">
                  {tech.icon}
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-foreground-muted group-hover:text-brand-neon transition-colors whitespace-nowrap">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 as Github } from "lucide-react";
import { GlassCard } from "./GlassCard";

export function Projects() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-24 lg:py-28 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-[clamp(1.85rem,4.5vw,3.25rem)] font-bold tracking-tighter mb-3 text-foreground">
            MY WORK
          </h2>
          <p className="text-sm sm:text-base text-foreground-muted">
            Explore my repositories and contributions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <GlassCard className="group block relative w-full p-6 sm:p-10 md:p-14 lg:p-16 flex flex-col items-center justify-center text-center hover:border-brand-neon/40">
            <a
              href="https://github.com/sourasish-2006"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-neon"
              aria-label="View GitHub Profile on github.com/sourasish-2006"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top right, var(--brand-glow), transparent, var(--brand-purple-glow))",
              }}
            />

            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-neon/10 border border-brand-neon/25 flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_24px_var(--brand-glow)]">
              <Github size={32} className="sm:w-10 sm:h-10 text-brand-neon" />
            </div>

            <h3 className="text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold mb-3 sm:mb-4 text-foreground group-hover:text-brand-neon transition-colors">
              View GitHub Profile
            </h3>

            <p className="text-foreground-muted text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-lg leading-relaxed">
              I keep all my projects, contributions, and active development work
              on GitHub. Check out my repositories to see what I&apos;ve been
              building!
            </p>

            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-solid border border-border-strong text-brand-neon text-xs sm:text-sm font-semibold shadow-xs group-hover:border-brand-neon/50 transition-colors break-all">
              <span>github.com/sourasish-2006</span>
              <ExternalLink
                size={16}
                className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

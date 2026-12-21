"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./GlassCard";

export function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 lg:py-32 relative overflow-x-clip"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="mb-8 sm:mb-12 flex items-center gap-4"
          >
            <h2 className="text-[clamp(1.75rem,4.5vw,3rem)] font-bold tracking-tighter leading-[1.1] text-foreground">
              A DEVELOPER WHO{" "}
              <span className="text-brand-neon">LOVES BUILDING.</span>
            </h2>
            <div className="h-[2px] flex-grow bg-gradient-to-r from-brand-neon/50 to-transparent hidden md:block" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.1 }}
              className="flex flex-col justify-center text-foreground-muted text-base sm:text-lg leading-relaxed max-w-prose"
            >
              <p className="mb-5">
                I am a B.Tech Computer Science &amp; Engineering student (2024–2028)
                with a deep passion for crafting robust software and immersive web
                experiences. I bridge the gap between complex backend logic and
                beautiful frontend design.
              </p>
              <p>
                My journey involves participating in hackathons, exploring AI/ML and
                Data Science, and constantly pushing my boundaries in Data Structures
                &amp; Algorithms.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.2 }}
              className="flex"
            >
              <GlassCard
                tilt={true}
                className="relative p-6 sm:p-8 w-full h-full hover:border-brand-neon/35"
              >
                <div className="absolute top-0 right-8 w-px h-14 bg-[linear-gradient(to_bottom,var(--brand-neon),transparent)]" />
                <div className="absolute bottom-8 left-0 w-14 h-px bg-[linear-gradient(to_right,var(--brand-purple),transparent)]" />

                <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-5">
                  Core Focus
                </h3>
                <ul className="space-y-3.5 text-sm sm:text-base text-foreground-muted">
                  {[
                    "Full-Stack Web Development",
                    "Artificial Intelligence & Machine Learning",
                    "Data Structures & Algorithms",
                    "Building real-world technology",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-brand-neon shrink-0 shadow-[0_0_8px_var(--brand-glow)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

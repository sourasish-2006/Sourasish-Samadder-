"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./GlassCard";

export function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-8 flex items-center space-x-4"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter">
              A DEVELOPER WHO <span className="text-brand-neon">LOVES BUILDING.</span>
            </h2>
            <div className="h-[2px] flex-grow bg-gradient-to-r from-brand-neon/50 to-transparent hidden md:block" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 text-foreground/70 text-lg leading-relaxed">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
            >
              <p className="mb-6">
                I am a BTech Computer Science & Engineering student with a deep passion for 
                crafting robust software and immersive web experiences. I bridge the gap 
                between complex backend logic and beautiful frontend design.
              </p>
              <p>
                My journey involves participating in hackathons, exploring AI/ML and Data Science, 
                and constantly pushing my boundaries in Data Structures & Algorithms.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4 }}
            >
              <GlassCard tilt={true} className="relative p-8 w-full h-full">
                <div className="absolute top-0 right-8 w-px h-16 bg-[linear-gradient(to_bottom,var(--brand-neon),transparent)]" />
                <div className="absolute bottom-8 left-0 w-16 h-px bg-[linear-gradient(to_right,var(--brand-purple),transparent)]" />
                
                <h3 className="text-xl font-semibold text-foreground mb-4">Core Focus</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-neon" />
                    <span>Full-Stack Web Development</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-neon" />
                    <span>Artificial Intelligence & Machine Learning</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-neon" />
                    <span>Data Structures & Algorithms</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-neon" />
                    <span>Building real-world technology</span>
                  </li>
                </ul>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}


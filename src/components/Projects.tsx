"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2 as Github } from "lucide-react";
import { GlassCard } from "./GlassCard";

export function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">MY WORK</h2>
          <p className="text-foreground/50">Explore my repositories and contributions.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <GlassCard className="group block relative w-full p-12 md:p-16 flex flex-col items-center justify-center text-center">
            <a
              href="https://github.com/sourasish-2006"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-20"
              aria-label="View GitHub Profile"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top_right,rgba(0,240,255,0.05),transparent,rgba(112,0,255,0.05))] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="w-20 h-20 rounded-full bg-foreground/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Github size={40} className="text-brand-neon" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold mb-4 group-hover:text-brand-neon transition-colors">
              View GitHub Profile
            </h3>
            
            <p className="text-foreground/60 text-lg mb-8 max-w-lg">
              I keep all my projects, contributions, and active development work on GitHub. Check out my repositories to see what I&apos;ve been building!
            </p>
            
            <div className="flex items-center gap-2 text-brand-neon font-semibold">
              <span>github.com/sourasish-2006</span>
              <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}


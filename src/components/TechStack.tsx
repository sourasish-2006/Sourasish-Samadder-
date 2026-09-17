"use client";

import { motion } from "framer-motion";
import { Code2, Braces, Database, Palette, Cpu, GitBranch, Layout } from "lucide-react";

const TECHNOLOGIES = [
  { name: "Next.js", icon: <Layout size={24} /> },
  { name: "React", icon: <Code2 size={24} /> },
  { name: "TypeScript", icon: <Braces size={24} /> },
  { name: "Tailwind CSS", icon: <Palette size={24} /> },
  { name: "Framer Motion", icon: <Cpu size={24} /> },
  { name: "Three.js", icon: <Database size={24} /> },
  { name: "GitHub", icon: <GitBranch size={24} /> },
];

export function TechStack() {
  return (
    <section className="py-24 border-y border-foreground/5 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center space-y-12">
          
          <div className="text-center space-y-4">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-[0.3em] uppercase text-brand-neon"
            >
              THIS WEBSITE IS BUILT WITH
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-foreground/50 text-sm"
            >
              Crafted with modern web technologies.
            </motion.p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {TECHNOLOGIES.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="group relative flex flex-col items-center justify-center space-y-3 cursor-pointer"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-brand-neon/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="w-16 h-16 rounded-2xl bg-foreground/5 border border-foreground/10 flex items-center justify-center text-foreground group-hover:border-brand-neon/50 group-hover:text-brand-neon transition-colors relative z-10">
                  {tech.icon}
                </div>
                <span className="text-xs font-medium text-foreground/70 group-hover:text-brand-neon transition-colors">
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


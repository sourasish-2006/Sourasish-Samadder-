"use client";

import { Code2 as Github, Briefcase as Linkedin, Mail, Camera as Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-12 px-6 border-t border-foreground/5 bg-background relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand-neon/30 to-transparent" />
      
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold tracking-tighter">Sourasish Samadder</h3>
          <p className="text-foreground/60 text-sm mt-1">Building the future, one project at a time.</p>
        </div>

        <div className="flex items-center space-x-6 mb-8 md:mb-0">
          <a href="https://github.com/sourasish-2006" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-brand-neon transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/sourasish-samadder-48b61432a/" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-brand-neon transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://www.instagram.com/lowbatteryhuman_03/" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-brand-neon transition-colors">
            <Instagram size={20} />
          </a>
          <a href="mailto:samaddersourasish2006@gmail.com" className="text-foreground/60 hover:text-brand-neon transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="container mx-auto mt-12 pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-foreground/40">
        <p>© 2026 Sourasish Samadder</p>
        <p>Built with Next.js + React + Tailwind CSS + Framer Motion</p>
      </div>
    </footer>
  );
}


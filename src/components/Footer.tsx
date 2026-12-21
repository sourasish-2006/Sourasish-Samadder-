"use client";

import {
  Code2 as Github,
  Briefcase as Linkedin,
  Mail,
  Camera as Instagram,
} from "lucide-react";

const FOOTER_SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/sourasish-2006",
    icon: <Github size={19} />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sourasish-samadder-48b61432a/",
    icon: <Linkedin size={19} />,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/lowbatteryhuman_03/",
    icon: <Instagram size={19} />,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:samaddersourasish2006@gmail.com",
    icon: <Mail size={19} />,
    external: false,
  },
];

export function Footer() {
  return (
    <footer
      className="w-full pt-10 sm:pt-12 border-t border-border-subtle bg-background-subtle/90 relative overflow-hidden theme-surface"
      style={{
        paddingBottom: "max(2.5rem, var(--safe-bottom))",
        paddingInlineStart: "max(1rem, var(--safe-left))",
        paddingInlineEnd: "max(1rem, var(--safe-right))",
      }}
    >
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-brand-neon/35 to-transparent" />

      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-lg sm:text-xl font-bold tracking-tighter text-foreground">
            Sourasish Samadder
          </h3>
          <p className="text-foreground-muted text-sm mt-1">
            Building the future, one project at a time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {FOOTER_SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-border-subtle bg-surface-solid text-foreground-muted hover:text-brand-neon hover:border-brand-neon/40 transition-colors theme-surface"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="container mx-auto mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border-subtle flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-foreground-subtle text-center sm:text-left">
        <p>© 2026 Sourasish Samadder</p>
        <p>Built with Next.js + React + Tailwind CSS + Framer Motion</p>
      </div>
    </footer>
  );
}

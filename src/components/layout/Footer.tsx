"use client";

import Link from "next/link";
import { ArrowUp, Camera, Mail } from "lucide-react";
import { NAV_ITEMS, SITE, SOCIAL_LINKS } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const ICONS = {
  github: <GitHubIcon className="w-[17px] h-[17px]" />,
  linkedin: <LinkedInIcon className="w-[17px] h-[17px]" />,
  instagram: <Camera size={17} />,
  email: <Mail size={17} />,
} as const;

export function Footer() {
  return (
    <footer
      className="no-print border-t border-card-border bg-surface theme-surface"
      style={{ paddingBottom: "max(2.5rem, var(--safe-bottom))" }}
    >
      <div className="portfolio-container pt-12 sm:pt-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-card-border">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="#home"
              className="inline-flex items-center gap-2.5 group"
            >
              <span className="font-display text-xl font-bold tracking-[-0.04em] text-text-primary">
                sourasish<span className="text-secondary">.</span>
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed max-w-sm">
              B.Tech Computer Science &amp; Engineering student building
              full-stack web applications, AI/ML explorations, and thoughtful
              developer tools.
            </p>
          </div>

          {/* Nav links */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-4">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#achievements"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Achievements
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-4">
              Connect
            </h3>
            <div className="flex items-center gap-2.5 flex-wrap">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === "email" ? undefined : "_blank"}
                  rel={social.id === "email" ? undefined : "noopener noreferrer"}
                  aria-label={social.label}
                  className="touch-target w-10 h-10 rounded-[10px] border border-card-border bg-surface-elevated flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors theme-surface"
                >
                  {ICONS[social.id]}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Crafted with Next.js,
            TypeScript &amp; Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

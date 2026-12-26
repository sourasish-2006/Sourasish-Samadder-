import Image from "next/image";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { LINKEDIN_PROFILE } from "@/data/linkedin";
import { SOCIAL_LINKS } from "@/data/site";
import { Card } from "./Card";
import { LinkedInIcon, GitHubIcon } from "./BrandIcons";

export function LinkedInCard() {
  const github = SOCIAL_LINKS.find((s) => s.id === "github")!;

  return (
    <Card spotlight className="mt-8 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b border-card-border">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-card-border bg-surface shrink-0">
            <Image
              src={LINKEDIN_PROFILE.avatarPath}
              alt={LINKEDIN_PROFILE.name}
              fill
              sizes="56px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-base font-bold text-text-primary truncate">
              {LINKEDIN_PROFILE.name}
            </h3>
            <p className="text-xs text-text-secondary line-clamp-2 mt-0.5 leading-snug">
              {LINKEDIN_PROFILE.headline}
            </p>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-lg bg-[#0a66c2]/10 text-[#0a66c2] dark:bg-[#0a66c2]/20 dark:text-[#60a5fa] flex items-center justify-center shrink-0"
        >
          <LinkedInIcon className="w-4 h-4" />
        </span>
      </div>

      <div className="space-y-2 text-xs text-text-secondary mb-4">
        <p className="flex items-center gap-2">
          <GraduationCap size={14} className="text-secondary shrink-0" />
          <span>
            {LINKEDIN_PROFILE.education} ({LINKEDIN_PROFILE.period})
          </span>
        </p>
        <p className="flex items-center gap-2">
          <MapPin size={14} className="text-text-muted shrink-0" />
          <span>{LINKEDIN_PROFILE.location}</span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a
          href={LINKEDIN_PROFILE.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Sourasish Samadder on LinkedIn"
          className="touch-target flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#0a66c2] text-white text-xs font-semibold hover:brightness-110 transition-all"
        >
          <LinkedInIcon className="w-3.5 h-3.5" />
          <span>Connect on LinkedIn</span>
          <ArrowUpRight size={14} />
        </a>
        <a
          href={github.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Sourasish Samadder on GitHub"
          className="touch-target inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-border-strong bg-surface-elevated text-text-primary text-xs font-semibold hover:border-secondary hover:text-secondary transition-colors"
        >
          <GitHubIcon className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </Card>
  );
}

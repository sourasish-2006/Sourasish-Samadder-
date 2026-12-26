"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Star,
  GitFork,
  MapPin,
  BookMarked,
  Users,
  Radio,
} from "lucide-react";
import type { GitHubSnapshot } from "@/lib/github";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#eab308",
  TypeScript: "#3b82f6",
  Python: "#10b981",
  CSS: "#8b5cf6",
  Java: "#f97316",
  "Jupyter Notebook": "#ec4899",
  HTML: "#ef4444",
};

interface GitHubShowcaseProps {
  data: GitHubSnapshot;
}

export function GitHubShowcase({ data }: GitHubShowcaseProps) {
  const { profile, repos, languages, source } = data;

  return (
    <section
      id="github"
      className="py-20 sm:py-24 lg:py-28 border-t border-card-border bg-surface/55 theme-surface"
    >
      <div className="portfolio-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 sm:mb-12">
          <SectionHeading
            index="07"
            eyebrow="GitHub Activity"
            title="Live code &"
            emphasis="repositories."
            description="Live snapshot cached server-side from the public GitHub API with graceful fallback when rate-limited."
            className="mb-0"
          />
          <Badge variant={source === "live" ? "success" : "neutral"} className="w-fit">
            <Radio size={12} />
            {source === "live" ? "Live GitHub Data" : "Cached Snapshot"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Profile Card */}
          <Card className="lg:col-span-4 p-6">
            <div className="flex items-center gap-4 mb-5">
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-card-border bg-surface shrink-0">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-text-primary truncate">
                  {profile.name}
                </h3>
                <p className="font-mono text-xs text-text-muted truncate">
                  @{profile.login}
                </p>
                {profile.location && (
                  <p className="inline-flex items-center gap-1 text-xs text-text-secondary mt-1">
                    <MapPin size={12} />
                    {profile.location}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="rounded-xl border border-card-border bg-surface p-3.5">
                <div className="flex items-center gap-1.5 text-text-muted text-[11px] mb-1">
                  <BookMarked size={13} />
                  <span>Public Repos</span>
                </div>
                <p className="text-xl font-bold font-mono text-text-primary">
                  {profile.publicRepos}
                </p>
              </div>
              <div className="rounded-xl border border-card-border bg-surface p-3.5">
                <div className="flex items-center gap-1.5 text-text-muted text-[11px] mb-1">
                  <Users size={13} />
                  <span>Followers</span>
                </div>
                <p className="text-xl font-bold font-mono text-text-primary">
                  {profile.followers}
                </p>
              </div>
            </div>

            {/* Language Distribution Bar */}
            {languages.length > 0 && (
              <div className="mb-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted mb-2.5">
                  Repository Languages
                </p>
                <div className="flex h-2 w-full rounded-full overflow-hidden bg-muted mb-3">
                  {languages.map((lang) => (
                    <div
                      key={lang.language}
                      title={`${lang.language}: ${lang.percentage}%`}
                      style={{
                        width: `${Math.max(lang.percentage, 3)}%`,
                        backgroundColor:
                          LANG_COLORS[lang.language] ?? "#64748b",
                      }}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
                  {languages.map((lang) => (
                    <span
                      key={lang.language}
                      className="inline-flex items-center gap-1.5 text-[11px] text-text-secondary"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor:
                            LANG_COLORS[lang.language] ?? "#64748b",
                        }}
                      />
                      <span>{lang.language}</span>
                      <span className="font-mono text-text-muted">
                        {lang.percentage}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Button
              href={profile.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              className="w-full"
            >
              Visit GitHub Profile
              <ExternalLink size={15} />
            </Button>
          </Card>

          {/* Repositories Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {repos.map((repo, idx) => (
              <motion.div
                key={repo.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <Card spotlight interactive className="h-full p-5 flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-text-primary hover:text-secondary transition-colors truncate"
                    >
                      {repo.name}
                    </a>
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.name} on GitHub`}
                      className="text-text-muted hover:text-text-primary shrink-0"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-4 flex-1 line-clamp-2">
                    {repo.description ||
                      "Explore source code and implementation details on GitHub."}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-card-border text-[11px] text-text-muted">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor:
                                LANG_COLORS[repo.language] ?? "#64748b",
                            }}
                          />
                          {repo.language}
                        </span>
                      )}
                      {repo.stars > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono">
                          <Star size={12} />
                          {repo.stars}
                        </span>
                      )}
                      {repo.forks > 0 && (
                        <span className="inline-flex items-center gap-1 font-mono">
                          <GitFork size={12} />
                          {repo.forks}
                        </span>
                      )}
                    </div>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-accent hover:underline"
                      >
                        Live ↗
                      </a>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

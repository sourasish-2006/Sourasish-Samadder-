"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ArrowRight,
  Sun,
  Moon,
  Monitor,
  Copy,
  Check,
  FileText,
  ExternalLink,
} from "lucide-react";
import { NAV_ITEMS, SITE, SOCIAL_LINKS } from "@/data/site";
import { useTheme } from "./ThemeProvider";

interface CommandItem {
  id: string;
  group: "Navigate" | "Appearance" | "Actions" | "Links";
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenResume,
}: CommandPaletteProps) {
  const { setPreference } = useTheme();
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const items = useMemo<CommandItem[]>(() => {
    const nav: CommandItem[] = [
      ...NAV_ITEMS.map((item) => ({
        id: `nav-${item.id}`,
        group: "Navigate" as const,
        label: item.label,
        hint: `#${item.id}`,
        icon: <ArrowRight size={15} />,
        run: () => {
          document
            .getElementById(item.id)
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      })),
      {
        id: "nav-achievements",
        group: "Navigate",
        label: "Achievements",
        hint: "#achievements",
        icon: <ArrowRight size={15} />,
        run: () => {
          document
            .getElementById("achievements")
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
      {
        id: "nav-github",
        group: "Navigate",
        label: "GitHub Showcase",
        hint: "#github",
        icon: <ArrowRight size={15} />,
        run: () => {
          document
            .getElementById("github")
            ?.scrollIntoView({ behavior: "smooth" });
          onClose();
        },
      },
    ];

    const appearance: CommandItem[] = [
      {
        id: "theme-light",
        group: "Appearance",
        label: "Switch to Light Mode",
        icon: <Sun size={15} />,
        run: () => {
          setPreference("light");
          onClose();
        },
      },
      {
        id: "theme-dark",
        group: "Appearance",
        label: "Switch to Dark Mode",
        icon: <Moon size={15} />,
        run: () => {
          setPreference("dark");
          onClose();
        },
      },
      {
        id: "theme-system",
        group: "Appearance",
        label: "Use System Theme (Auto)",
        icon: <Monitor size={15} />,
        run: () => {
          setPreference("system");
          onClose();
        },
      },
    ];

    const actions: CommandItem[] = [
      {
        id: "action-resume",
        group: "Actions",
        label: "Open Resume Summary",
        hint: "Print / PDF",
        icon: <FileText size={15} />,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: copied ? "Email Copied!" : "Copy Email Address",
        hint: SITE.email,
        icon: copied ? <Check size={15} /> : <Copy size={15} />,
        run: () => {
          navigator.clipboard?.writeText(SITE.email).catch(() => {});
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
    ];

    const links: CommandItem[] = SOCIAL_LINKS.filter(
      (s) => s.id !== "email"
    ).map((social) => ({
      id: `social-${social.id}`,
      group: "Links" as const,
      label: social.label,
      hint: social.handle,
      icon: <ExternalLink size={15} />,
      run: () => {
        window.open(social.href, "_blank", "noopener,noreferrer");
        onClose();
      },
    }));

    return [...nav, ...actions, ...appearance, ...links];
  }, [copied, onClose, onOpenResume, setPreference]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  const groups = ["Navigate", "Actions", "Appearance", "Links"] as const;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] flex items-start justify-center pt-[12vh] px-4 bg-black/50 backdrop-blur-sm"
          onClick={() => {
            setQuery("");
            onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface w-full max-w-lg rounded-2xl border border-card-border bg-surface-elevated shadow-[var(--shadow-hover)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-card-border">
              <Search size={17} className="text-text-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, switch theme, or open link..."
                className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
                aria-label="Search commands"
              />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-card-border bg-muted font-mono text-[10px] text-text-muted">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-text-muted">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((i) => i.group === group);
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                        {group}
                      </p>
                      <div className="space-y-0.5">
                        {groupItems.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={item.run}
                            className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm text-text-secondary hover:text-text-primary hover:bg-muted transition-colors cursor-pointer text-left"
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span className="text-text-muted shrink-0">
                                {item.icon}
                              </span>
                              <span className="truncate font-medium">
                                {item.label}
                              </span>
                            </span>
                            {item.hint && (
                              <span className="font-mono text-[11px] text-text-muted shrink-0 hidden sm:inline">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

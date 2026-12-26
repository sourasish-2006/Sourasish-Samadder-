"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { ThemeToggle, ThemeSegmentedControl } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/cn";

interface NavbarProps {
  onOpenCommand: () => void;
}

const DESKTOP_NAV = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Work", href: "#projects", id: "projects" },
  { label: "Journey", href: "#experience", id: "experience" },
  { label: "Education", href: "#education", id: "education" },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onOutside);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={navRef}
      style={{ paddingTop: "var(--safe-top)" }}
      className={cn(
        "no-print nav-surface fixed top-0 inset-x-0 z-50 border-b border-card-border transition-colors duration-300",
        scrolled || mobileOpen
          ? "bg-[var(--navbar-background)] backdrop-blur-xl"
          : "bg-background/75 backdrop-blur-sm"
      )}
    >
      <div className="portfolio-container flex items-center justify-between gap-4 h-16 sm:h-[68px]">
        {/* Left: Crisp Display Wordmark */}
        <Link
          href="#home"
          onClick={() => {
            setActiveId("home");
            setMobileOpen(false);
          }}
          aria-label={`${SITE.name} — Home`}
          className="inline-flex items-baseline gap-0.5 shrink-0 group"
        >
          <span className="font-display text-lg sm:text-xl font-bold tracking-[-0.04em] text-text-primary group-hover:text-secondary transition-colors">
            sourasish
          </span>
          <span className="font-display text-xl font-bold text-secondary">.</span>
          <span className="ml-1 font-mono text-[9px] text-text-muted align-top hidden sm:inline">
            ®
          </span>
        </Link>

        {/* Center: Editorial Monospace Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {DESKTOP_NAV.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "relative font-mono text-[12px] tracking-[0.04em] transition-colors py-1 whitespace-nowrap",
                  isActive
                    ? "text-text-primary font-semibold"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-secondary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Utility Controls + LET'S TALK ↗ */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command palette"
            title="Quick search (Ctrl + K)"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-[10px] border border-card-border bg-surface-elevated/70 font-mono text-[11px] text-text-muted hover:text-text-primary hover:border-border-strong transition-colors cursor-pointer"
          >
            <Search size={13} />
            <span className="hidden xl:inline">⌘K</span>
          </button>

          <ThemeToggle />

          <Link
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-text-primary hover:text-secondary transition-colors pl-2 py-1 border-l border-card-border whitespace-nowrap"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={14} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            className="touch-target lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[10px] border border-card-border bg-surface-elevated/80 text-text-primary hover:border-border-strong transition-colors cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="nav-surface lg:hidden overflow-hidden border-t border-card-border bg-background/95 backdrop-blur-xl"
          >
            <div className="portfolio-container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "touch-target flex items-center justify-between px-3 py-3 border-b border-card-border/70 text-sm transition-colors",
                      isActive
                        ? "text-secondary font-semibold"
                        : "text-text-secondary hover:text-text-primary"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-text-muted">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-base tracking-tight">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight size={15} className="text-text-muted" />
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="touch-target mt-3 flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-card-border bg-surface-elevated font-mono text-xs text-text-secondary hover:text-text-primary cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Search size={14} />
                  Command Palette
                </span>
                <span className="text-text-muted">Ctrl + K</span>
              </button>

              <div className="mt-3 pt-3 border-t border-card-border">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted mb-2">
                  Appearance
                </p>
                <ThemeSegmentedControl />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

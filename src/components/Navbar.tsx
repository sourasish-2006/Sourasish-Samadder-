"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import { Menu, X, Sun, Moon, Monitor } from "lucide-react";
import { useTheme, type ThemePreference } from "./ThemeProvider";

const NAV_LINKS = [
  { name: "Home", href: "#home", id: "home" },
  { name: "About", href: "#about", id: "about" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const THEME_OPTIONS: { value: ThemePreference; label: string; icon: React.ReactNode }[] = [
  { value: "system", label: "Auto", icon: <Monitor size={15} /> },
  { value: "light", label: "Light", icon: <Sun size={15} /> },
  { value: "dark", label: "Dark", icon: <Moon size={15} /> },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const { isDark, preference, isSystem, toggleTheme, setPreference, resetToSystem } =
    useTheme();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const navRef = useRef<HTMLElement>(null);

  // Sync active nav link as user scrolls through sections
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const matched = NAV_LINKS.find((l) => l.id === visible[0].target.id);
          if (matched) setActiveSection(matched.name);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape key or clicking outside nav
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (mobileMenuOpen) {
      setHidden(false);
    } else if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 40);
  });

  const themeToggleLabel = isDark
    ? "Switch to light mode"
    : "Switch to dark mode";

  return (
    <motion.nav
      ref={navRef}
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      style={{
        paddingTop: "var(--safe-top)",
      }}
      className={`fixed top-0 inset-x-0 w-full z-50 theme-surface ${
        scrolled || mobileMenuOpen
          ? "nav-surface bg-[var(--nav-bg)] backdrop-blur-md border-b border-border-subtle shadow-[var(--shadow-nav)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div
        className={`container mx-auto flex items-center justify-between gap-3 sm:gap-4 transition-[padding] duration-300 ${
          scrolled || mobileMenuOpen ? "py-3 sm:py-3.5" : "py-4 sm:py-5"
        }`}
        style={{
          paddingInlineStart: "max(1rem, var(--safe-left))",
          paddingInlineEnd: "max(1rem, var(--safe-right))",
        }}
      >
        <Link
          href="#home"
          onClick={() => {
            setActiveSection("Home");
            setMobileMenuOpen(false);
          }}
          className="text-lg sm:text-xl font-bold tracking-tighter text-foreground hover:text-brand-neon transition-colors duration-300 shrink-0 py-1"
          aria-label="Sourasish Samadder Home"
        >
          S.S
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-6">
          {/* Desktop & Tablet Nav */}
          <div className="hidden md:flex items-center gap-4 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.name)}
                className={`relative text-sm font-medium transition-colors whitespace-nowrap py-1 ${
                  activeSection === link.name
                    ? "text-foreground"
                    : "text-foreground-muted hover:text-foreground"
                }`}
              >
                {link.name}
                {activeSection === link.name && (
                  <motion.div
                    layoutId="activeSection"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-brand-neon rounded-full"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Theme Controls (desktop: instant toggle + Auto reset when overridden) */}
          <div className="flex items-center gap-1">
            {!isSystem && (
              <button
                onClick={resetToSystem}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 h-8 rounded-full text-[11px] font-medium text-foreground-muted hover:text-brand-neon bg-surface-chip hover:bg-brand-neon/10 border border-border-subtle hover:border-brand-neon/30 transition-all cursor-pointer"
                aria-label="Follow operating system theme automatically"
                title="Reset to automatic OS theme"
              >
                <Monitor size={13} />
                <span>Auto</span>
              </button>
            )}

            <button
              onClick={toggleTheme}
              className="touch-target w-10 h-10 flex items-center justify-center rounded-full text-foreground-muted hover:text-brand-neon hover:bg-surface-chip border border-transparent hover:border-border-subtle transition-all cursor-pointer"
              aria-label={`${themeToggleLabel}${isSystem ? " (currently following system)" : ""}`}
              title={`${themeToggleLabel}${isSystem ? " • Following OS theme" : ""}`}
              aria-pressed={!isSystem}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "sun" : "moon"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  {isDark ? <Sun size={19} /> : <Moon size={19} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>

          {/* Mobile Nav Toggle */}
          <button
            className="touch-target md:hidden w-10 h-10 flex items-center justify-center rounded-full text-foreground hover:bg-surface-chip border border-border-subtle transition-colors cursor-pointer"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="nav-surface overflow-hidden md:hidden border-b border-border-subtle bg-[var(--nav-bg)] backdrop-blur-xl shadow-lg"
          >
            <div
              className="container mx-auto py-3 flex flex-col gap-1"
              style={{
                paddingInlineStart: "max(1rem, var(--safe-left))",
                paddingInlineEnd: "max(1rem, var(--safe-right))",
              }}
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.name;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setActiveSection(link.name);
                      setMobileMenuOpen(false);
                    }}
                    className={`touch-target flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? "bg-brand-neon/10 text-brand-neon border border-brand-neon/25"
                        : "text-foreground-muted hover:text-foreground hover:bg-surface-chip border border-transparent"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-neon" />
                    )}
                  </Link>
                );
              })}

              {/* 3-Way Theme Selector for Touch Devices */}
              <div className="mt-2 pt-3 border-t border-border-subtle">
                <span className="block px-1 mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground-subtle">
                  Appearance
                </span>
                <div
                  role="group"
                  aria-label="Theme preference"
                  className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-surface-chip border border-border-subtle"
                >
                  {THEME_OPTIONS.map((opt) => {
                    const selected = preference === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setPreference(opt.value)}
                        aria-pressed={selected}
                        className={`touch-target flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          selected
                            ? "bg-surface-solid text-brand-neon border border-border-strong shadow-xs"
                            : "text-foreground-muted hover:text-foreground border border-transparent"
                        }`}
                      >
                        {opt.icon}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

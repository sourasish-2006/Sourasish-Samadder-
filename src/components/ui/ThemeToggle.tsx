"use client";

import { useState, useRef, useEffect } from "react";
import { Sun, Moon, Monitor, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  useTheme,
  type ThemePreference,
} from "@/components/layout/ThemeProvider";
import { cn } from "@/lib/cn";

const OPTIONS: {
  value: ThemePreference;
  label: string;
  description: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "light",
    label: "Light",
    description: "Clean porcelain interface",
    icon: <Sun size={15} />,
  },
  {
    value: "dark",
    label: "Dark",
    description: "OLED obsidian interface",
    icon: <Moon size={15} />,
  },
  {
    value: "system",
    label: "System",
    description: "Matches device setting",
    icon: <Monitor size={15} />,
  },
];

export function ThemeToggle() {
  const { preference, theme, setPreference } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const currentIcon =
    theme === "dark" ? <Moon size={17} /> : <Sun size={17} />;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change theme (currently ${preference === "system" ? `System / ${theme}` : preference})`}
        title={`Theme: ${preference === "system" ? `System (${theme})` : preference}`}
        className="touch-target inline-flex items-center justify-center w-9 h-9 rounded-[10px] border border-card-border bg-surface-elevated/80 text-text-secondary hover:text-text-primary hover:border-border-strong transition-all cursor-pointer theme-surface"
      >
        {currentIcon}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Theme mode"
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface absolute right-0 mt-2 w-52 rounded-2xl border border-card-border bg-card backdrop-blur-xl shadow-[var(--shadow-hover)] p-1.5 z-50"
          >
            {OPTIONS.map((opt) => {
              const selected = preference === opt.value;
              return (
                <button
                  key={opt.value}
                  role="menuitemradio"
                  aria-checked={selected}
                  type="button"
                  onClick={() => {
                    setPreference(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer",
                    selected
                      ? "bg-[var(--secondary-soft)] text-text-primary"
                      : "text-text-secondary hover:bg-muted hover:text-text-primary"
                  )}
                >
                  <span
                    className={cn(
                      "shrink-0",
                      selected ? "text-secondary" : "text-text-muted"
                    )}
                  >
                    {opt.icon}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-xs font-semibold">
                      {opt.label}
                    </span>
                    <span className="block text-[11px] text-text-muted truncate">
                      {opt.description}
                    </span>
                  </span>
                  {selected && (
                    <Check size={14} className="text-secondary shrink-0" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ThemeSegmentedControl() {
  const { preference, setPreference } = useTheme();
  return (
    <div
      role="group"
      aria-label="Theme mode"
      className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-muted border border-card-border"
    >
      {OPTIONS.map((opt) => {
        const selected = preference === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setPreference(opt.value)}
            aria-pressed={selected}
            className={cn(
              "touch-target flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer",
              selected
                ? "bg-surface-elevated text-text-primary border border-border-strong shadow-xs"
                : "text-text-secondary hover:text-text-primary border border-transparent"
            )}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

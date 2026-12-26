"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { MotionConfig } from "framer-motion";

export type Theme = "dark" | "light";
export type ThemePreference = "system" | "dark" | "light";

const STORAGE_KEY = "theme";
const LIGHT_CHROME = "#f4f1ea";
const DARK_CHROME = "#0c0c0b";

interface ThemeContextValue {
  theme: Theme;
  preference: ThemePreference;
  isDark: boolean;
  isSystem: boolean;
  setPreference: (preference: ThemePreference) => void;
  toggleTheme: () => void;
  resetToSystem: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  preference: "system",
  isDark: true,
  isSystem: true,
  setPreference: () => {},
  toggleTheme: () => {},
  resetToSystem: () => {},
});

function getSystemTheme(): Theme {
  if (typeof window === "undefined" || !window.matchMedia) return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "light" || raw === "dark" || raw === "system") return raw;
  } catch {
    // Ignore restricted storage environments
  }
  return "system";
}

function writeStoredPreference(preference: ThemePreference) {
  try {
    if (preference === "system") {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, preference);
    }
  } catch {
    // Ignore restricted storage environments
  }
}

function updateThemeColorMeta(theme: Theme) {
  if (typeof document === "undefined") return;
  const color = theme === "dark" ? DARK_CHROME : LIGHT_CHROME;
  let meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"][data-dynamic-theme="true"]'
  );
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.setAttribute("data-dynamic-theme", "true");
    document.head.appendChild(meta);
  }
  meta.content = color;
}

function applyResolvedTheme(theme: Theme, preference: ThemePreference) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-theme-preference", preference);
  root.classList.remove("light", "dark");
  root.classList.add(theme);
  root.style.colorScheme = theme;
  updateThemeColorMeta(theme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [theme, setThemeState] = useState<Theme>("dark");
  const preferenceRef = useRef<ThemePreference>("system");

  useEffect(() => {
    preferenceRef.current = preference;
  }, [preference]);

  useEffect(() => {
    const initialPref = readStoredPreference();
    const initialTheme: Theme =
      initialPref === "system" ? getSystemTheme() : initialPref;

    preferenceRef.current = initialPref;
    applyResolvedTheme(initialTheme, initialPref);

    const frame = requestAnimationFrame(() => {
      setPreferenceState(initialPref);
      setThemeState(initialTheme);
    });

    const mediaQuery = window.matchMedia
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

    const onSystemChange = (event: MediaQueryListEvent) => {
      if (preferenceRef.current !== "system") return;
      const next: Theme = event.matches ? "dark" : "light";
      applyResolvedTheme(next, "system");
      setThemeState(next);
    };

    if (mediaQuery) {
      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", onSystemChange);
      } else if (typeof mediaQuery.addListener === "function") {
        mediaQuery.addListener(onSystemChange);
      }
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const nextPref: ThemePreference =
        event.newValue === "light" || event.newValue === "dark"
          ? event.newValue
          : "system";
      const nextTheme: Theme =
        nextPref === "system" ? getSystemTheme() : nextPref;
      preferenceRef.current = nextPref;
      applyResolvedTheme(nextTheme, nextPref);
      setPreferenceState(nextPref);
      setThemeState(nextTheme);
    };

    window.addEventListener("storage", onStorage);

    return () => {
      cancelAnimationFrame(frame);
      if (mediaQuery) {
        if (typeof mediaQuery.removeEventListener === "function") {
          mediaQuery.removeEventListener("change", onSystemChange);
        } else if (typeof mediaQuery.removeListener === "function") {
          mediaQuery.removeListener(onSystemChange);
        }
      }
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setPreference = useCallback((nextPref: ThemePreference) => {
    const resolved: Theme = nextPref === "system" ? getSystemTheme() : nextPref;
    preferenceRef.current = nextPref;
    writeStoredPreference(nextPref);
    applyResolvedTheme(resolved, nextPref);
    setPreferenceState(nextPref);
    setThemeState(resolved);
  }, []);

  const toggleTheme = useCallback(() => {
    setPreference(theme === "dark" ? "light" : "dark");
  }, [theme, setPreference]);

  const resetToSystem = useCallback(() => {
    setPreference("system");
  }, [setPreference]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      preference,
      isDark: theme === "dark",
      isSystem: preference === "system",
      setPreference,
      toggleTheme,
      resetToSystem,
    }),
    [theme, preference, setPreference, toggleTheme, resetToSystem]
  );

  return (
    <ThemeContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

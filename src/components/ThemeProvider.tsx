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
const LIGHT_CHROME = "#f8fafc";
const DARK_CHROME = "#070a12";

interface ThemeContextValue {
  /** The resolved active visual theme currently applied to the page */
  theme: Theme;
  /** The user's preference: 'system' follows OS, 'light'/'dark' are manual overrides */
  preference: ThemePreference;
  isDark: boolean;
  isSystem: boolean;
  setPreference: (preference: ThemePreference) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  resetToSystem: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  preference: "system",
  isDark: true,
  isSystem: true,
  setPreference: () => {},
  setTheme: () => {},
  toggleTheme: () => {},
  resetToSystem: () => {},
});

function getSystemTheme(): Theme {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "dark";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "light" || raw === "dark" || raw === "system") {
      return raw;
    }
  } catch {
    // Ignore storage access errors (private browsing / sandboxed iframes)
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
    // Ignore storage access errors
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

  // Initial sync with pre-hydration inline script + real-time OS & cross-tab listeners
  useEffect(() => {
    const initialPreference = readStoredPreference();
    const initialTheme: Theme =
      initialPreference === "system" ? getSystemTheme() : initialPreference;

    preferenceRef.current = initialPreference;
    applyResolvedTheme(initialTheme, initialPreference);

    const frame = requestAnimationFrame(() => {
      setPreferenceState(initialPreference);
      setThemeState(initialTheme);
    });

    // 1. Real-time OS appearance listener (only updates when preference is 'system')
    const mediaQuery = window.matchMedia
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (preferenceRef.current !== "system") return;
      const nextTheme: Theme = event.matches ? "dark" : "light";
      applyResolvedTheme(nextTheme, "system");
      setThemeState(nextTheme);
    };

    if (mediaQuery) {
      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", handleSystemChange);
      } else if (typeof mediaQuery.addListener === "function") {
        // Legacy Safari < 14 fallback
        mediaQuery.addListener(handleSystemChange);
      }
    }

    // 2. Cross-tab localStorage sync
    const handleStorageChange = (event: StorageEvent) => {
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

    window.addEventListener("storage", handleStorageChange);

    return () => {
      cancelAnimationFrame(frame);
      if (mediaQuery) {
        if (typeof mediaQuery.removeEventListener === "function") {
          mediaQuery.removeEventListener("change", handleSystemChange);
        } else if (typeof mediaQuery.removeListener === "function") {
          mediaQuery.removeListener(handleSystemChange);
        }
      }
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const setPreference = useCallback((nextPref: ThemePreference) => {
    const resolved: Theme =
      nextPref === "system" ? getSystemTheme() : nextPref;
    preferenceRef.current = nextPref;
    writeStoredPreference(nextPref);
    applyResolvedTheme(resolved, nextPref);
    setPreferenceState(nextPref);
    setThemeState(resolved);
  }, []);

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      setPreference(nextTheme);
    },
    [setPreference]
  );

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    setPreference(nextTheme);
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
      setTheme,
      toggleTheme,
      resetToSystem,
    }),
    [theme, preference, setPreference, setTheme, toggleTheme, resetToSystem]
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

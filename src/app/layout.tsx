import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#070a12" },
  ],
};

export const metadata: Metadata = {
  title: "Sourasish Samadder | Developer & Computer Science Engineer",
  description:
    "B.Tech CSE Student (2024–2028), Developer, AI/ML Enthusiast, Problem Solver. Building digital experiences that matter.",
  openGraph: {
    title: "Sourasish Samadder | Portfolio",
    description: "Building digital experiences that matter.",
    type: "website",
  },
};

/**
 * Pre-hydration theme resolver.
 * Priority:
 * 1. Saved manual theme ('light' | 'dark') in localStorage
 * 2. Operating system preference via prefers-color-scheme
 * 3. Default fallback ('dark')
 */
const themeInitScript = `
(function() {
  try {
    var stored = null;
    try { stored = localStorage.getItem('theme'); } catch (e) {}
    var hasManual = stored === 'light' || stored === 'dark';
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    var osTheme = prefersDark ? 'dark' : (prefersLight ? 'light' : 'dark');
    var theme = hasManual ? stored : osTheme;
    var pref = hasManual ? stored : 'system';
    var root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-theme-preference', pref);
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
    var meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.setAttribute('data-dynamic-theme', 'true');
    meta.content = theme === 'dark' ? '#070a12' : '#f8fafc';
    document.head.appendChild(meta);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brand-neon selection:text-[var(--accent-on-primary)]">
        <ThemeProvider>
          <AnimatedBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

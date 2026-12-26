import type { Metadata, Viewport } from "next";
import {
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { SITE, SOCIAL_LINKS } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.seoTitle,
  description: SITE.seoDescription,
  keywords: [
    "Sourasish Samadder",
    "Full-Stack Developer",
    "AI & Machine Learning",
    "Computer Science Engineer",
    "Next.js Portfolio",
    "Kazi Nazrul University",
    "Python Developer",
    "React Developer",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE.seoTitle,
    description: SITE.seoDescription,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.seoTitle,
    description: SITE.seoDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: "Full-Stack Developer & Computer Science Engineering Student",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Kazi Nazrul University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Asansol",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
  sameAs: SOCIAL_LINKS.filter((s) => s.id !== "email").map((s) => s.href),
  knowsAbout: [
    "Full-Stack Web Development",
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
    "Next.js",
    "React",
    "Python",
    "TypeScript",
  ],
};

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
    meta.content = theme === 'dark' ? '#0c0c0b' : '#f4f1ea';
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-text-primary">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

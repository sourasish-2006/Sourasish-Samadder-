import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sourasish Samadder | Developer & Computer Science Engineer",
  description: "BTech CSE Student, Developer, AI/ML Enthusiast, Problem Solver. Building digital experiences that matter.",
  openGraph: {
    title: "Sourasish Samadder | Portfolio",
    description: "Building digital experiences that matter.",
    type: "website",
  }
};

import { AnimatedBackground } from "@/components/AnimatedBackground";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-brand-neon selection:text-black">
        <AnimatedBackground />
        {children}
      </body>
    </html>
  );
}

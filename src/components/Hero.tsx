"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const MagneticButton = ({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const mouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (
      !ref.current ||
      (typeof window !== "undefined" &&
        window.matchMedia("(pointer: coarse)").matches)
    ) {
      return;
    }
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x, y });
  };

  const mouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={mouseMove}
      onMouseLeave={mouseLeave}
      onClick={onClick}
      animate={{ x: position.x * 0.16, y: position.y * 0.16 }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="min-h-screen-dvh hero-landscape relative flex items-center justify-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-24 lg:pb-16"
    >
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full blur-[64px] md:blur-[120px]"
          style={{ backgroundColor: "var(--orb-neon)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full blur-[64px] md:blur-[120px]"
          style={{ backgroundColor: "var(--orb-purple)" }}
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="container mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center z-10"
      >
        {/* Text Content */}
        <div className="flex flex-col space-y-5 sm:space-y-6 text-center lg:text-left items-center lg:items-start order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-neon/10 border border-brand-neon/25 text-brand-neon tracking-[0.18em] uppercase text-xs font-semibold">
              Sourasish Samadder
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="text-[clamp(2.15rem,5.6vw,4.6rem)] font-extrabold tracking-tighter leading-[1.06] text-foreground max-w-[16ch] sm:max-w-none"
          >
            I BUILD DIGITAL{" "}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground/80 to-brand-purple dark:from-foreground dark:via-foreground/85 dark:to-foreground/45">
              EXPERIENCES THAT MATTER.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-3 max-w-lg text-sm sm:text-base lg:text-lg text-foreground-muted leading-relaxed"
          >
            <p className="font-medium text-foreground/85">
              B.Tech CSE Student (2024–2028) • Developer • AI/ML Enthusiast • Problem Solver
            </p>
            <p>
              Computer Science student passionate about building intelligent systems, immersive web experiences, and technology-driven solutions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2 sm:pt-4 w-full sm:w-auto"
          >
            <MagneticButton
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="relative z-10 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-brand-neon to-brand-purple text-[var(--brand-on-primary)] font-bold text-sm sm:text-base tracking-wide shadow-[0_10px_28px_-8px_var(--brand-glow)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              VIEW MY WORK <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-surface-solid border border-border-strong text-foreground font-semibold text-sm sm:text-base hover:border-brand-neon/50 hover:text-brand-neon shadow-[var(--card-shadow)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer theme-surface"
            >
              LET&apos;S CONNECT
            </MagneticButton>
          </motion.div>
        </div>

        {/* Visual Content / Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative w-full aspect-square max-w-[230px] sm:max-w-[300px] md:max-w-[340px] lg:max-w-[400px] xl:max-w-[430px] mx-auto order-1 lg:order-2"
        >
          {/* Decorative rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-foreground/20 dark:border-foreground/20"
          />
          <div className="absolute inset-3 sm:inset-4 rounded-full border border-brand-neon/35 p-1.5 sm:p-2 shadow-[0_18px_50px_-18px_var(--brand-glow)] theme-surface">
            <div className="w-full h-full rounded-full bg-[var(--avatar-ring-bg)] overflow-hidden relative flex items-center justify-center">
              <Image
                src="/profile.jpeg"
                alt="Sourasish Samadder"
                fill
                priority
                sizes="(max-width: 640px) 230px, (max-width: 1024px) 340px, 430px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-brand-neon/15 to-transparent mix-blend-overlay pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator (hidden on short viewports / very small mobile to prevent overlap) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="hidden sm:flex [@media(max-height:700px)]:hidden absolute bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 flex-col items-center pointer-events-none"
      >
        <span className="text-[10px] tracking-[0.22em] uppercase text-foreground-subtle mb-2">
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-border-strong relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 w-full h-1/2 bg-brand-neon"
          />
        </div>
      </motion.div>
    </section>
  );
}

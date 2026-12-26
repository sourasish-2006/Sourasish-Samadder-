"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const WORDMARK_LETTERS = [
  { char: "s", accent: false, tall: false },
  { char: "o", accent: true, tall: false },
  { char: "u", accent: false, tall: false },
  { char: "r", accent: false, tall: false },
  { char: "a", accent: false, tall: true },
  { char: "s", accent: false, tall: false },
  { char: "i", accent: true, tall: false },
  { char: "s", accent: false, tall: false },
  { char: "h", accent: false, tall: true },
];

const MARQUEE_ITEMS = [
  "Next.js",
  "React",
  "TypeScript",
  "Python",
  "Flask",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Machine Learning",
  "Data Science",
  "Tailwind CSS",
  "SQL",
  "Git & GitHub",
];

function LiveClock() {
  const [time, setTime] = useState<string>("--:-- IST");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(`${fmt.format(new Date())} IST`);
    const frame = requestAnimationFrame(update);
    const id = setInterval(update, 15000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(id);
    };
  }, []);

  return (
    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-text-secondary tabular-nums">
      Asansol, India · {time}
    </span>
  );
}

function SparkMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      className="w-8 h-8 sm:w-10 sm:h-10 text-secondary shrink-0 spin-slow"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    >
      <line x1="20" y1="3" x2="20" y2="37" />
      <line x1="3" y1="20" x2="37" y2="20" />
      <line x1="7.9" y1="7.9" x2="32.1" y2="32.1" />
      <line x1="32.1" y1="7.9" x2="7.9" y2="32.1" />
    </svg>
  );
}

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const arcY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const arcScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const github = SOCIAL_LINKS.find((s) => s.id === "github")!;
  const linkedin = SOCIAL_LINKS.find((s) => s.id === "linkedin")!;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      prefersReducedMotion ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  return (
    <>
      <section
        id="home"
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        className="min-h-screen-dvh hero-landscape relative flex flex-col justify-between overflow-hidden pt-16 sm:pt-[68px] bg-background"
      >
        {/* Architectural hairline grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-grid-pattern pointer-events-none"
        />

        {/* Subtle warm ambient radial wash */}
        <div
          aria-hidden="true"
          className="absolute top-[12%] left-[38%] w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] -translate-x-1/2 rounded-full blur-[110px] pointer-events-none"
          style={{ backgroundColor: "var(--orb-a)" }}
        />

        {/* Oversized concentric geometric arcs reacting to scroll & pointer */}
        <motion.svg
          aria-hidden="true"
          style={{
            y: prefersReducedMotion ? 0 : arcY,
            scale: prefersReducedMotion ? 1 : arcScale,
            x: prefersReducedMotion ? 0 : pointer.x * -24,
          }}
          viewBox="0 0 800 800"
          className="absolute -right-[28%] sm:-right-[18%] lg:-right-[10%] bottom-[-24%] sm:-bottom-[30%] w-[560px] sm:w-[760px] lg:w-[920px] h-auto pointer-events-none"
          fill="none"
        >
          <circle
            cx="400"
            cy="400"
            r="340"
            stroke="var(--arc-stroke)"
            strokeWidth="52"
          />
          <circle
            cx="400"
            cy="400"
            r="240"
            stroke="var(--arc-stroke)"
            strokeWidth="38"
          />
          <circle
            cx="400"
            cy="400"
            r="150"
            stroke="var(--arc-stroke)"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />
        </motion.svg>

        {/* Top Editorial Telemetry Bar */}
        <div className="relative z-10 border-b border-card-border">
          <div className="portfolio-container py-3.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-text-muted">
              Portfolio / 2026
            </span>
            <span className="hidden md:inline font-mono text-[11px] tracking-[0.16em] uppercase text-text-secondary">
              Building at the intersection of web &amp; intelligence.
            </span>
            <LiveClock />
          </div>
        </div>

        {/* Main Center Composition */}
        <div className="portfolio-container relative z-10 flex-1 flex flex-col justify-center py-10 sm:py-14 lg:py-16">
          {/* Eyebrow Status */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-wrap items-center gap-2.5 mb-5 sm:mb-7"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-60" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-text-secondary">
              Sourasish Samadder — Software Engineer / Full-Stack &amp; AI Builder
            </span>
          </motion.div>

          {/* Monumental Interactive Display Wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-start gap-2 sm:gap-4 select-none"
          >
            <h1
              className="font-display font-bold leading-[0.82] tracking-[-0.06em] text-[clamp(3rem,13.6vw,11.6rem)] flex items-baseline whitespace-nowrap"
              aria-label="Sourasish Samadder"
            >
              {WORDMARK_LETTERS.map((letter, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <motion.span
                    key={`${letter.char}-${idx}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: isHovered ? -10 : 0,
                          }
                    }
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className={`inline-block transition-colors duration-200 cursor-default ${
                      letter.accent || isHovered
                        ? "text-secondary"
                        : "text-text-primary"
                    } ${letter.tall ? "scale-y-[1.06] origin-bottom" : ""}`}
                  >
                    {letter.char}
                  </motion.span>
                );
              })}
            </h1>

            {/* Vertical discipline index tag */}
            <span
              aria-hidden="true"
              className="hidden sm:inline-block font-mono text-[11px] font-semibold tracking-[0.28em] uppercase text-text-muted pt-3 sm:pt-5 [writing-mode:vertical-rl]"
            >
              CSE / DEV
            </span>
          </motion.div>

          {/* Editorial Split Statement & Actions */}
          <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            {/* Left: Compact Action Pills + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="lg:col-span-5 flex flex-col gap-5 order-2 lg:order-1"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="#projects"
                  className="touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-[var(--primary-foreground)] font-mono text-xs font-semibold tracking-[0.08em] uppercase hover:bg-secondary hover:text-white transition-colors"
                >
                  <span>View Work</span>
                  <ArrowUpRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="touch-target inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-strong bg-surface-elevated/80 text-text-primary font-mono text-xs font-semibold tracking-[0.08em] uppercase hover:border-secondary hover:text-secondary transition-colors cursor-pointer"
                >
                  <FileText size={14} />
                  <span>Resume</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-text-muted">
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-text-primary transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>GITHUB</span>
                </a>
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-text-primary transition-colors"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                  <span>LINKEDIN</span>
                </a>
                <span className="text-text-muted/80">
                  KNU · B.TECH CSE 24–28
                </span>
              </div>
            </motion.div>

            {/* Right: Rotating Spark + Editorial Italic Serif Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="lg:col-span-7 flex items-start gap-4 sm:gap-5 order-1 lg:order-2 lg:justify-end"
            >
              <SparkMark />
              <p className="font-display text-[clamp(1.5rem,3.3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.028em] text-text-primary max-w-xl">
                I build software that turns{" "}
                <span className="font-editorial italic font-normal text-secondary text-[1.14em]">
                  ambitious
                </span>{" "}
                ideas into intelligent systems.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Editorial Telemetry Strip */}
        <div className="relative z-10 border-t border-card-border">
          <div className="portfolio-container py-4 flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-text-muted">
              01 / The Story
            </span>

            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-text-secondary hover:text-text-primary transition-colors"
            >
              <span className="hidden sm:inline">Scroll to explore</span>
              <span className="w-8 h-8 rounded-full border border-border-strong flex items-center justify-center group-hover:border-secondary group-hover:text-secondary transition-colors">
                <ArrowDown size={13} className="group-hover:translate-y-0.5 transition-transform" />
              </span>
            </a>

            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-text-secondary">
              <span className="hidden sm:inline">Open to interesting problems</span>
              <span className="w-2 h-2 rounded-full bg-secondary" />
            </span>
          </div>
        </div>
      </section>

      {/* Kinetic Editorial Technology Marquee */}
      <div
        aria-label="Core technologies"
        className="marquee-wrapper border-y border-card-border bg-surface/80 overflow-hidden py-3.5 select-none"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-6 px-6 font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-text-secondary whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-secondary/70" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

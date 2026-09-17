"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

// Magnetic Button component extracted to avoid re-creation on render
const MagneticButton = ({ children, className, onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const mouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current!.getBoundingClientRect();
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
      animate={{ x: position.x * 0.2, y: position.y * 0.2 }}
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

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-neon/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-purple/20 rounded-full blur-[128px]" />
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10"
      >
        {/* Text Content */}
        <div className="flex flex-col space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="text-brand-neon tracking-widest uppercase text-sm font-semibold">
              Sourasish Samadder
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.1]"
          >
            I BUILD DIGITAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/40">
              EXPERIENCES THAT MATTER.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-foreground/70 max-w-lg"
          >
            BTech CSE Student • Developer • AI/ML Enthusiast • Problem Solver
            <br /><br />
            Computer Science student passionate about building intelligent systems, immersive web experiences and technology-driven solutions.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <MagneticButton 
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="relative z-10 px-8 py-4 rounded-full bg-linear-to-r from-brand-neon to-brand-purple text-background font-bold tracking-wide hover:scale-105 transition-transform flex items-center gap-2"
            >
              VIEW MY WORK <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton 
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 border border-foreground/10 hover:border-foreground/30 rounded-full flex items-center gap-2 transition-colors"
            >
              LET&apos;S CONNECT
            </MagneticButton>
          </motion.div>
        </div>

        {/* Visual Content / Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full aspect-square max-w-md mx-auto"
        >
          {/* Decorative frame */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-dashed border-foreground/20"
          />
          <div className="absolute inset-4 rounded-full border border-brand-neon/30 p-2">
            <div className="w-full h-full rounded-full bg-linear-to-br from-[#111] to-[#222] overflow-hidden relative flex items-center justify-center">
              <Image
                src="/profile.jpeg"
                alt="Sourasish Samadder"
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-br from-brand-neon/20 to-transparent mix-blend-overlay" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-foreground/40 mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-foreground/10 relative overflow-hidden">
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


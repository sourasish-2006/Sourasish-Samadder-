"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}

export function GlassCard({
  children,
  className = "",
  tilt = true,
}: GlassCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [tiltStyle, setTiltStyle] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPosition({ x, y });

    if (tilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      setTiltStyle({ x: rotateX, y: rotateY });
    }
  };

  const handleMouseEnter = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }
    setIsFocused(true);
  };

  const handleMouseLeave = () => {
    setIsFocused(false);
    if (tilt) {
      setTiltStyle({ x: 0, y: 0 });
    }
  };

  return (
    <motion.div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={tilt ? { rotateX: tiltStyle.x, rotateY: tiltStyle.y } : {}}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={`glass-surface relative overflow-hidden rounded-2xl border border-border-subtle bg-surface backdrop-blur-md md:backdrop-blur-xl shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] theme-surface ${className}`}
      style={{
        transformStyle: tilt ? "preserve-3d" : undefined,
      }}
    >
      {/* Spotlight Hover Effect */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: isFocused ? 1 : 0,
          background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, color-mix(in srgb, var(--brand-neon) 14%, transparent), transparent 42%)`,
        }}
      />

      {/* Inner Content */}
      <div
        className="relative z-10 w-full h-full"
        style={{ transform: tilt ? "translateZ(16px)" : undefined }}
      >
        {children}
      </div>
    </motion.div>
  );
}

"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}

export function GlassCard({ children, className = "", tilt = true }: GlassCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [tiltStyle, setTiltStyle] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;

    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPosition({ x, y });

    if (tilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      // Max rotation of 5 degrees
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      setTiltStyle({ x: rotateX, y: rotateY });
    }
  };

  const handleMouseEnter = () => {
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
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl border border-foreground/10 bg-background/40 backdrop-blur-xl shadow-lg transition-colors ${className}`}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {/* Spotlight Hover Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0"
        style={{
          opacity: isFocused ? 1 : 0,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, color-mix(in srgb, var(--brand-neon) 15%, transparent), transparent 40%)`,
        }}
      />
      
      {/* Inner Content with 3D translation for depth */}
      <div className="relative z-10 w-full h-full" style={{ transform: tilt ? "translateZ(20px)" : "none" }}>
        {children}
      </div>
    </motion.div>
  );
}

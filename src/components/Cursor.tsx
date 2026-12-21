"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "./ThemeProvider";

export function Cursor() {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      window.matchMedia("(pointer: coarse)").matches ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    const frame = requestAnimationFrame(() => setEnabled(true));

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.tagName.toLowerCase() === "button" ||
        target.tagName.toLowerCase() === "a" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("hover-target")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-brand-neon pointer-events-none z-[100] flex items-center justify-center ${
        isDark ? "mix-blend-difference" : ""
      }`}
      animate={{
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
        scale: isHovering ? 1.45 : 1,
        backgroundColor: isHovering
          ? isDark
            ? "rgba(34, 211, 238, 0.18)"
            : "rgba(0, 98, 214, 0.12)"
          : "transparent",
      }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 18,
        mass: 0.1,
      }}
    >
      <motion.div
        className="w-1 h-1 bg-brand-neon rounded-full"
        animate={{ scale: isHovering ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </motion.div>
  );
}

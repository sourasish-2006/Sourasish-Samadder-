"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Subtle decorative desktop ring that follows the pointer without hiding
 * or replacing the operating system cursor.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      window.matchMedia("(pointer: coarse)").matches ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }

    const onMove = (e: MouseEvent) => {
      setActive(true);
      setPos({ x: e.clientX, y: e.clientY });
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isInteractive = Boolean(
        target.closest("a, button, input, textarea, [role='button']")
      );
      setHoveringInteractive(isInteractive);
    };

    const onLeave = () => setActive(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReducedMotion]);

  if (!active) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[90] rounded-full border border-accent/50"
      animate={{
        x: pos.x - (hoveringInteractive ? 20 : 12),
        y: pos.y - (hoveringInteractive ? 20 : 12),
        width: hoveringInteractive ? 40 : 24,
        height: hoveringInteractive ? 40 : 24,
        opacity: hoveringInteractive ? 0.55 : 0.28,
        backgroundColor: hoveringInteractive
          ? "var(--accent-soft)"
          : "transparent",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.12 }}
    />
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
    >
      {/* Top Left Ambient Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: ["-8%", "8%", "-4%", "-8%"],
                y: ["-8%", "4%", "10%", "-8%"],
                scale: [1, 1.15, 0.94, 1],
              }
        }
        transition={{ duration: 22, ease: "easeInOut", repeat: Infinity }}
        className="absolute top-[-12%] left-[-12%] w-[65vw] h-[65vw] max-w-[780px] max-h-[780px] rounded-full blur-[64px] md:blur-[135px] transition-colors duration-500"
        style={{ backgroundColor: "var(--orb-neon)" }}
      />

      {/* Bottom Right Ambient Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: ["8%", "-5%", "8%", "8%"],
                y: ["8%", "-8%", "4%", "8%"],
                scale: [1, 0.92, 1.14, 1],
              }
        }
        transition={{ duration: 26, ease: "easeInOut", repeat: Infinity }}
        className="absolute bottom-[-12%] right-[-12%] w-[65vw] h-[65vw] max-w-[780px] max-h-[780px] rounded-full blur-[64px] md:blur-[135px] transition-colors duration-500"
        style={{ backgroundColor: "var(--orb-purple)" }}
      />
    </div>
  );
}

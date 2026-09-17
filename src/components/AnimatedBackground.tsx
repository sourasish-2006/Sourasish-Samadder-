"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Top Left Orb */}
      <motion.div
        animate={{
          x: ["-10%", "10%", "-5%", "-10%"],
          y: ["-10%", "5%", "15%", "-10%"],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, ease: "easeInOut", repeat: Infinity }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] max-w-200 max-h-200 bg-brand-neon/15 rounded-full blur-[100px] md:blur-[150px]"
      />
      
      {/* Bottom Right Orb */}
      <motion.div
        animate={{
          x: ["10%", "-5%", "10%", "10%"],
          y: ["10%", "-10%", "5%", "10%"],
          scale: [1, 0.9, 1.2, 1],
        }}
        transition={{ duration: 25, ease: "easeInOut", repeat: Infinity }}
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-200 max-h-200 bg-brand-purple/15 rounded-full blur-[100px] md:blur-[150px]"
      />
    </div>
  );
}

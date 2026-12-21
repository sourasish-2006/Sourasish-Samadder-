"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({
  from,
  to,
  duration = 1.8,
}: {
  from: number;
  to: number;
  duration?: number;
}) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-80px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    let animationFrame: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * (to - from) + from));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [inView, from, to, duration]);

  return <span ref={nodeRef}>{count}</span>;
}

export function Achievements() {
  const STATS = [
    { label: "PROJECTS BUILT", value: 15, suffix: "+" },
    { label: "HACKATHONS", value: 6, suffix: "" },
    { label: "TECHNOLOGIES", value: 20, suffix: "+" },
    { label: "CERTIFICATIONS", value: 8, suffix: "" },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 border-y border-border-subtle bg-background-subtle/85 relative overflow-hidden theme-surface">
      {/* Decorative gradient accent hairlines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-purple/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-neon/50 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.08, type: "spring", stiffness: 120 }}
              className="flex flex-col items-center justify-center text-center gap-2 p-4 sm:p-6 rounded-2xl border border-border-subtle bg-surface-solid/75 shadow-[var(--card-shadow)] theme-surface"
            >
              <div className="text-[clamp(2rem,5vw,3.75rem)] font-black tracking-tighter leading-none flex items-baseline">
                <span
                  className="text-transparent bg-clip-text"
                  style={{
                    backgroundImage:
                      "linear-gradient(to bottom, var(--stat-grad-start), var(--stat-grad-end))",
                  }}
                >
                  <Counter from={0} to={stat.value} />
                </span>
                {stat.suffix && (
                  <span className="text-brand-neon ml-0.5">{stat.suffix}</span>
                )}
              </div>
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-foreground-subtle uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

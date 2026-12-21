"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

const COMMANDS = [
  { cmd: "whoami", delay: 700, res: "Sourasish Samadder" },
  {
    cmd: "skills",
    delay: 1100,
    res: (
      <span className="text-brand-neon font-medium">
        C++ Python JavaScript React Next.js AI/ML
      </span>
    ),
  },
  { cmd: "mission", delay: 1100, res: "Build. Learn. Solve. Repeat." },
  {
    cmd: "./execute_future.sh",
    delay: 950,
    res: (
      <span className="text-[var(--success-text)] font-medium">
        Loading success. Ready for impact.
      </span>
    ),
  },
];

export function Terminal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-80px" });

  const [completedCount, setCompletedCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const runStep = (index: number) => {
      if (cancelled || index >= COMMANDS.length) {
        setIsTyping(false);
        return;
      }

      setIsTyping(true);
      timer = setTimeout(() => {
        if (cancelled) return;
        setCompletedCount(index + 1);
        setIsTyping(false);

        timer = setTimeout(() => runStep(index + 1), 400);
      }, COMMANDS[index].delay);
    };

    runStep(0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [inView]);

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-background/80 overflow-x-clip theme-surface">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="rounded-2xl overflow-hidden border border-border-strong shadow-[var(--card-shadow-hover)] bg-[var(--terminal-bg)] theme-surface"
        >
          {/* Terminal Header */}
          <div className="flex items-center px-4 py-3 bg-[var(--terminal-header)] border-b border-border-subtle theme-surface">
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="mx-auto text-[11px] sm:text-xs font-mono text-foreground-subtle truncate px-2">
              guest@sourasish: ~
            </div>
            <div className="w-10 shrink-0" aria-hidden="true" />
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm min-h-[240px] sm:min-h-[290px] overflow-x-auto">
            {COMMANDS.slice(0, completedCount).map((entry) => (
              <div key={entry.cmd} className="mb-4 last:mb-3">
                <div className="flex items-center text-foreground-muted flex-wrap">
                  <span className="text-brand-purple mr-2 select-none">➜</span>
                  <span className="text-brand-neon mr-2 select-none">~</span>
                  <span className="font-semibold text-foreground break-all">
                    {entry.cmd}
                  </span>
                </div>
                <div className="mt-1 pl-4 sm:pl-6 text-foreground/90 break-words">
                  {entry.res}
                </div>
              </div>
            ))}

            {(isTyping || completedCount === COMMANDS.length) && (
              <div className="flex items-center text-foreground-muted mt-2">
                <span className="text-brand-purple mr-2 select-none">➜</span>
                <span className="text-brand-neon mr-2 select-none">~</span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="w-2 h-4 bg-brand-neon inline-block rounded-[1px]"
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

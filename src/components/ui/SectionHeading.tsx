"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  index?: string;
  title: string;
  emphasis?: string;
  titleAfter?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  emphasis,
  titleAfter,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-12 sm:mb-14 lg:mb-16",
        align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2.5 mb-4",
          align === "center" && "justify-center"
        )}
      >
        {index && (
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-secondary">
            {index} /
          </span>
        )}
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-[clamp(2rem,4.4vw,3.35rem)] font-bold tracking-[-0.03em] leading-[1.06] text-text-primary">
        {title}
        {emphasis && (
          <>
            {" "}
            <span className="font-editorial italic font-normal text-secondary">
              {emphasis}
            </span>
          </>
        )}
        {titleAfter ? ` ${titleAfter}` : null}
      </h2>
      {description && (
        <p className="mt-4 text-sm sm:text-base text-text-secondary leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}

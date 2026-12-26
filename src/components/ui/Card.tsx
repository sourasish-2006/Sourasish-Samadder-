"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
  interactive?: boolean;
}

export function Card({
  children,
  className,
  spotlight = false,
  interactive = false,
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!spotlight || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!spotlight) return;
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "glass-surface cq-card relative overflow-hidden rounded-[var(--radius-card)] border border-card-border bg-card backdrop-blur-md shadow-[var(--shadow)] theme-surface",
        interactive &&
          "hover:border-border-strong hover:shadow-[var(--shadow-hover)]",
        className
      )}
    >
      {spotlight && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, var(--accent-soft), transparent 45%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

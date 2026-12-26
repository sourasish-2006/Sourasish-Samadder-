import { cn } from "@/lib/cn";

type BadgeVariant = "neutral" | "accent" | "secondary" | "success" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-muted text-text-secondary border-card-border",
  accent: "bg-[var(--accent-soft)] text-accent border-accent/25",
  secondary: "bg-[var(--secondary-soft)] text-secondary border-secondary/25",
  success: "bg-[var(--success-soft)] text-[var(--success)] border-[var(--success)]/25",
  outline: "bg-transparent text-text-secondary border-border-strong",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-none tracking-tight whitespace-nowrap theme-surface",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

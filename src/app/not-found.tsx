import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen-dvh flex items-center justify-center bg-background bg-grid-pattern px-4">
      <div className="glass-surface max-w-md w-full rounded-[var(--radius-card)] border border-card-border bg-card p-8 sm:p-10 text-center shadow-[var(--shadow)]">
        <div className="w-12 h-12 mx-auto mb-5 rounded-2xl bg-[var(--secondary-soft)] border border-card-border flex items-center justify-center text-secondary">
          <Compass size={22} />
        </div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-accent mb-2">
          Error 404
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary mb-3">
          Page not found
        </h1>
        <p className="text-sm text-text-secondary leading-relaxed mb-7">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Head back to explore my portfolio.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[var(--radius-button)] bg-primary text-[var(--primary-foreground)] text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
    </main>
  );
}

import {
  Compass,
  CloudRain,
  Building2,
  BarChart3,
  Timer,
  MailCheck,
  ShieldCheck,
  LineChart,
  CloudSun,
} from "lucide-react";
import type { ProjectVisualVariant } from "@/data/projects";

const VISUAL_CONFIG: Record<
  ProjectVisualVariant,
  {
    icon: React.ReactNode;
    gradient: string;
    label: string;
    meta: string;
    bars: number[];
  }
> = {
  monastery: {
    icon: <Compass size={26} />,
    gradient:
      "from-indigo-500/20 via-sky-500/15 to-amber-500/10 dark:from-indigo-500/25 dark:via-sky-500/15 dark:to-purple-500/15",
    label: "Sikkim Heritage Platform",
    meta: "Next.js · Socket.IO · Geoapify",
    bars: [62, 84, 70, 92, 58, 76],
  },
  flood: {
    icon: <CloudRain size={26} />,
    gradient:
      "from-sky-500/25 via-cyan-500/15 to-indigo-500/15 dark:from-cyan-500/25 dark:via-sky-500/15 dark:to-indigo-500/20",
    label: "Disaster Risk Visualization",
    meta: "ML · NASA · USGS · Elevation",
    bars: [42, 68, 94, 86, 52, 34],
  },
  university: {
    icon: <Building2 size={26} />,
    gradient:
      "from-violet-500/20 via-indigo-500/15 to-sky-500/10 dark:from-violet-500/25 dark:via-indigo-500/20 dark:to-sky-500/15",
    label: "Modular ERP Architecture",
    meta: "Flask · SQLAlchemy · RBAC",
    bars: [78, 86, 65, 90, 74, 82],
  },
  student: {
    icon: <BarChart3 size={26} />,
    gradient:
      "from-emerald-500/20 via-teal-500/15 to-sky-500/10 dark:from-emerald-500/20 dark:via-teal-500/15 dark:to-cyan-500/15",
    label: "Exploratory Data Analysis",
    meta: "Python · Pandas · Matplotlib",
    bars: [48, 72, 60, 88, 79, 91],
  },
  complexity: {
    icon: <Timer size={26} />,
    gradient:
      "from-amber-500/20 via-orange-500/15 to-rose-500/10 dark:from-amber-500/20 dark:via-indigo-500/15 dark:to-sky-500/15",
    label: "Big O Runtime Analyzer",
    meta: "VS Code Extension · Gemini API",
    bars: [22, 36, 52, 70, 86, 98],
  },
  superstore: {
    icon: <LineChart size={26} />,
    gradient:
      "from-sky-500/20 via-indigo-500/15 to-emerald-500/10 dark:from-sky-500/20 dark:via-indigo-500/15 dark:to-emerald-500/15",
    label: "Retail Sales Insights",
    meta: "Pivot Tables · NexLevr Quest 1",
    bars: [55, 64, 78, 69, 88, 95],
  },
  maillens: {
    icon: <MailCheck size={26} />,
    gradient:
      "from-indigo-500/20 via-sky-500/15 to-cyan-500/10 dark:from-indigo-500/25 dark:via-sky-500/15 dark:to-cyan-500/15",
    label: "Real-Time Verification",
    meta: "REST API · Glass UI",
    bars: [90, 82, 95, 76, 88, 92],
  },
  passx: {
    icon: <ShieldCheck size={26} />,
    gradient:
      "from-emerald-500/20 via-indigo-500/15 to-slate-500/10 dark:from-emerald-500/20 dark:via-indigo-500/20 dark:to-slate-500/15",
    label: "Authenticated Vault UI",
    meta: "Firebase Auth · ES6 Modules",
    bars: [85, 92, 74, 88, 90, 80],
  },
  weather: {
    icon: <CloudSun size={26} />,
    gradient:
      "from-sky-500/25 via-amber-500/10 to-indigo-500/15 dark:from-sky-500/25 dark:via-blue-500/15 dark:to-indigo-500/20",
    label: "Live Weather Interface",
    meta: "Weather API · Responsive UI",
    bars: [60, 74, 82, 66, 58, 72],
  },
};

export function ProjectVisual({ variant }: { variant: ProjectVisualVariant }) {
  const cfg = VISUAL_CONFIG[variant];

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-card-border bg-gradient-to-br ${cfg.gradient} p-4 sm:p-5 flex flex-col justify-between`}
      aria-hidden="true"
    >
      {/* Subtle grid texture */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      {/* Top row: window chrome + icon */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-text-primary/20" />
          <span className="w-2 h-2 rounded-full bg-text-primary/15" />
          <span className="w-2 h-2 rounded-full bg-text-primary/10" />
        </div>
        <span className="font-mono text-[10px] tracking-wider uppercase text-text-secondary/80 bg-surface-elevated/70 border border-card-border px-2 py-0.5 rounded-full backdrop-blur-sm">
          {cfg.meta}
        </span>
      </div>

      {/* Bottom row: crisp emblem & abstract metric rhythm (purely decorative) */}
      <div className="relative z-10 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-surface-elevated/85 border border-card-border shadow-sm flex items-center justify-center text-secondary shrink-0 backdrop-blur-sm">
            {cfg.icon}
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-text-primary truncate">
              {cfg.label}
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="h-1.5 w-10 rounded-full bg-text-primary/15" />
              <span className="h-1.5 w-5 rounded-full bg-accent/40" />
            </div>
          </div>
        </div>

        {/* Minimal bar silhouette */}
        <div className="hidden sm:flex items-end gap-1 h-10 shrink-0">
          {cfg.bars.map((h, i) => (
            <span
              key={i}
              className="w-1.5 rounded-full bg-text-primary/20 group-hover:bg-accent/55 transition-colors duration-300"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

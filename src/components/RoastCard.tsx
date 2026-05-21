import { Badge } from "@/components/ui/badge";
import { type RoastItem } from "@/lib/supabase";
import { AlertTriangle, Flame, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  item: RoastItem;
  index: number;
};

const severityConfig = {
  high: {
    badge: "destructive" as const,
    icon: Flame,
    label: "Critical",
    bg: "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900",
    iconColor: "text-red-500",
  },
  medium: {
    badge: "secondary" as const,
    icon: AlertTriangle,
    label: "Warning",
    bg: "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900",
    iconColor: "text-amber-500",
  },
  low: {
    badge: "outline" as const,
    icon: Info,
    label: "Minor",
    bg: "bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800",
    iconColor: "text-zinc-400",
  },
};

export function RoastCard({ item, index }: Props) {
  const config = severityConfig[item.severity];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "p-4 rounded-xl border transition-all duration-300",
        config.bg
      )}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 shrink-0">
          <Icon className={cn("w-4 h-4", config.iconColor)} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
              {item.section}
            </span>
            <Badge variant={config.badge} className="text-xs px-1.5 py-0">
              {config.label}
            </Badge>
          </div>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {item.issue}
          </p>
        </div>
      </div>
    </div>
  );
}

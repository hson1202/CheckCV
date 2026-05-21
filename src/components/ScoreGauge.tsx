import { cn } from "@/lib/utils";

type Props = {
  score: number;
};

function getScoreConfig(score: number) {
  if (score >= 70) return { label: "Good", color: "text-green-600", ring: "stroke-green-500" };
  if (score >= 50) return { label: "Needs Work", color: "text-amber-600", ring: "stroke-amber-500" };
  return { label: "Red Flag", color: "text-red-600", ring: "stroke-red-500" };
}

export function ScoreGauge({ score }: Props) {
  const config = getScoreConfig(score);
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const progress = ((100 - score) / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-28 h-28">
        <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-zinc-200 dark:text-zinc-800"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={progress}
            className={cn("transition-all duration-1000", config.ring)}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("text-3xl font-bold", config.color)}>{score}</span>
          <span className="text-xs text-zinc-500">/100</span>
        </div>
      </div>
      <span className={cn("text-sm font-semibold", config.color)}>{config.label}</span>
    </div>
  );
}

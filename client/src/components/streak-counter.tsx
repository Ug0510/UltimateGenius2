import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Flame, Zap, Calendar } from "lucide-react";

interface StreakCounterProps {
  streak: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function StreakCounter({ streak, className, size = "md" }: StreakCounterProps) {
  const { world } = useTheme();

  const sizeClasses = {
    sm: {
      container: "px-3 py-1.5 gap-1.5",
      icon: "h-4 w-4",
      number: "text-lg",
      label: "text-xs",
    },
    md: {
      container: "px-4 py-2 gap-2",
      icon: "h-6 w-6",
      number: "text-2xl",
      label: "text-sm",
    },
    lg: {
      container: "px-6 py-3 gap-3",
      icon: "h-8 w-8",
      number: "text-4xl",
      label: "text-base",
    },
  };

  const sizes = sizeClasses[size];

  if (world === "gaming") {
    return (
      <div
        className={cn(
          "relative flex items-center rounded-xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent",
          sizes.container,
          "overflow-hidden",
          className
        )}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent" />
        <div className="relative flex items-center gap-2">
          <div className="relative">
            <Flame
              className={cn(sizes.icon, "text-orange-500 streak-fire")}
            />
            {streak >= 7 && (
              <Zap className="absolute -top-1 -right-1 h-3 w-3 text-yellow-400 animate-pulse" />
            )}
          </div>
          <div className="flex flex-col">
            <span
              className={cn(
                sizes.number,
                "font-bold leading-none tabular-nums gradient-text"
              )}
            >
              {streak}
            </span>
            <span className={cn(sizes.label, "text-muted-foreground font-medium uppercase tracking-wider")}>
              Day Streak
            </span>
          </div>
        </div>
        {streak >= 30 && (
          <div className="absolute -right-2 -top-2 rotate-12">
            <span className="text-2xl">🔥</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex items-center rounded-lg border bg-card",
        sizes.container,
        className
      )}
    >
      <Calendar className={cn(sizes.icon, "text-primary")} />
      <div className="flex flex-col">
        <span className={cn(sizes.number, "font-semibold leading-none tabular-nums")}>
          {streak}
        </span>
        <span className={cn(sizes.label, "text-muted-foreground")}>
          day streak
        </span>
      </div>
    </div>
  );
}

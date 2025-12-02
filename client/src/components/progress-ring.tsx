import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
  showPercentage?: boolean;
  children?: React.ReactNode;
}

export function ProgressRing({
  progress,
  size = 120,
  strokeWidth = 8,
  className,
  label,
  showPercentage = true,
  children,
}: ProgressRingProps) {
  const { world } = useTheme();
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        width={size}
        height={size}
        className={cn(
          "transform -rotate-90",
          world === "gaming" && "progress-ring"
        )}
      >
        <circle
          className="text-muted"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className={cn(
            "transition-all duration-500 ease-out",
            world === "gaming" ? "text-primary" : "text-primary"
          )}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            filter: world === "gaming" ? "drop-shadow(0 0 6px hsl(var(--primary) / 0.6))" : undefined,
          }}
        />
        {world === "gaming" && (
          <circle
            className="text-secondary opacity-30"
            strokeWidth={strokeWidth + 4}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
            style={{
              filter: "blur(4px)",
            }}
          />
        )}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children ? (
          children
        ) : (
          <>
            {showPercentage && (
              <span
                className={cn(
                  "font-bold tabular-nums",
                  world === "gaming" ? "text-2xl gradient-text" : "text-xl text-foreground"
                )}
              >
                {Math.round(progress)}%
              </span>
            )}
            {label && (
              <span className="text-xs text-muted-foreground mt-0.5">{label}</span>
            )}
          </>
        )}
      </div>
    </div>
  );
}

import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Zap, Target, Skull } from "lucide-react";

type Difficulty = "easy" | "medium" | "hard";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  className?: string;
  showIcon?: boolean;
  size?: "sm" | "md";
}

const difficultyConfig = {
  easy: {
    label: "Easy",
    icon: Zap,
    gaming: "bg-green-500/20 text-green-400 border-green-500/30",
    professional: "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  },
  medium: {
    label: "Medium",
    icon: Target,
    gaming: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    professional: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  hard: {
    label: "Hard",
    icon: Skull,
    gaming: "bg-red-500/20 text-red-400 border-red-500/30",
    professional: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  },
};

export function DifficultyBadge({
  difficulty,
  className,
  showIcon = true,
  size = "md",
}: DifficultyBadgeProps) {
  const { world } = useTheme();
  const config = difficultyConfig[difficulty];
  const Icon = config.icon;

  return (
    <Badge
      variant="outline"
      className={cn(
        "font-medium border",
        world === "gaming" ? config.gaming : config.professional,
        world === "gaming" && "neon-glow-subtle",
        size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1",
        className
      )}
    >
      {showIcon && (
        <Icon className={cn("mr-1", size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5")} />
      )}
      {config.label}
    </Badge>
  );
}

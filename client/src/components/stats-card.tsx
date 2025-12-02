import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  className?: string;
}

export function StatsCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendValue,
  className,
}: StatsCardProps) {
  const { world } = useTheme();

  const isGaming = world === "gaming";
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trend === "up" 
    ? (isGaming ? "text-success" : "text-chart-2") 
    : trend === "down" 
    ? "text-destructive" 
    : "text-muted-foreground";

  return (
    <Card
      className={cn(
        "overflow-hidden transition-all duration-200",
        isGaming && "hover:border-primary/30 card-lift",
        className
      )}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm text-muted-foreground font-medium truncate">{title}</p>
            <p
              className={cn(
                "font-bold tabular-nums mt-1",
                isGaming ? "text-3xl gradient-text" : "text-2xl text-foreground"
              )}
            >
              {value}
            </p>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
            )}
            {trend && trendValue && (
              <div className={cn("flex items-center gap-1 mt-2", trendColor)}>
                <TrendIcon className="h-3 w-3" />
                <span className="text-xs font-medium">{trendValue}</span>
              </div>
            )}
          </div>
          {icon && (
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                isGaming
                  ? "bg-gradient-to-br from-primary/20 to-secondary/20 text-primary"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

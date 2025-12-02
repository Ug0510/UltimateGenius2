import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { format, subDays, startOfWeek, addDays } from "date-fns";

interface HeatmapData {
  date: string;
  count: number;
}

interface HeatmapCalendarProps {
  data: HeatmapData[];
  weeks?: number;
  className?: string;
}

const getIntensityClass = (count: number, isGaming: boolean) => {
  if (count === 0) return isGaming ? "bg-muted/30" : "bg-muted/50";
  if (count <= 1) return isGaming ? "bg-primary/30" : "bg-primary/20";
  if (count <= 3) return isGaming ? "bg-primary/50" : "bg-primary/40";
  if (count <= 5) return isGaming ? "bg-primary/70" : "bg-primary/60";
  return isGaming ? "bg-primary" : "bg-primary/80";
};

export function HeatmapCalendar({
  data,
  weeks = 20,
  className,
}: HeatmapCalendarProps) {
  const { world } = useTheme();
  const isGaming = world === "gaming";

  const dataMap = new Map(data.map((d) => [d.date, d.count]));
  
  const today = new Date();
  const endDate = today;
  const startDate = startOfWeek(subDays(today, weeks * 7));

  const days: Date[] = [];
  let currentDate = startDate;
  while (currentDate <= endDate) {
    days.push(currentDate);
    currentDate = addDays(currentDate, 1);
  }

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthLabels: { label: string; index: number }[] = [];
  let lastMonth = -1;
  
  days.forEach((day, index) => {
    const month = day.getMonth();
    if (month !== lastMonth && day.getDay() === 0) {
      monthLabels.push({
        label: format(day, "MMM"),
        index: Math.floor(index / 7),
      });
      lastMonth = month;
    }
  });

  const weeksArray: Date[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeksArray.push(days.slice(i, i + 7));
  }

  return (
    <div className={cn("overflow-x-auto", className)}>
      <div className="inline-block min-w-max">
        <div className="flex gap-1 mb-1 ml-8">
          {monthLabels.map((month, i) => (
            <div
              key={i}
              className="text-xs text-muted-foreground"
              style={{
                marginLeft: i === 0 ? 0 : `${(month.index - (i > 0 ? monthLabels[i - 1].index : 0) - 1) * 14}px`,
              }}
            >
              {month.label}
            </div>
          ))}
        </div>

        <div className="flex gap-1">
          <div className="flex flex-col gap-1 mr-1">
            {weekDays.map((day, i) => (
              <div
                key={day}
                className={cn(
                  "text-xs text-muted-foreground h-3 flex items-center",
                  i % 2 === 0 ? "visible" : "invisible"
                )}
              >
                {day.slice(0, 1)}
              </div>
            ))}
          </div>

          <div className="flex gap-0.5">
            {weeksArray.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-0.5">
                {week.map((day, dayIndex) => {
                  const dateStr = format(day, "yyyy-MM-dd");
                  const count = dataMap.get(dateStr) || 0;
                  const isToday = format(today, "yyyy-MM-dd") === dateStr;

                  return (
                    <Tooltip key={dayIndex}>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "w-3 h-3 rounded-sm heatmap-cell cursor-pointer",
                            getIntensityClass(count, isGaming),
                            isToday && "ring-1 ring-foreground/50",
                            isGaming && count > 0 && "shadow-sm"
                          )}
                          style={{
                            boxShadow: isGaming && count > 0 
                              ? `0 0 ${count * 2}px hsl(var(--primary) / 0.3)` 
                              : undefined,
                          }}
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="text-xs">
                          <span className="font-medium">{count} activities</span> on{" "}
                          {format(day, "MMM d, yyyy")}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 mt-2">
          <span className="text-xs text-muted-foreground">Less</span>
          <div className="flex gap-0.5">
            {[0, 1, 3, 5, 7].map((level) => (
              <div
                key={level}
                className={cn(
                  "w-3 h-3 rounded-sm",
                  getIntensityClass(level, isGaming)
                )}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">More</span>
        </div>
      </div>
    </div>
  );
}

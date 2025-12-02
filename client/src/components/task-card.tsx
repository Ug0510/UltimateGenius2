import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DifficultyBadge } from "./difficulty-badge";
import {
  BookOpen,
  Brain,
  Code,
  Play,
  CheckCircle2,
  Clock,
  SkipForward,
  ChevronRight,
} from "lucide-react";
import type { Task, TaskType, TaskStatus } from "@shared/schema";

interface TaskCardProps {
  task: Task;
  topicName: string;
  onStart?: () => void;
  onComplete?: () => void;
  onSkip?: () => void;
  className?: string;
}

const getTaskTypeConfig = (type: TaskType, isGaming: boolean) => {
  const configs: Record<TaskType, { label: string; icon: typeof BookOpen; color: string }> = {
    recap: {
      label: "Recap",
      icon: BookOpen,
      color: isGaming ? "text-secondary" : "text-chart-1",
    },
    quiz: {
      label: "Quiz",
      icon: Brain,
      color: isGaming ? "text-primary" : "text-chart-4",
    },
    problem: {
      label: "Problem",
      icon: Code,
      color: isGaming ? "text-success" : "text-chart-2",
    },
  };
  return configs[type];
};

const statusConfig: Record<TaskStatus, { label: string; color: string }> = {
  not_started: { label: "Not Started", color: "bg-muted text-muted-foreground" },
  in_progress: { label: "In Progress", color: "bg-amber-500/20 text-amber-600 dark:text-amber-400" },
  completed: { label: "Completed", color: "bg-green-500/20 text-green-600 dark:text-green-400" },
  skipped: { label: "Skipped", color: "bg-muted text-muted-foreground" },
};

export function TaskCard({
  task,
  topicName,
  onStart,
  onComplete,
  onSkip,
  className,
}: TaskCardProps) {
  const { world } = useTheme();
  const isGaming = world === "gaming";
  const typeConfig = getTaskTypeConfig(task.type, isGaming);
  const status = statusConfig[task.status];
  const Icon = typeConfig.icon;

  const isCompleted = task.status === "completed";
  const isInProgress = task.status === "in_progress";

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-200",
        isGaming && "card-lift",
        isGaming && isInProgress && "border-primary/50 neon-glow-subtle",
        isCompleted && "opacity-75",
        className
      )}
    >
      {isGaming && isInProgress && (
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      )}
      
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-2">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
              isGaming
                ? "bg-gradient-to-br from-primary/20 to-secondary/20"
                : "bg-muted"
            )}
          >
            <Icon className={cn("h-5 w-5", typeConfig.color)} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Badge variant="secondary" className="text-xs">
                {typeConfig.label}
              </Badge>
              <DifficultyBadge difficulty={task.difficulty} size="sm" showIcon={false} />
            </div>
            <h3
              className={cn(
                "font-semibold leading-tight line-clamp-2",
                isGaming ? "text-base" : "text-sm"
              )}
            >
              {task.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">{topicName}</p>
          </div>
        </div>
        
        <Badge variant="outline" className={cn("shrink-0 text-xs", status.color)}>
          {isCompleted && <CheckCircle2 className="h-3 w-3 mr-1" />}
          {status.label}
        </Badge>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {task.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            <span>{task.estimatedTime} min</span>
          </div>

          <div className="flex items-center gap-2">
            {!isCompleted && onSkip && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onSkip}
                data-testid={`button-skip-task-${task.id}`}
                className="text-muted-foreground"
              >
                <SkipForward className="h-4 w-4" />
              </Button>
            )}
            
            {task.status === "not_started" && onStart && (
              <Button
                size="sm"
                onClick={onStart}
                data-testid={`button-start-task-${task.id}`}
                className={cn(
                  "gap-1",
                  isGaming && "bg-gradient-to-r from-primary to-secondary text-white border-none"
                )}
              >
                <Play className="h-4 w-4" />
                Start
              </Button>
            )}
            
            {isInProgress && onComplete && (
              <Button
                size="sm"
                onClick={onComplete}
                data-testid={`button-complete-task-${task.id}`}
                className={cn(
                  "gap-1",
                  isGaming && "bg-gradient-to-r from-success to-chart-2 text-white border-none"
                )}
              >
                <CheckCircle2 className="h-4 w-4" />
                Complete
              </Button>
            )}
            
            {isCompleted && (
              <Button
                variant="ghost"
                size="sm"
                data-testid={`button-view-task-${task.id}`}
              >
                <span>View</span>
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

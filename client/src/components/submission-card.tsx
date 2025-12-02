import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DifficultyBadge } from "./difficulty-badge";
import {
  Clock,
  ExternalLink,
  Star,
  AlertTriangle,
  ChevronRight,
  Code,
} from "lucide-react";
import type { LeetCodeSubmission } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";

interface SubmissionCardProps {
  submission: LeetCodeSubmission;
  topicName?: string;
  onClick?: () => void;
  className?: string;
}

const platformColors: Record<string, string> = {
  leetcode: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  hackerrank: "bg-green-500/10 text-green-600 dark:text-green-400",
  codeforces: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  codechef: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  other: "bg-muted text-muted-foreground",
};

export function SubmissionCard({
  submission,
  topicName,
  onClick,
  className,
}: SubmissionCardProps) {
  const { world } = useTheme();

  const renderConfidenceStars = () => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "h-3.5 w-3.5",
              star <= submission.confidence
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground/30"
            )}
          />
        ))}
      </div>
    );
  };

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-200 cursor-pointer",
        world === "gaming" && "card-lift",
        submission.isWeakTopic && "border-amber-500/30",
        className
      )}
      onClick={onClick}
      data-testid={`submission-card-${submission.id}`}
    >
      {world === "gaming" && submission.confidence >= 4 && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-green-500 via-emerald-500 to-green-500" />
      )}
      {world === "gaming" && submission.isWeakTopic && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500" />
      )}

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                world === "gaming"
                  ? "bg-gradient-to-br from-primary/20 to-secondary/20"
                  : "bg-muted"
              )}
            >
              <Code className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Badge
                  variant="outline"
                  className={cn("text-xs", platformColors[submission.platform])}
                >
                  {submission.platform}
                </Badge>
                <DifficultyBadge difficulty={submission.difficulty} size="sm" showIcon={false} />
                {submission.isWeakTopic && (
                  <Badge variant="outline" className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20">
                    <AlertTriangle className="h-3 w-3 mr-1" />
                    Weak
                  </Badge>
                )}
              </div>
              <h3 className="font-semibold text-sm line-clamp-1">{submission.title}</h3>
              {topicName && (
                <p className="text-xs text-muted-foreground mt-0.5">{topicName}</p>
              )}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            asChild
            onClick={(e) => e.stopPropagation()}
            className="shrink-0"
          >
            <a
              href={submission.problemLink}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`link-problem-${submission.id}`}
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              <span className="text-xs">{formatTime(submission.timeTaken)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Confidence:</span>
              {renderConfidenceStars()}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(submission.submittedAt), { addSuffix: true })}
            </span>
            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          </div>
        </div>

        {submission.approach && (
          <div className="mt-3 pt-3 border-t">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Approach:</span> {submission.approach}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

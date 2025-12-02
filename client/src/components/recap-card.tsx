import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DifficultyBadge } from "./difficulty-badge";
import { Bookmark, BookmarkCheck, CheckCircle2, Code2, Eye } from "lucide-react";
import type { RecapCard as RecapCardType } from "@shared/schema";

interface RecapCardProps {
  card: RecapCardType;
  topicName: string;
  isBookmarked?: boolean;
  isCompleted?: boolean;
  onBookmark?: () => void;
  onMarkComplete?: () => void;
  onView?: () => void;
  className?: string;
}

export function RecapCard({
  card,
  topicName,
  isBookmarked = false,
  isCompleted = false,
  onBookmark,
  onMarkComplete,
  onView,
  className,
}: RecapCardProps) {
  const { world } = useTheme();

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-200",
        world === "gaming" && "card-lift border-border/50",
        isCompleted && "border-green-500/30 bg-green-500/5",
        className
      )}
    >
      {world === "gaming" && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-50" />
      )}

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="secondary" className="text-xs">
                {topicName}
              </Badge>
              <DifficultyBadge difficulty={card.difficulty} size="sm" showIcon={false} />
              {isCompleted && (
                <Badge variant="outline" className="text-xs bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Understood
                </Badge>
              )}
            </div>
            <CardTitle
              className={cn(
                "line-clamp-2 leading-tight",
                world === "gaming" ? "text-lg" : "text-base"
              )}
            >
              {card.title}
            </CardTitle>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onBookmark}
            data-testid={`button-bookmark-${card.id}`}
            className={cn(
              "shrink-0",
              isBookmarked && "text-primary"
            )}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-5 w-5" />
            ) : (
              <Bookmark className="h-5 w-5" />
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {card.content}
        </p>

        {card.codeExample && (
          <div className="mb-4 rounded-lg bg-muted/50 border overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 border-b bg-muted/50">
              <Code2 className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground font-medium">Example</span>
            </div>
            <pre className="p-3 text-xs font-mono overflow-x-auto">
              <code className="text-foreground">{card.codeExample.slice(0, 150)}...</code>
            </pre>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-2">
            {!isCompleted && onMarkComplete && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onMarkComplete}
                data-testid={`button-complete-recap-${card.id}`}
                className="text-green-600 dark:text-green-400"
              >
                <CheckCircle2 className="h-4 w-4 mr-1" />
                Mark Understood
              </Button>
            )}
          </div>
          
          {onView && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onView}
              data-testid={`button-view-recap-${card.id}`}
              className={cn(
                world === "gaming" && "text-primary"
              )}
            >
              <Eye className="h-4 w-4 mr-1" />
              Read More
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

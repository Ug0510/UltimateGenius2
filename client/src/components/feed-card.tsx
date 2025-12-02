import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Lightbulb,
  Zap,
  TrendingUp,
  Heart,
  Target,
  Bookmark,
  BookmarkCheck,
  Plus,
  Share2,
} from "lucide-react";
import type { FeedCard as FeedCardType } from "@shared/schema";

interface FeedCardProps {
  card: FeedCardType;
  topicName?: string;
  isBookmarked?: boolean;
  onBookmark?: () => void;
  onAddToToday?: () => void;
  onShare?: () => void;
  className?: string;
}

const getTypeConfig = (type: string, isGaming: boolean) => {
  const configs = {
    concept: {
      icon: Lightbulb,
      label: "Concept",
      color: isGaming ? "text-secondary" : "text-chart-1",
      bgColor: isGaming ? "bg-secondary/10" : "bg-chart-1/10",
    },
    challenge: {
      icon: Target,
      label: "Challenge",
      color: isGaming ? "text-primary" : "text-chart-4",
      bgColor: isGaming ? "bg-primary/10" : "bg-chart-4/10",
    },
    tip: {
      icon: Zap,
      label: "Pro Tip",
      color: isGaming ? "text-warning" : "text-chart-3",
      bgColor: isGaming ? "bg-warning/10" : "bg-chart-3/10",
    },
    motivation: {
      icon: Heart,
      label: "Motivation",
      color: isGaming ? "text-accent" : "text-chart-5",
      bgColor: isGaming ? "bg-accent/10" : "bg-chart-5/10",
    },
    daily_challenge: {
      icon: TrendingUp,
      label: "Daily Challenge",
      color: isGaming ? "text-success" : "text-chart-2",
      bgColor: isGaming ? "bg-success/10" : "bg-chart-2/10",
    },
  };
  return configs[type as keyof typeof configs];
};

export function FeedCard({
  card,
  topicName,
  isBookmarked = false,
  onBookmark,
  onAddToToday,
  onShare,
  className,
}: FeedCardProps) {
  const { world } = useTheme();
  const isGaming = world === "gaming";
  const config = getTypeConfig(card.type, isGaming);
  const Icon = config.icon;

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-200",
        isGaming && "card-lift",
        className
      )}
    >
      {isGaming && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg",
                config.bgColor
              )}
            >
              <Icon className={cn("h-4 w-4", config.color)} />
            </div>
            <div>
              <Badge variant="secondary" className="text-xs">
                {config.label}
              </Badge>
              {topicName && (
                <span className="text-xs text-muted-foreground ml-2">
                  {topicName}
                </span>
              )}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onBookmark}
            data-testid={`button-bookmark-feed-${card.id}`}
            className={cn(
              "h-8 w-8",
              isBookmarked && "text-primary"
            )}
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-4 w-4" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <h3
          className={cn(
            "font-semibold mb-2 leading-tight",
            isGaming ? "text-lg" : "text-base"
          )}
        >
          {card.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {card.content}
        </p>

        {card.codeSnippet && (
          <div className="mt-3 rounded-lg bg-muted/50 border overflow-hidden">
            <pre className="p-3 text-xs font-mono overflow-x-auto">
              <code className="text-foreground">{card.codeSnippet}</code>
            </pre>
          </div>
        )}

        <div className="flex items-center justify-between mt-4 pt-3 border-t">
          <div className="flex items-center gap-2">
            {onAddToToday && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onAddToToday}
                data-testid={`button-add-today-${card.id}`}
                className="gap-1"
              >
                <Plus className="h-4 w-4" />
                Add to Today
              </Button>
            )}
          </div>
          
          {onShare && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onShare}
              data-testid={`button-share-${card.id}`}
              className="h-8 w-8"
            >
              <Share2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

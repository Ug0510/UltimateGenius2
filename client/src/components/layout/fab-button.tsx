import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plus, Code, Brain, BookOpen } from "lucide-react";
import { useLocation } from "wouter";

interface FABButtonProps {
  onAddSubmission?: () => void;
  onStartQuiz?: () => void;
  onAddRecap?: () => void;
}

export function FABButton({
  onAddSubmission,
  onStartQuiz,
  onAddRecap,
}: FABButtonProps) {
  const { world } = useTheme();
  const [, setLocation] = useLocation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          data-testid="fab-button"
          className={cn(
            "fab",
            world === "gaming"
              ? "bg-gradient-to-br from-primary to-secondary text-white"
              : "bg-primary text-primary-foreground"
          )}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 mb-2">
        <DropdownMenuItem
          onClick={() => {
            if (onAddSubmission) onAddSubmission();
            else setLocation("/track?add=true");
          }}
          data-testid="fab-add-submission"
          className="gap-2"
        >
          <Code className="h-4 w-4" />
          Add Submission
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            if (onStartQuiz) onStartQuiz();
            else setLocation("/quiz");
          }}
          data-testid="fab-start-quiz"
          className="gap-2"
        >
          <Brain className="h-4 w-4" />
          Quick Quiz
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            if (onAddRecap) onAddRecap();
            else setLocation("/learn");
          }}
          data-testid="fab-add-recap"
          className="gap-2"
        >
          <BookOpen className="h-4 w-4" />
          Learn Something
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

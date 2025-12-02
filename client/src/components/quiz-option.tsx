import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

interface QuizOptionProps {
  index: number;
  text: string;
  isSelected?: boolean;
  isCorrect?: boolean;
  isRevealed?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}

export function QuizOption({
  index,
  text,
  isSelected = false,
  isCorrect = false,
  isRevealed = false,
  onClick,
  disabled = false,
}: QuizOptionProps) {
  const { world } = useTheme();
  const letters = ["A", "B", "C", "D"];

  const getStateClasses = () => {
    if (!isRevealed) {
      if (isSelected) {
        return world === "gaming"
          ? "border-primary bg-primary/10 neon-glow-subtle"
          : "border-primary bg-primary/5";
      }
      return "border-border hover:border-primary/50 hover:bg-accent/50";
    }

    if (isCorrect) {
      return world === "gaming"
        ? "border-green-500 bg-green-500/20 text-green-400"
        : "border-green-500 bg-green-500/10 text-green-600 dark:text-green-400";
    }

    if (isSelected && !isCorrect) {
      return world === "gaming"
        ? "border-red-500 bg-red-500/20 text-red-400 shake"
        : "border-red-500 bg-red-500/10 text-red-600 dark:text-red-400";
    }

    return "border-border opacity-50";
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || isRevealed}
      data-testid={`quiz-option-${index}`}
      className={cn(
        "relative w-full flex items-start gap-3 p-4 rounded-lg border-2 text-left transition-all duration-200",
        getStateClasses(),
        !disabled && !isRevealed && "cursor-pointer",
        disabled && "cursor-not-allowed opacity-50",
        world === "gaming" && !isRevealed && "hover:scale-[1.01]"
      )}
    >
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold text-sm",
          isRevealed
            ? isCorrect
              ? "bg-green-500 text-white"
              : isSelected
              ? "bg-red-500 text-white"
              : "bg-muted text-muted-foreground"
            : isSelected
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground"
        )}
      >
        {isRevealed && isCorrect ? (
          <CheckCircle2 className="h-5 w-5" />
        ) : isRevealed && isSelected && !isCorrect ? (
          <XCircle className="h-5 w-5" />
        ) : (
          letters[index]
        )}
      </div>
      <span className={cn("flex-1 pt-1", world === "gaming" ? "text-base" : "text-sm")}>
        {text}
      </span>
    </button>
  );
}

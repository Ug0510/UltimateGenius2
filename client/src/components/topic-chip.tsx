import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface TopicChipProps {
  name: string;
  isSelected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function TopicChip({
  name,
  isSelected = false,
  onClick,
  disabled = false,
  className,
}: TopicChipProps) {
  const { world } = useTheme();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      data-testid={`topic-chip-${name.toLowerCase().replace(/\s+/g, "-")}`}
      className={cn(
        "relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200",
        isSelected
          ? world === "gaming"
            ? "border-primary bg-primary/20 text-primary neon-glow-subtle"
            : "border-primary bg-primary/10 text-primary"
          : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-accent/50",
        disabled && "cursor-not-allowed opacity-50",
        world === "gaming" && !disabled && "hover:scale-105",
        className
      )}
    >
      {isSelected && (
        <span
          className={cn(
            "flex h-4 w-4 items-center justify-center rounded-full",
            world === "gaming"
              ? "bg-primary text-primary-foreground"
              : "bg-primary text-primary-foreground"
          )}
        >
          <Check className="h-3 w-3" />
        </span>
      )}
      <span>{name}</span>
    </button>
  );
}

interface TopicChipGroupProps {
  topics: { id: string; name: string }[];
  selectedTopics: string[];
  onToggle: (topicId: string) => void;
  className?: string;
}

export function TopicChipGroup({
  topics,
  selectedTopics,
  onToggle,
  className,
}: TopicChipGroupProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {topics.map((topic) => (
        <TopicChip
          key={topic.id}
          name={topic.name}
          isSelected={selectedTopics.includes(topic.id)}
          onClick={() => onToggle(topic.id)}
        />
      ))}
    </div>
  );
}

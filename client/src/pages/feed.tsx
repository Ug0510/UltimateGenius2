import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FeedCard } from "@/components/feed-card";
import {
  Lightbulb,
  Zap,
  TrendingUp,
  Heart,
  Target,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import type { FeedCard as FeedCardType } from "@shared/schema";

const mockFeedCards: FeedCardType[] = [
  {
    id: "1",
    type: "concept",
    title: "Two Pointer Technique Mastery",
    content: "The two-pointer technique is particularly useful for sorted arrays. It can reduce time complexity from O(n\u00B2) to O(n) for problems like finding pairs with a specific sum. Always consider this approach when dealing with sorted sequences!",
    topicId: "arrays",
    codeSnippet: `// Find pair with sum
let left = 0, right = n - 1;
while (left < right) {
  const sum = arr[left] + arr[right];
  if (sum === target) return [left, right];
  sum < target ? left++ : right--;
}`,
    difficulty: "easy",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    type: "challenge",
    title: "Mini Challenge: Palindrome Check",
    content: "Can you write a function to check if a string is a palindrome without using extra space? Hint: Two pointers from both ends!",
    topicId: "strings",
    difficulty: "easy",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    type: "tip",
    title: "Pro Tip: Sliding Window Pattern",
    content: "When dealing with contiguous subarrays or substrings of a specific size, think Sliding Window! It transforms O(n\u00B7k) solutions into O(n) by avoiding redundant calculations.",
    topicId: "arrays",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    type: "motivation",
    title: "Keep Going!",
    content: "Every problem you solve makes you better. Even when you're stuck, you're learning. The best programmers weren't born knowing algorithms \u2013 they practiced consistently, just like you're doing now.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    type: "daily_challenge",
    title: "Daily Challenge: Maximum Subarray",
    content: "Find the contiguous subarray with the largest sum. This classic problem introduces you to Kadane's algorithm \u2013 an elegant O(n) solution!",
    topicId: "dp",
    difficulty: "medium",
    createdAt: new Date().toISOString(),
  },
  {
    id: "6",
    type: "concept",
    title: "Understanding Hash Collisions",
    content: "Hash tables provide O(1) average case, but what happens when two keys hash to the same index? Learn about chaining (linked lists at each bucket) vs open addressing (probing for next empty slot).",
    topicId: "hashing",
    difficulty: "medium",
    createdAt: new Date().toISOString(),
  },
  {
    id: "7",
    type: "tip",
    title: "Quick Debug: Off-by-one Errors",
    content: "Binary search failing? Check your boundaries! Common mistakes: using `<=` vs `<`, updating `mid+1` vs `mid`, and forgetting to handle empty arrays. Always test with edge cases: empty, single element, two elements.",
    topicId: "searching",
    createdAt: new Date().toISOString(),
  },
  {
    id: "8",
    type: "challenge",
    title: "Think About It: Recursion to Iteration",
    content: "Can you convert a recursive DFS tree traversal to iterative using a stack? This is a common interview question and teaches you how the call stack works!",
    topicId: "trees",
    difficulty: "medium",
    createdAt: new Date().toISOString(),
  },
];

const feedTypes = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "concept", label: "Concepts", icon: Lightbulb },
  { id: "challenge", label: "Challenges", icon: Target },
  { id: "tip", label: "Tips", icon: Zap },
  { id: "motivation", label: "Motivation", icon: Heart },
];

export default function FeedPage() {
  const { world } = useTheme();
  const [activeTab, setActiveTab] = useState("all");
  const [bookmarkedCards, setBookmarkedCards] = useState<string[]>(["2", "5"]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const toggleBookmark = (cardId: string) => {
    setBookmarkedCards((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const filteredCards = mockFeedCards.filter(
    (card) => activeTab === "all" || card.type === activeTab
  );

  const topics: Record<string, string> = {
    arrays: "Arrays",
    strings: "Strings",
    trees: "Trees",
    dp: "Dynamic Programming",
    hashing: "Hashing",
    searching: "Searching",
  };

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1
            className={cn(
              "font-bold",
              world === "gaming" ? "text-3xl gradient-text" : "text-2xl"
            )}
          >
            {world === "gaming" ? "Power-Up Station" : "Learning Feed"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {world === "gaming"
              ? "Scroll through knowledge power-ups to level up!"
              : "Discover concepts, tips, and challenges to enhance your skills."}
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleRefresh}
          disabled={isRefreshing}
          data-testid="button-refresh-feed"
          className="gap-2"
        >
          <RefreshCw
            className={cn("h-4 w-4", isRefreshing && "animate-spin")}
          />
          Refresh
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="w-full flex-wrap h-auto gap-1 bg-transparent p-0">
          {feedTypes.map((type) => {
            const Icon = type.icon;
            const count = type.id === "all" 
              ? mockFeedCards.length 
              : mockFeedCards.filter(c => c.type === type.id).length;
            
            return (
              <TabsTrigger
                key={type.id}
                value={type.id}
                data-testid={`feed-tab-${type.id}`}
                className={cn(
                  "flex-1 min-w-[100px] data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
                  world === "gaming" && "data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary"
                )}
              >
                <Icon className="h-4 w-4 mr-1.5" />
                {type.label}
                <Badge
                  variant="secondary"
                  className="ml-1.5 h-5 w-5 p-0 flex items-center justify-center text-xs"
                >
                  {count}
                </Badge>
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredCards.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <div
                  className={cn(
                    "mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-4",
                    world === "gaming"
                      ? "bg-gradient-to-br from-primary/20 to-secondary/20"
                      : "bg-muted"
                  )}
                >
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">No content found</h3>
                <p className="text-sm text-muted-foreground">
                  Check back later for new content.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredCards.map((card, index) => (
                <div
                  key={card.id}
                  className={cn(
                    "animate-slide-in-up",
                    `stagger-${Math.min(index + 1, 5)}`
                  )}
                  style={{ animationFillMode: "both" }}
                >
                  <FeedCard
                    card={card}
                    topicName={card.topicId ? topics[card.topicId] : undefined}
                    isBookmarked={bookmarkedCards.includes(card.id)}
                    onBookmark={() => toggleBookmark(card.id)}
                    onAddToToday={() => {}}
                    onShare={() => {}}
                  />
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {world === "gaming" && (
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Daily Streak Bonus!</h3>
                <p className="text-sm text-muted-foreground">
                  You've viewed 8 cards today. Keep scrolling to earn bonus XP!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

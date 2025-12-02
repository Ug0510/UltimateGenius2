import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { RecapCard } from "@/components/recap-card";
import { TopicChipGroup } from "@/components/topic-chip";
import {
  Search,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Filter,
  ChevronDown,
  Layers,
} from "lucide-react";
import type { RecapCard as RecapCardType } from "@shared/schema";

const topics = [
  { id: "arrays", name: "Arrays" },
  { id: "strings", name: "Strings" },
  { id: "linked_lists", name: "Linked Lists" },
  { id: "trees", name: "Trees" },
  { id: "graphs", name: "Graphs" },
  { id: "dp", name: "Dynamic Programming" },
  { id: "sorting", name: "Sorting" },
  { id: "searching", name: "Searching" },
  { id: "hashing", name: "Hashing" },
  { id: "stack_queue", name: "Stack & Queue" },
];

const mockRecapCards: RecapCardType[] = [
  {
    id: "1",
    topicId: "arrays",
    title: "Two Pointer Technique",
    content: "The two-pointer technique is an effective way to search for pairs in a sorted array. It works by maintaining two indices - one at the start and one at the end - and adjusting them based on the problem requirements. This approach often reduces time complexity from O(n\u00B2) to O(n).",
    codeExample: `function twoSum(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [-1, -1];
}`,
    difficulty: "easy",
    order: 1,
  },
  {
    id: "2",
    topicId: "trees",
    title: "Binary Search Tree Properties",
    content: "A Binary Search Tree (BST) is a node-based binary tree data structure where each node has at most two children. For any node, all elements in the left subtree are smaller, and all elements in the right subtree are greater. This property enables efficient searching, insertion, and deletion operations.",
    codeExample: `class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

function search(root, val) {
  if (!root || root.val === val) return root;
  if (val < root.val) return search(root.left, val);
  return search(root.right, val);
}`,
    difficulty: "medium",
    order: 2,
  },
  {
    id: "3",
    topicId: "dp",
    title: "Introduction to Dynamic Programming",
    content: "Dynamic Programming (DP) is an algorithmic technique for solving optimization problems by breaking them down into simpler subproblems. It's applicable when the problem has overlapping subproblems and optimal substructure. The key is to store the results of subproblems to avoid redundant computation.",
    codeExample: `// Fibonacci with memoization
function fib(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fib(n-1, memo) + fib(n-2, memo);
  return memo[n];
}`,
    difficulty: "hard",
    order: 3,
  },
  {
    id: "4",
    topicId: "hashing",
    title: "Hash Map Fundamentals",
    content: "Hash maps (or hash tables) provide O(1) average-case lookup, insertion, and deletion. They work by using a hash function to compute an index into an array of buckets. Understanding collision resolution strategies like chaining and open addressing is crucial for interviews.",
    codeExample: `const map = new Map();
map.set('key', 'value');
map.get('key'); // 'value'
map.has('key'); // true
map.delete('key');`,
    difficulty: "easy",
    order: 4,
  },
  {
    id: "5",
    topicId: "graphs",
    title: "Graph Traversal: BFS vs DFS",
    content: "BFS (Breadth-First Search) explores nodes level by level using a queue, making it ideal for finding shortest paths in unweighted graphs. DFS (Depth-First Search) uses a stack (or recursion) to explore as far as possible before backtracking, useful for detecting cycles and topological sorting.",
    codeExample: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const node = queue.shift();
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}`,
    difficulty: "medium",
    order: 5,
  },
];

export default function LearnPage() {
  const { world } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [bookmarkedCards, setBookmarkedCards] = useState<string[]>(["2"]);
  const [completedCards, setCompletedCards] = useState<string[]>(["1"]);

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const toggleBookmark = (cardId: string) => {
    setBookmarkedCards((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const toggleComplete = (cardId: string) => {
    setCompletedCards((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const filteredCards = mockRecapCards.filter((card) => {
    const matchesSearch =
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic = selectedTopics.length === 0 || selectedTopics.includes(card.topicId);
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "bookmarked" && bookmarkedCards.includes(card.id)) ||
      (activeTab === "completed" && completedCards.includes(card.id));
    return matchesSearch && matchesTopic && matchesTab;
  });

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
            {world === "gaming" ? "Knowledge Vault" : "Learn"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {world === "gaming"
              ? "Unlock powerful DSA concepts and level up your skills!"
              : "Browse and study DSA concepts with recap cards."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search concepts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-concepts"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setShowFilters(!showFilters)}
            data-testid="button-toggle-filters"
            className={cn(showFilters && "bg-accent")}
          >
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {showFilters && (
        <Card className="animate-slide-in-down">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Layers className="h-4 w-4" />
              Filter by Topic
            </CardTitle>
          </CardHeader>
          <CardContent>
            <TopicChipGroup
              topics={topics}
              selectedTopics={selectedTopics}
              onToggle={toggleTopic}
            />
            {selectedTopics.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedTopics([])}
                className="mt-3"
              >
                Clear filters
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-flex">
          <TabsTrigger value="all" data-testid="tab-all-cards">
            <BookOpen className="h-4 w-4 mr-2" />
            All ({mockRecapCards.length})
          </TabsTrigger>
          <TabsTrigger value="bookmarked" data-testid="tab-bookmarked-cards">
            <Bookmark className="h-4 w-4 mr-2" />
            Saved ({bookmarkedCards.length})
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed-cards">
            <CheckCircle2 className="h-4 w-4 mr-2" />
            Completed ({completedCards.length})
          </TabsTrigger>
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
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">No cards found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search or filters.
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
                  <RecapCard
                    card={card}
                    topicName={topics.find((t) => t.id === card.topicId)?.name || card.topicId}
                    isBookmarked={bookmarkedCards.includes(card.id)}
                    isCompleted={completedCards.includes(card.id)}
                    onBookmark={() => toggleBookmark(card.id)}
                    onMarkComplete={() => toggleComplete(card.id)}
                    onView={() => {}}
                  />
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

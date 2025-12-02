import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { SubmissionCard } from "@/components/submission-card";
import { DifficultyBadge } from "@/components/difficulty-badge";
import {
  Plus,
  Search,
  Filter,
  Code,
  Clock,
  Star,
  AlertTriangle,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import type { LeetCodeSubmission } from "@shared/schema";

const mockSubmissions: LeetCodeSubmission[] = [
  {
    id: "1",
    userId: "user1",
    title: "Two Sum",
    problemLink: "https://leetcode.com/problems/two-sum/",
    platform: "leetcode",
    difficulty: "easy",
    timeTaken: 15,
    approach: "Hash map for O(n) lookup",
    confidence: 5,
    notes: "Classic problem, good for practicing hash maps",
    isWeakTopic: false,
    topicId: "hashing",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "2",
    userId: "user1",
    title: "Binary Tree Level Order Traversal",
    problemLink: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    platform: "leetcode",
    difficulty: "medium",
    timeTaken: 35,
    approach: "BFS with queue, process level by level",
    confidence: 4,
    notes: "Remember to track level boundaries",
    isWeakTopic: false,
    topicId: "trees",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: "3",
    userId: "user1",
    title: "Longest Increasing Subsequence",
    problemLink: "https://leetcode.com/problems/longest-increasing-subsequence/",
    platform: "leetcode",
    difficulty: "medium",
    timeTaken: 50,
    approach: "DP with O(n^2) initially, can optimize with binary search",
    confidence: 3,
    notes: "Need to practice more DP problems",
    isWeakTopic: true,
    topicId: "dp",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: "4",
    userId: "user1",
    title: "Merge K Sorted Lists",
    problemLink: "https://leetcode.com/problems/merge-k-sorted-lists/",
    platform: "leetcode",
    difficulty: "hard",
    timeTaken: 45,
    approach: "Min heap to always get the smallest element",
    confidence: 3,
    notes: "Tricky edge cases with empty lists",
    isWeakTopic: true,
    topicId: "heap",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
  {
    id: "5",
    userId: "user1",
    title: "Valid Parentheses",
    problemLink: "https://leetcode.com/problems/valid-parentheses/",
    platform: "leetcode",
    difficulty: "easy",
    timeTaken: 10,
    approach: "Stack-based approach, push opening, pop on closing",
    confidence: 5,
    notes: "",
    isWeakTopic: false,
    topicId: "stack_queue",
    submittedAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
  },
];

const platforms = ["leetcode", "hackerrank", "codeforces", "codechef", "other"];
const difficulties = ["easy", "medium", "hard"];

export default function TrackPage() {
  const { world } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [newSubmission, setNewSubmission] = useState({
    title: "",
    problemLink: "",
    platform: "leetcode",
    difficulty: "medium",
    timeTaken: 30,
    approach: "",
    confidence: 3,
    notes: "",
    isWeakTopic: false,
  });

  const filteredSubmissions = mockSubmissions.filter((sub) => {
    const matchesSearch = sub.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = difficultyFilter === "all" || sub.difficulty === difficultyFilter;
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "weak" && sub.isWeakTopic);
    return matchesSearch && matchesDifficulty && matchesTab;
  });

  const totalProblems = mockSubmissions.length;
  const weakProblems = mockSubmissions.filter((s) => s.isWeakTopic).length;
  const avgConfidence =
    mockSubmissions.reduce((acc, s) => acc + s.confidence, 0) / totalProblems;
  const avgTime =
    mockSubmissions.reduce((acc, s) => acc + s.timeTaken, 0) / totalProblems;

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
            {world === "gaming" ? "Battle Log" : "Track Progress"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {world === "gaming"
              ? "Record your conquests and analyze your performance!"
              : "Log your problem-solving journey with detailed reflections."}
          </p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button
              data-testid="button-add-submission"
              className={cn(
                "gap-2",
                world === "gaming" &&
                  "bg-gradient-to-r from-primary to-secondary text-white"
              )}
            >
              <Plus className="h-4 w-4" />
              Add Submission
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {world === "gaming" ? "Log Your Victory" : "Add Submission"}
              </DialogTitle>
              <DialogDescription>
                Record your problem-solving attempt with reflection details.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Problem Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Two Sum"
                  value={newSubmission.title}
                  onChange={(e) =>
                    setNewSubmission((prev) => ({ ...prev, title: e.target.value }))
                  }
                  data-testid="input-problem-title"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="link">Problem Link</Label>
                <Input
                  id="link"
                  placeholder="https://leetcode.com/problems/..."
                  value={newSubmission.problemLink}
                  onChange={(e) =>
                    setNewSubmission((prev) => ({ ...prev, problemLink: e.target.value }))
                  }
                  data-testid="input-problem-link"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Platform</Label>
                  <Select
                    value={newSubmission.platform}
                    onValueChange={(v) =>
                      setNewSubmission((prev) => ({ ...prev, platform: v }))
                    }
                  >
                    <SelectTrigger data-testid="select-platform">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {platforms.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p.charAt(0).toUpperCase() + p.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label>Difficulty</Label>
                  <Select
                    value={newSubmission.difficulty}
                    onValueChange={(v) =>
                      setNewSubmission((prev) => ({ ...prev, difficulty: v }))
                    }
                  >
                    <SelectTrigger data-testid="select-difficulty">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d.charAt(0).toUpperCase() + d.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label>Time Taken: {newSubmission.timeTaken} minutes</Label>
                <Slider
                  value={[newSubmission.timeTaken]}
                  onValueChange={([v]) =>
                    setNewSubmission((prev) => ({ ...prev, timeTaken: v }))
                  }
                  min={5}
                  max={180}
                  step={5}
                  data-testid="slider-time-taken"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="approach">Approach Used</Label>
                <Textarea
                  id="approach"
                  placeholder="Describe your approach..."
                  value={newSubmission.approach}
                  onChange={(e) =>
                    setNewSubmission((prev) => ({ ...prev, approach: e.target.value }))
                  }
                  data-testid="input-approach"
                />
              </div>

              <div className="grid gap-2">
                <Label>
                  Confidence Level: {newSubmission.confidence}/5
                </Label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() =>
                        setNewSubmission((prev) => ({ ...prev, confidence: star }))
                      }
                      data-testid={`star-${star}`}
                      className="p-1"
                    >
                      <Star
                        className={cn(
                          "h-6 w-6 transition-colors",
                          star <= newSubmission.confidence
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/30 hover:text-amber-400/50"
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="notes">Notes (optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any additional notes..."
                  value={newSubmission.notes}
                  onChange={(e) =>
                    setNewSubmission((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  data-testid="input-notes"
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  <Label htmlFor="weak-topic" className="cursor-pointer">
                    Mark as weak topic
                  </Label>
                </div>
                <Switch
                  id="weak-topic"
                  checked={newSubmission.isWeakTopic}
                  onCheckedChange={(v) =>
                    setNewSubmission((prev) => ({ ...prev, isWeakTopic: v }))
                  }
                  data-testid="switch-weak-topic"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => setIsAddDialogOpen(false)}
                data-testid="button-save-submission"
                className={cn(
                  world === "gaming" &&
                    "bg-gradient-to-r from-primary to-secondary text-white"
                )}
              >
                Save Submission
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                <span className="font-medium">Total</span>
              </div>
              <span className={cn("text-2xl font-bold", world === "gaming" && "gradient-text")}>
                {totalProblems}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                <span className="font-medium">Weak</span>
              </div>
              <span className="text-2xl font-bold">{weakProblems}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-400" />
                <span className="font-medium">Avg Confidence</span>
              </div>
              <span className="text-2xl font-bold">{avgConfidence.toFixed(1)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">Avg Time</span>
              </div>
              <span className="text-2xl font-bold">{Math.round(avgTime)}m</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search submissions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-submissions"
          />
        </div>

        <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
          <SelectTrigger className="w-full md:w-40" data-testid="filter-difficulty">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Difficulties</SelectItem>
            <SelectItem value="easy">Easy</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="hard">Hard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 lg:w-auto lg:inline-flex">
          <TabsTrigger value="all" data-testid="tab-all-submissions">
            All ({mockSubmissions.length})
          </TabsTrigger>
          <TabsTrigger value="weak" data-testid="tab-weak-submissions">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Weak Topics ({weakProblems})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredSubmissions.length === 0 ? (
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
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">No submissions found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters or add a new submission.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredSubmissions.map((submission, index) => (
                <div
                  key={submission.id}
                  className={cn(
                    "animate-slide-in-up",
                    `stagger-${Math.min(index + 1, 5)}`
                  )}
                  style={{ animationFillMode: "both" }}
                >
                  <SubmissionCard
                    submission={submission}
                    topicName={
                      submission.topicId
                        ? submission.topicId.charAt(0).toUpperCase() +
                          submission.topicId.slice(1).replace(/_/g, " ")
                        : undefined
                    }
                    onClick={() => {}}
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

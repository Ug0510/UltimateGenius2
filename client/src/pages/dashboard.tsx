import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressRing } from "@/components/progress-ring";
import { StreakCounter } from "@/components/streak-counter";
import { StatsCard } from "@/components/stats-card";
import { TaskCard } from "@/components/task-card";
import { DifficultyBadge } from "@/components/difficulty-badge";
import { useLocation, Link } from "wouter";
import {
  ArrowRight,
  Brain,
  Target,
  Clock,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  Trophy,
  Flame,
  Zap,
  ChevronRight,
} from "lucide-react";
import type { Task } from "@shared/schema";

const mockTasks: Task[] = [
  {
    id: "1",
    userId: "user1",
    type: "recap",
    title: "Understanding Binary Search Trees",
    description: "Learn the fundamental concepts of BST including insertion, deletion, and traversal operations.",
    topicId: "trees",
    difficulty: "medium",
    status: "not_started",
    estimatedTime: 15,
    scheduledDate: new Date().toISOString(),
    order: 1,
  },
  {
    id: "2",
    userId: "user1",
    type: "quiz",
    title: "Array Manipulation Quiz",
    description: "Test your knowledge on array operations including sorting, searching, and two-pointer techniques.",
    topicId: "arrays",
    difficulty: "easy",
    status: "in_progress",
    estimatedTime: 10,
    scheduledDate: new Date().toISOString(),
    order: 2,
  },
  {
    id: "3",
    userId: "user1",
    type: "problem",
    title: "Two Sum Problem",
    description: "Classic problem to find two numbers that add up to a target value. Practice hash map usage.",
    topicId: "hashing",
    difficulty: "easy",
    status: "completed",
    estimatedTime: 20,
    scheduledDate: new Date().toISOString(),
    completedAt: new Date().toISOString(),
    order: 3,
  },
];

const weakTopics = ["Dynamic Programming", "Graphs", "Trees"];

const motivationalQuotes = [
  "Every expert was once a beginner. Keep going!",
  "The only way to learn DSA is to practice DSA.",
  "Small daily improvements lead to stunning results.",
];

export default function Dashboard() {
  const { world } = useTheme();
  const [, setLocation] = useLocation();

  const currentStreak = 7;
  const weeklyProgress = 68;
  const totalSolved = 42;
  const avgConfidence = 3.8;

  const todayTasks = mockTasks.slice(0, 3);
  const completedToday = todayTasks.filter((t) => t.status === "completed").length;
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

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
            {world === "gaming" ? "Welcome back, Champion!" : "Welcome back"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {world === "gaming"
              ? "Ready to level up your DSA skills?"
              : "Here's your learning progress for today."}
          </p>
        </div>
        <StreakCounter streak={currentStreak} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Weekly Progress"
          value={`${weeklyProgress}%`}
          subtitle="of weekly goal"
          icon={<Target className="h-5 w-5" />}
          trend="up"
          trendValue="+12% from last week"
        />
        <StatsCard
          title="Problems Solved"
          value={totalSolved}
          subtitle="total problems"
          icon={<Trophy className="h-5 w-5" />}
          trend="up"
          trendValue="+5 this week"
        />
        <StatsCard
          title="Avg Confidence"
          value={avgConfidence.toFixed(1)}
          subtitle="out of 5.0"
          icon={<Sparkles className="h-5 w-5" />}
          trend="up"
          trendValue="+0.3 improvement"
        />
        <StatsCard
          title="Study Time"
          value="2.5h"
          subtitle="today"
          icon={<Clock className="h-5 w-5" />}
          trend="neutral"
          trendValue="On track"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card
            className={cn(
              "overflow-hidden",
              world === "gaming" && "border-primary/20"
            )}
          >
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-3">
              <div>
                <CardTitle
                  className={cn(
                    world === "gaming" ? "text-xl" : "text-lg"
                  )}
                >
                  Today's Tasks
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {completedToday} of {todayTasks.length} tasks completed
                </p>
              </div>
              <Link href="/tasks">
                <Button variant="ghost" size="sm" data-testid="link-view-all-tasks">
                  View All
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {todayTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  topicName={task.topicId.charAt(0).toUpperCase() + task.topicId.slice(1)}
                  onStart={() => setLocation(`/tasks/${task.id}`)}
                  onComplete={() => {}}
                  onSkip={() => {}}
                />
              ))}
            </CardContent>
          </Card>

          <Card
            className={cn(
              world === "gaming" &&
                "border-amber-500/20 bg-gradient-to-r from-amber-500/5 via-transparent to-transparent"
            )}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  className={cn(
                    "h-5 w-5",
                    world === "gaming" ? "text-amber-400" : "text-amber-500"
                  )}
                />
                <CardTitle className={world === "gaming" ? "text-lg" : "text-base"}>
                  {world === "gaming" ? "Boss Battles Ahead" : "Areas to Improve"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {weakTopics.map((topic) => (
                  <Badge
                    key={topic}
                    variant="outline"
                    className={cn(
                      "px-3 py-1",
                      world === "gaming"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                        : "border-amber-500/20 bg-amber-500/5 text-amber-600 dark:text-amber-400"
                    )}
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                {world === "gaming"
                  ? "These topics need more grinding. Complete daily quests to level up!"
                  : "Focus on these topics to improve your overall performance."}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card
            className={cn(
              world === "gaming" && "border-primary/20 overflow-hidden"
            )}
          >
            {world === "gaming" && (
              <div className="h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
            )}
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-base">Weekly Progress</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center pb-6">
              <ProgressRing
                progress={weeklyProgress}
                size={140}
                strokeWidth={10}
                label="completed"
              />
              <p className="text-sm text-muted-foreground mt-4 text-center">
                {world === "gaming"
                  ? `${100 - weeklyProgress}% more to unlock this week's achievement!`
                  : `${100 - weeklyProgress}% remaining to reach your weekly goal.`}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Brain
                  className={cn(
                    "h-5 w-5",
                    world === "gaming" ? "text-primary" : "text-purple-500"
                  )}
                />
                <CardTitle className="text-base">Quiz Recommendation</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Based on your recent activity, try this:
              </p>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                <div>
                  <p className="font-medium text-sm">Dynamic Programming Basics</p>
                  <div className="flex items-center gap-2 mt-1">
                    <DifficultyBadge difficulty="medium" size="sm" showIcon={false} />
                    <span className="text-xs text-muted-foreground">10 questions</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => setLocation("/quiz")}
                  data-testid="button-start-recommended-quiz"
                  className={cn(
                    world === "gaming" &&
                      "bg-gradient-to-r from-primary to-secondary text-white"
                  )}
                >
                  Start
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card
            className={cn(
              world === "gaming"
                ? "border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"
                : "bg-muted/30"
            )}
          >
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                {world === "gaming" ? (
                  <Zap className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                ) : (
                  <Sparkles className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={cn(
                      "font-medium",
                      world === "gaming" ? "text-base" : "text-sm"
                    )}
                  >
                    {world === "gaming" ? "Power-Up" : "Daily Motivation"}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    "{randomQuote}"
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

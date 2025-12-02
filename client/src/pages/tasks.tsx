import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TaskCard } from "@/components/task-card";
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  CheckCircle2,
  Clock,
  ListChecks,
  Target,
} from "lucide-react";
import { format, subDays, addDays } from "date-fns";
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
  {
    id: "4",
    userId: "user1",
    type: "problem",
    title: "Merge Two Sorted Lists",
    description: "Practice linked list manipulation by merging two sorted linked lists.",
    topicId: "linked_lists",
    difficulty: "easy",
    status: "not_started",
    estimatedTime: 25,
    scheduledDate: new Date().toISOString(),
    order: 4,
  },
  {
    id: "5",
    userId: "user1",
    type: "quiz",
    title: "Graph Traversal Concepts",
    description: "Quick quiz on BFS, DFS, and their applications in real-world problems.",
    topicId: "graphs",
    difficulty: "hard",
    status: "not_started",
    estimatedTime: 15,
    scheduledDate: new Date().toISOString(),
    order: 5,
  },
];

export default function TasksPage() {
  const { world } = useTheme();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [activeTab, setActiveTab] = useState("all");

  const filteredTasks = mockTasks.filter((task) => {
    if (activeTab === "all") return true;
    if (activeTab === "pending") return task.status === "not_started" || task.status === "in_progress";
    if (activeTab === "completed") return task.status === "completed";
    return true;
  });

  const completedCount = mockTasks.filter((t) => t.status === "completed").length;
  const progressPercent = (completedCount / mockTasks.length) * 100;
  const totalTime = mockTasks.reduce((acc, t) => acc + t.estimatedTime, 0);
  const completedTime = mockTasks
    .filter((t) => t.status === "completed")
    .reduce((acc, t) => acc + t.estimatedTime, 0);

  const goToYesterday = () => setSelectedDate(subDays(selectedDate, 1));
  const goToTomorrow = () => setSelectedDate(addDays(selectedDate, 1));
  const isToday = format(selectedDate, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");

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
            {world === "gaming" ? "Daily Quests" : "Today's Tasks"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {world === "gaming"
              ? "Complete your quests to gain XP and level up!"
              : "Your personalized learning tasks for the day."}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between p-4 rounded-lg border bg-card">
        <Button
          variant="ghost"
          size="icon"
          onClick={goToYesterday}
          data-testid="button-prev-day"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium">
            {isToday ? "Today" : format(selectedDate, "EEEE, MMM d")}
          </span>
          {isToday && (
            <Badge variant="secondary" className="text-xs">
              {world === "gaming" ? "Active" : "Current"}
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={goToTomorrow}
          data-testid="button-next-day"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <span className="font-medium">Progress</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {completedCount}/{mockTasks.length}
              </span>
            </div>
            <Progress
              value={progressPercent}
              className={cn("h-2", world === "gaming" && "bg-muted")}
            />
            {world === "gaming" && (
              <div
                className="h-2 rounded-full mt-[-8px] opacity-50"
                style={{
                  width: `${progressPercent}%`,
                  background: "linear-gradient(90deg, hsl(280 100% 60%), hsl(190 100% 50%))",
                  filter: "blur(4px)",
                }}
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="font-medium">Completed</span>
              </div>
              <span className={cn("text-2xl font-bold", world === "gaming" && "gradient-text")}>
                {completedCount}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">Time</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {completedTime}/{totalTime} min
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-flex">
          <TabsTrigger value="all" data-testid="tab-all-tasks">
            <ListChecks className="h-4 w-4 mr-2" />
            All ({mockTasks.length})
          </TabsTrigger>
          <TabsTrigger value="pending" data-testid="tab-pending-tasks">
            Pending ({mockTasks.filter((t) => t.status !== "completed").length})
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="tab-completed-tasks">
            Completed ({completedCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredTasks.length === 0 ? (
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
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">
                  {activeTab === "completed" ? "No completed tasks yet" : "All caught up!"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {activeTab === "completed"
                    ? "Complete some tasks to see them here."
                    : world === "gaming"
                    ? "You've conquered all your quests!"
                    : "You've completed all pending tasks."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredTasks.map((task, index) => (
                <div
                  key={task.id}
                  className={cn(
                    "animate-slide-in-up",
                    `stagger-${Math.min(index + 1, 5)}`
                  )}
                  style={{ animationFillMode: "both" }}
                >
                  <TaskCard
                    task={task}
                    topicName={task.topicId.charAt(0).toUpperCase() + task.topicId.slice(1).replace(/_/g, " ")}
                    onStart={() => {}}
                    onComplete={() => {}}
                    onSkip={() => {}}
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

import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatsCard } from "@/components/stats-card";
import { StreakCounter } from "@/components/streak-counter";
import { HeatmapCalendar } from "@/components/heatmap-calendar";
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Brain,
  Trophy,
  AlertTriangle,
  CheckCircle2,
  Download,
  Share2,
  ChevronRight,
  Flame,
  Zap,
  Star,
} from "lucide-react";
import { subDays, format } from "date-fns";

const generateHeatmapData = () => {
  const data = [];
  for (let i = 0; i < 140; i++) {
    const date = subDays(new Date(), i);
    const count = Math.random() > 0.3 ? Math.floor(Math.random() * 8) : 0;
    data.push({
      date: format(date, "yyyy-MM-dd"),
      count,
    });
  }
  return data;
};

const heatmapData = generateHeatmapData();

const weakTopics = [
  { name: "Dynamic Programming", problems: 12, avgConfidence: 2.5 },
  { name: "Graphs", problems: 8, avgConfidence: 2.8 },
  { name: "Trees", problems: 15, avgConfidence: 3.0 },
];

const strongTopics = [
  { name: "Arrays", problems: 45, avgConfidence: 4.5 },
  { name: "Hashing", problems: 28, avgConfidence: 4.3 },
  { name: "Strings", problems: 32, avgConfidence: 4.1 },
];

const weeklyStats = [
  { day: "Mon", problems: 4, time: 45 },
  { day: "Tue", problems: 3, time: 35 },
  { day: "Wed", problems: 5, time: 60 },
  { day: "Thu", problems: 2, time: 25 },
  { day: "Fri", problems: 4, time: 50 },
  { day: "Sat", problems: 6, time: 75 },
  { day: "Sun", problems: 3, time: 40 },
];

export default function InsightsPage() {
  const { world } = useTheme();

  const currentStreak = 7;
  const longestStreak = 14;
  const totalProblems = 142;
  const avgConfidence = 3.8;
  const avgTimePerProblem = 28;
  const weeklyGoal = 20;
  const weeklyProgress = 27;
  const quizzesTaken = 24;
  const avgQuizScore = 82;

  const maxProblems = Math.max(...weeklyStats.map((s) => s.problems));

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
            {world === "gaming" ? "Battle Statistics" : "Insights & Analytics"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {world === "gaming"
              ? "Analyze your performance and find your path to mastery!"
              : "Track your progress and identify areas for improvement."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" data-testid="button-export">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" data-testid="button-share">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Current Streak"
          value={`${currentStreak} days`}
          icon={<Flame className="h-5 w-5" />}
          trend="up"
          trendValue="Best: 14 days"
        />
        <StatsCard
          title="Problems Solved"
          value={totalProblems}
          subtitle="lifetime"
          icon={<Trophy className="h-5 w-5" />}
          trend="up"
          trendValue="+27 this week"
        />
        <StatsCard
          title="Avg. Confidence"
          value={avgConfidence.toFixed(1)}
          subtitle="out of 5.0"
          icon={<Star className="h-5 w-5" />}
          trend="up"
          trendValue="+0.3 from last month"
        />
        <StatsCard
          title="Avg. Time/Problem"
          value={`${avgTimePerProblem}m`}
          subtitle="per problem"
          icon={<Clock className="h-5 w-5" />}
          trend="down"
          trendValue="-5m improvement"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-2">
            <CardTitle className={world === "gaming" ? "text-lg" : "text-base"}>
              Activity Heatmap
            </CardTitle>
            <Badge variant="secondary" className="font-normal">
              Last 20 weeks
            </Badge>
          </CardHeader>
          <CardContent>
            <HeatmapCalendar data={heatmapData} weeks={20} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className={world === "gaming" ? "text-lg" : "text-base"}>
              Weekly Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Weekly Goal</span>
                <span className="font-medium">
                  {weeklyProgress}/{weeklyGoal} problems
                </span>
              </div>
              <Progress
                value={(weeklyProgress / weeklyGoal) * 100}
                className="h-2"
              />
              {weeklyProgress >= weeklyGoal && (
                <p
                  className={cn(
                    "text-xs",
                    world === "gaming" ? "text-primary" : "text-green-600 dark:text-green-400"
                  )}
                >
                  {world === "gaming"
                    ? "Goal crushed! You're a legend!"
                    : "Weekly goal achieved!"}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">This Week</p>
              <div className="flex items-end justify-between gap-1 h-24">
                {weeklyStats.map((stat) => (
                  <div
                    key={stat.day}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <div
                      className={cn(
                        "w-full rounded-t transition-all",
                        world === "gaming"
                          ? "bg-gradient-to-t from-primary/60 to-primary"
                          : "bg-primary"
                      )}
                      style={{
                        height: `${(stat.problems / maxProblems) * 100}%`,
                        minHeight: stat.problems > 0 ? "8px" : "2px",
                      }}
                    />
                    <span className="text-xs text-muted-foreground">
                      {stat.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card
          className={cn(
            world === "gaming" && "border-amber-500/20"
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
                {world === "gaming" ? "Boss Battles (Weak Topics)" : "Areas to Improve"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {weakTopics.map((topic) => (
              <div
                key={topic.name}
                className="flex items-center justify-between p-3 rounded-lg bg-amber-500/5 border border-amber-500/10"
              >
                <div>
                  <p className="font-medium text-sm">{topic.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {topic.problems} problems solved
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "h-3 w-3",
                          star <= topic.avgConfidence
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/20"
                        )}
                      />
                    ))}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground pt-2">
              {world === "gaming"
                ? "Defeat these bosses to level up your skills!"
                : "Focus on these topics to improve your overall score."}
            </p>
          </CardContent>
        </Card>

        <Card
          className={cn(
            world === "gaming" && "border-green-500/20"
          )}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2
                className={cn(
                  "h-5 w-5",
                  world === "gaming" ? "text-green-400" : "text-green-500"
                )}
              />
              <CardTitle className={world === "gaming" ? "text-lg" : "text-base"}>
                {world === "gaming" ? "Mastered Skills" : "Strong Topics"}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {strongTopics.map((topic) => (
              <div
                key={topic.name}
                className="flex items-center justify-between p-3 rounded-lg bg-green-500/5 border border-green-500/10"
              >
                <div>
                  <p className="font-medium text-sm">{topic.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {topic.problems} problems solved
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "h-3 w-3",
                          star <= topic.avgConfidence
                            ? "fill-green-400 text-green-400"
                            : "text-muted-foreground/20"
                        )}
                      />
                    ))}
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </div>
              </div>
            ))}
            <p className="text-xs text-muted-foreground pt-2">
              {world === "gaming"
                ? "You've conquered these challenges!"
                : "Keep maintaining your proficiency in these areas."}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className={world === "gaming" ? "text-lg" : "text-base"}>
            Quiz Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <Brain className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p
                className={cn(
                  "text-3xl font-bold",
                  world === "gaming" && "gradient-text"
                )}
              >
                {quizzesTaken}
              </p>
              <p className="text-sm text-muted-foreground">Quizzes Taken</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <Target className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p
                className={cn(
                  "text-3xl font-bold",
                  world === "gaming" && "gradient-text"
                )}
              >
                {avgQuizScore}%
              </p>
              <p className="text-sm text-muted-foreground">Average Score</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-muted/50">
              <Zap className="h-8 w-8 mx-auto mb-2 text-primary" />
              <p
                className={cn(
                  "text-3xl font-bold",
                  world === "gaming" && "gradient-text"
                )}
              >
                {quizzesTaken * avgQuizScore}
              </p>
              <p className="text-sm text-muted-foreground">
                {world === "gaming" ? "Total XP Earned" : "Points Earned"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

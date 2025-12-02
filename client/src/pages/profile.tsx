import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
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
import { StreakCounter } from "@/components/streak-counter";
import {
  User,
  Edit,
  Trophy,
  Target,
  Clock,
  Calendar,
  Star,
  Flame,
  Zap,
  ExternalLink,
  Check,
  Sparkles,
} from "lucide-react";

const achievements = [
  { id: "1", name: "First Steps", description: "Complete your first task", unlocked: true },
  { id: "2", name: "Week Warrior", description: "Maintain a 7-day streak", unlocked: true },
  { id: "3", name: "Quiz Master", description: "Score 100% on any quiz", unlocked: true },
  { id: "4", name: "Problem Solver", description: "Solve 50 problems", unlocked: false },
  { id: "5", name: "Consistency King", description: "30-day streak", unlocked: false },
  { id: "6", name: "DSA Champion", description: "Complete all topics", unlocked: false },
];

export default function ProfilePage() {
  const { world } = useTheme();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isPrefsDialogOpen, setIsPrefsDialogOpen] = useState(false);

  const [profile, setProfile] = useState({
    name: "Alex Chen",
    username: "alexchen",
    email: "alex@example.com",
    bio: "Software engineer passionate about DSA and competitive programming. Learning one algorithm at a time!",
    leetcodeHandle: "alex_dsa",
    avatarUrl: "",
  });

  const [preferences, setPreferences] = useState({
    goal: "interview_prep",
    skillLevel: "intermediate",
    dailyTime: 45,
    studyWindow: "evening",
  });

  const stats = {
    level: 12,
    xp: 2450,
    xpToNextLevel: 3000,
    currentStreak: 7,
    longestStreak: 14,
    problemsSolved: 142,
    quizzesTaken: 24,
    avgConfidence: 3.8,
  };

  const levelProgress = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      <Card className={cn(world === "gaming" && "overflow-hidden")}>
        {world === "gaming" && (
          <div className="h-24 bg-gradient-to-r from-primary via-secondary to-primary" />
        )}
        <CardContent className={cn("pt-6", world === "gaming" && "-mt-12")}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar
              className={cn(
                "h-24 w-24 border-4",
                world === "gaming"
                  ? "border-background shadow-neon"
                  : "border-background shadow-lg"
              )}
            >
              <AvatarImage src={profile.avatarUrl} />
              <AvatarFallback
                className={cn(
                  "text-2xl font-bold",
                  world === "gaming"
                    ? "bg-gradient-to-br from-primary to-secondary text-white"
                    : "bg-primary text-primary-foreground"
                )}
              >
                {profile.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                <h1
                  className={cn(
                    "font-bold",
                    world === "gaming" ? "text-2xl gradient-text" : "text-xl"
                  )}
                >
                  {profile.name}
                </h1>
                <Badge
                  variant="secondary"
                  className={cn(
                    "w-fit",
                    world === "gaming" && "bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/30"
                  )}
                >
                  {world === "gaming" ? (
                    <>
                      <Zap className="h-3 w-3 mr-1" />
                      Level {stats.level}
                    </>
                  ) : (
                    <>Intermediate</>
                  )}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">@{profile.username}</p>
              <p className="text-sm text-muted-foreground line-clamp-2 max-w-lg">
                {profile.bio}
              </p>
              {profile.leetcodeHandle && (
                <a
                  href={`https://leetcode.com/${profile.leetcodeHandle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-2"
                >
                  <ExternalLink className="h-3 w-3" />
                  LeetCode: {profile.leetcodeHandle}
                </a>
              )}
            </div>

            <div className="flex gap-2">
              <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" data-testid="button-edit-profile">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                    <DialogDescription>
                      Update your personal information.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, name: e.target.value }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={profile.bio}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, bio: e.target.value }))
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="leetcode">LeetCode Handle</Label>
                      <Input
                        id="leetcode"
                        value={profile.leetcodeHandle}
                        onChange={(e) =>
                          setProfile((prev) => ({ ...prev, leetcodeHandle: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setIsEditDialogOpen(false)}>Save</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {world === "gaming" && (
            <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 border border-primary/20">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <span className="font-medium">Level {stats.level}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {stats.xp} / {stats.xpToNextLevel} XP
                </span>
              </div>
              <div className="relative">
                <Progress value={levelProgress} className="h-3" />
                <div
                  className="absolute top-0 left-0 h-3 rounded-full opacity-50"
                  style={{
                    width: `${levelProgress}%`,
                    background: "linear-gradient(90deg, hsl(280 100% 60%), hsl(190 100% 50%))",
                    filter: "blur(4px)",
                  }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {stats.xpToNextLevel - stats.xp} XP to Level {stats.level + 1}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6 text-center">
            <Flame className="h-8 w-8 mx-auto mb-2 text-orange-500" />
            <p className={cn("text-3xl font-bold", world === "gaming" && "gradient-text")}>
              {stats.currentStreak}
            </p>
            <p className="text-sm text-muted-foreground">Day Streak</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-amber-500" />
            <p className={cn("text-3xl font-bold", world === "gaming" && "gradient-text")}>
              {stats.problemsSolved}
            </p>
            <p className="text-sm text-muted-foreground">Problems Solved</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <Target className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className={cn("text-3xl font-bold", world === "gaming" && "gradient-text")}>
              {stats.quizzesTaken}
            </p>
            <p className="text-sm text-muted-foreground">Quizzes Taken</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6 text-center">
            <Star className="h-8 w-8 mx-auto mb-2 text-amber-400" />
            <p className={cn("text-3xl font-bold", world === "gaming" && "gradient-text")}>
              {stats.avgConfidence.toFixed(1)}
            </p>
            <p className="text-sm text-muted-foreground">Avg. Confidence</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <CardTitle className={world === "gaming" ? "text-lg" : "text-base"}>
            {world === "gaming" ? "Achievements Unlocked" : "Achievements"}
          </CardTitle>
          <Badge variant="secondary">
            {achievements.filter(a => a.unlocked).length}/{achievements.length}
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border transition-all",
                  achievement.unlocked
                    ? world === "gaming"
                      ? "bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30"
                      : "bg-primary/5 border-primary/20"
                    : "bg-muted/30 border-transparent opacity-60"
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                    achievement.unlocked
                      ? world === "gaming"
                        ? "bg-gradient-to-br from-primary to-secondary text-white"
                        : "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {achievement.unlocked ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Trophy className="h-5 w-5" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-sm">{achievement.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <CardTitle className={world === "gaming" ? "text-lg" : "text-base"}>
            Learning Preferences
          </CardTitle>
          <Dialog open={isPrefsDialogOpen} onOpenChange={setIsPrefsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" data-testid="button-edit-preferences">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Preferences</DialogTitle>
                <DialogDescription>
                  Customize your learning experience.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Learning Goal</Label>
                  <Select
                    value={preferences.goal}
                    onValueChange={(v) =>
                      setPreferences((prev) => ({ ...prev, goal: v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="interview_prep">Interview Prep</SelectItem>
                      <SelectItem value="competitive">Competitive Programming</SelectItem>
                      <SelectItem value="learning">General Learning</SelectItem>
                      <SelectItem value="revision">Revision</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Skill Level</Label>
                  <Select
                    value={preferences.skillLevel}
                    onValueChange={(v) =>
                      setPreferences((prev) => ({ ...prev, skillLevel: v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Daily Time Commitment: {preferences.dailyTime} min</Label>
                  <Input
                    type="range"
                    min={15}
                    max={180}
                    step={15}
                    value={preferences.dailyTime}
                    onChange={(e) =>
                      setPreferences((prev) => ({
                        ...prev,
                        dailyTime: parseInt(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Preferred Study Time</Label>
                  <Select
                    value={preferences.studyWindow}
                    onValueChange={(v) =>
                      setPreferences((prev) => ({ ...prev, studyWindow: v }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning</SelectItem>
                      <SelectItem value="afternoon">Afternoon</SelectItem>
                      <SelectItem value="evening">Evening</SelectItem>
                      <SelectItem value="night">Night</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setIsPrefsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsPrefsDialogOpen(false)}>Save</Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3">
              <Target className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Goal</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {preferences.goal.replace(/_/g, " ")}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Skill Level</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {preferences.skillLevel}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Daily Commitment</p>
                <p className="text-sm text-muted-foreground">
                  {preferences.dailyTime} minutes
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Study Window</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {preferences.studyWindow}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

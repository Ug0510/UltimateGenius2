import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { TopicChipGroup } from "@/components/topic-chip";
import {
  Zap,
  Target,
  Clock,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Gamepad2,
  Briefcase,
  Trophy,
  Code,
  BookOpen,
  RefreshCw,
} from "lucide-react";
import { useLocation } from "wouter";

const goals = [
  { id: "interview_prep", label: "Interview Prep", description: "Prepare for tech interviews", icon: Target },
  { id: "competitive", label: "Competitive Programming", description: "Excel in coding competitions", icon: Trophy },
  { id: "learning", label: "General Learning", description: "Learn DSA fundamentals", icon: BookOpen },
  { id: "revision", label: "Revision", description: "Refresh your knowledge", icon: RefreshCw },
];

const skillLevels = [
  { id: "beginner", label: "Beginner", description: "Just starting with DSA" },
  { id: "intermediate", label: "Intermediate", description: "Know the basics, want to improve" },
  { id: "advanced", label: "Advanced", description: "Strong foundation, seeking mastery" },
];

const timeCommitments = [
  { id: 15, label: "15 min", description: "Quick sessions" },
  { id: 30, label: "30 min", description: "Focused practice" },
  { id: 45, label: "45 min", description: "Balanced learning" },
  { id: 60, label: "1 hour", description: "Deep dive" },
  { id: 90, label: "1.5 hours", description: "Intensive study" },
];

const studyWindows = [
  { id: "morning", label: "Morning", description: "6 AM - 12 PM", icon: Sunrise },
  { id: "afternoon", label: "Afternoon", description: "12 PM - 5 PM", icon: Sun },
  { id: "evening", label: "Evening", description: "5 PM - 9 PM", icon: Sunset },
  { id: "night", label: "Night", description: "9 PM - 12 AM", icon: Moon },
];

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
  { id: "heap", name: "Heap" },
  { id: "recursion", name: "Recursion" },
  { id: "backtracking", name: "Backtracking" },
  { id: "greedy", name: "Greedy" },
  { id: "bit_manipulation", name: "Bit Manipulation" },
];

export default function OnboardingPage() {
  const { world, setWorld } = useTheme();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    goal: "",
    skillLevel: "",
    dailyTime: 30,
    studyWindow: "",
    selectedTopics: [] as string[],
    leetcodeHandle: "",
  });

  const steps = [
    { title: "Welcome", description: "Let's personalize your experience" },
    { title: "Choose Your Theme", description: "Select your preferred visual style" },
    { title: "Set Your Goal", description: "What brings you here?" },
    { title: "Skill Level", description: "Where are you in your DSA journey?" },
    { title: "Daily Commitment", description: "How much time can you dedicate?" },
    { title: "Study Window", description: "When do you prefer to learn?" },
    { title: "Select Topics", description: "Choose topics you want to focus on" },
    { title: "LeetCode Handle", description: "Connect your LeetCode profile (optional)" },
    { title: "All Set!", description: "Your personalized plan is ready" },
  ];

  const progress = ((step + 1) / steps.length) * 100;

  const canProceed = () => {
    switch (step) {
      case 2: return !!formData.goal;
      case 3: return !!formData.skillLevel;
      case 4: return !!formData.dailyTime;
      case 5: return !!formData.studyWindow;
      case 6: return formData.selectedTopics.length >= 3;
      default: return true;
    }
  };

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setLocation("/");
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const toggleTopic = (topicId: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedTopics: prev.selectedTopics.includes(topicId)
        ? prev.selectedTopics.filter((id) => id !== topicId)
        : [...prev.selectedTopics, topicId],
    }));
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <div
              className={cn(
                "mx-auto w-20 h-20 rounded-2xl flex items-center justify-center",
                world === "gaming"
                  ? "bg-gradient-to-br from-primary to-secondary"
                  : "bg-primary"
              )}
            >
              <Zap className="h-10 w-10 text-white" />
            </div>
            <div>
              <h2
                className={cn(
                  "text-3xl font-bold mb-2",
                  world === "gaming" && "gradient-text"
                )}
              >
                Welcome to Ultimate Genius
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                {world === "gaming"
                  ? "Get ready to level up your DSA skills and become a coding champion!"
                  : "Your personalized DSA learning companion for consistent, structured practice."}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted">
                <Target className="h-4 w-4 text-primary" />
                <span className="text-sm">Personalized Tasks</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm">Smart Quizzes</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted">
                <Code className="h-4 w-4 text-primary" />
                <span className="text-sm">Progress Tracking</span>
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Choose Your Experience</h2>
              <p className="text-muted-foreground">
                Select a theme that matches your style
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <button
                onClick={() => setWorld("gaming")}
                data-testid="onboarding-theme-gaming"
                className={cn(
                  "relative p-6 rounded-xl border-2 text-left transition-all",
                  world === "gaming"
                    ? "border-primary bg-primary/10 neon-glow-subtle"
                    : "border-border hover:border-primary/50"
                )}
              >
                <Gamepad2 className={cn("h-10 w-10 mb-4", world === "gaming" && "text-primary")} />
                <h3 className="font-bold text-lg mb-1">Gaming Zone</h3>
                <p className="text-sm text-muted-foreground">
                  Vibrant neon aesthetics, XP system, achievements, and level-ups.
                  Perfect for those who love gamified learning!
                </p>
                {world === "gaming" && (
                  <div className="absolute top-4 right-4">
                    <Check className="h-5 w-5 text-primary" />
                  </div>
                )}
              </button>
              <button
                onClick={() => setWorld("professional")}
                data-testid="onboarding-theme-professional"
                className={cn(
                  "relative p-6 rounded-xl border-2 text-left transition-all",
                  world === "professional"
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                )}
              >
                <Briefcase className={cn("h-10 w-10 mb-4", world === "professional" && "text-primary")} />
                <h3 className="font-bold text-lg mb-1">Professional</h3>
                <p className="text-sm text-muted-foreground">
                  Clean, minimal interface focused on productivity.
                  Ideal for serious learners and interview prep.
                </p>
                {world === "professional" && (
                  <div className="absolute top-4 right-4">
                    <Check className="h-5 w-5 text-primary" />
                  </div>
                )}
              </button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">What's Your Goal?</h2>
              <p className="text-muted-foreground">
                This helps us tailor your learning path
              </p>
            </div>
            <div className="grid gap-3">
              {goals.map((goal) => {
                const Icon = goal.icon;
                return (
                  <button
                    key={goal.id}
                    onClick={() => setFormData((prev) => ({ ...prev, goal: goal.id }))}
                    data-testid={`goal-${goal.id}`}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-lg border-2 text-left transition-all",
                      formData.goal === goal.id
                        ? world === "gaming"
                          ? "border-primary bg-primary/10 neon-glow-subtle"
                          : "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <Icon className={cn("h-6 w-6", formData.goal === goal.id && "text-primary")} />
                    <div>
                      <p className="font-medium">{goal.label}</p>
                      <p className="text-sm text-muted-foreground">{goal.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Your Current Level</h2>
              <p className="text-muted-foreground">
                Be honest - this helps us find the right starting point
              </p>
            </div>
            <div className="grid gap-3">
              {skillLevels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setFormData((prev) => ({ ...prev, skillLevel: level.id }))}
                  data-testid={`skill-${level.id}`}
                  className={cn(
                    "p-4 rounded-lg border-2 text-left transition-all",
                    formData.skillLevel === level.id
                      ? world === "gaming"
                        ? "border-primary bg-primary/10 neon-glow-subtle"
                        : "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <p className="font-medium">{level.label}</p>
                  <p className="text-sm text-muted-foreground">{level.description}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Daily Commitment</h2>
              <p className="text-muted-foreground">
                How much time can you dedicate each day?
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {timeCommitments.map((time) => (
                <button
                  key={time.id}
                  onClick={() => setFormData((prev) => ({ ...prev, dailyTime: time.id }))}
                  data-testid={`time-${time.id}`}
                  className={cn(
                    "p-4 rounded-lg border-2 text-center transition-all",
                    formData.dailyTime === time.id
                      ? world === "gaming"
                        ? "border-primary bg-primary/10 neon-glow-subtle"
                        : "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <p className="font-bold text-lg">{time.label}</p>
                  <p className="text-xs text-muted-foreground">{time.description}</p>
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Best Time to Study</h2>
              <p className="text-muted-foreground">
                When are you most productive?
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {studyWindows.map((window) => {
                const Icon = window.icon;
                return (
                  <button
                    key={window.id}
                    onClick={() => setFormData((prev) => ({ ...prev, studyWindow: window.id }))}
                    data-testid={`window-${window.id}`}
                    className={cn(
                      "flex items-center gap-3 p-4 rounded-lg border-2 text-left transition-all",
                      formData.studyWindow === window.id
                        ? world === "gaming"
                          ? "border-primary bg-primary/10 neon-glow-subtle"
                          : "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <Icon className={cn("h-6 w-6", formData.studyWindow === window.id && "text-primary")} />
                    <div>
                      <p className="font-medium">{window.label}</p>
                      <p className="text-xs text-muted-foreground">{window.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Select Topics</h2>
              <p className="text-muted-foreground">
                Choose at least 3 topics you want to focus on
              </p>
            </div>
            <TopicChipGroup
              topics={topics}
              selectedTopics={formData.selectedTopics}
              onToggle={toggleTopic}
            />
            <p className="text-sm text-center text-muted-foreground">
              {formData.selectedTopics.length} topic{formData.selectedTopics.length !== 1 && "s"} selected
              {formData.selectedTopics.length < 3 && ` (minimum 3)`}
            </p>
          </div>
        );

      case 7:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">LeetCode Handle</h2>
              <p className="text-muted-foreground">
                Connect your profile for enhanced tracking (optional)
              </p>
            </div>
            <div className="max-w-sm mx-auto space-y-4">
              <div className="space-y-2">
                <Label htmlFor="leetcode">LeetCode Username</Label>
                <Input
                  id="leetcode"
                  placeholder="your_username"
                  value={formData.leetcodeHandle}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, leetcodeHandle: e.target.value }))
                  }
                  data-testid="input-leetcode-handle"
                />
              </div>
              <p className="text-xs text-muted-foreground text-center">
                You can always add this later in your profile settings.
              </p>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="text-center space-y-6">
            <div
              className={cn(
                "mx-auto w-20 h-20 rounded-2xl flex items-center justify-center",
                world === "gaming"
                  ? "bg-gradient-to-br from-green-500 to-emerald-500"
                  : "bg-green-500"
              )}
            >
              <Check className="h-10 w-10 text-white" />
            </div>
            <div>
              <h2
                className={cn(
                  "text-3xl font-bold mb-2",
                  world === "gaming" && "gradient-text"
                )}
              >
                {world === "gaming" ? "You're Ready to Dominate!" : "You're All Set!"}
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Your personalized DSA learning plan is ready. Let's start your journey to mastery!
              </p>
            </div>
            <Card className="max-w-md mx-auto text-left">
              <CardContent className="pt-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Goal:</span>
                  <span className="font-medium capitalize">{formData.goal.replace(/_/g, " ")}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Level:</span>
                  <span className="font-medium capitalize">{formData.skillLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Daily Time:</span>
                  <span className="font-medium">{formData.dailyTime} minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Topics:</span>
                  <span className="font-medium">{formData.selectedTopics.length} selected</span>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="mb-8">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span>Step {step + 1} of {steps.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            {world === "gaming" && (
              <div
                className="h-2 rounded-full mt-[-8px] opacity-50"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, hsl(280 100% 60%), hsl(190 100% 50%))",
                  filter: "blur(4px)",
                }}
              />
            )}
          </div>

          <div className="min-h-[400px] flex items-center">
            <div className="w-full animate-fade-in">{renderStep()}</div>
          </div>

          <div className="flex items-center justify-between mt-8">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 0}
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              data-testid="button-next"
              className={cn(
                "gap-2",
                world === "gaming" &&
                  canProceed() &&
                  "bg-gradient-to-r from-primary to-secondary text-white"
              )}
            >
              {step === steps.length - 1 ? "Get Started" : "Continue"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

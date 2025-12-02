import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { QuizOption } from "@/components/quiz-option";
import { DifficultyBadge } from "@/components/difficulty-badge";
import {
  Brain,
  Clock,
  Shuffle,
  Timer,
  Trophy,
  Target,
  ArrowRight,
  RotateCcw,
  Share2,
  ChevronRight,
  Zap,
  Flame,
} from "lucide-react";
import type { QuizQuestion } from "@shared/schema";

type QuizMode = "topic" | "mixed" | "timed" | "daily_challenge";

const quizModes: { id: QuizMode; name: string; description: string; icon: typeof Brain }[] = [
  { id: "topic", name: "Topic Quiz", description: "Focus on a specific topic", icon: Target },
  { id: "mixed", name: "Mixed Quiz", description: "Random questions from all topics", icon: Shuffle },
  { id: "timed", name: "Speed Round", description: "Race against the clock", icon: Timer },
  { id: "daily_challenge", name: "Daily Challenge", description: "Today's special quiz", icon: Flame },
];

const mockQuestions: QuizQuestion[] = [
  {
    id: "1",
    topicId: "arrays",
    question: "What is the time complexity of accessing an element in an array by index?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n\u00B2)"],
    correctAnswer: 0,
    explanation: "Array access by index is O(1) because arrays store elements in contiguous memory locations, allowing direct access using the index offset.",
    difficulty: "easy",
  },
  {
    id: "2",
    topicId: "trees",
    question: "In a Binary Search Tree, where would you find the minimum element?",
    options: ["Root node", "Rightmost node", "Leftmost node", "Any leaf node"],
    correctAnswer: 2,
    explanation: "In a BST, smaller elements are always in the left subtree. Therefore, the minimum element is found by traversing left until you reach a node with no left child.",
    difficulty: "easy",
  },
  {
    id: "3",
    topicId: "dp",
    question: "What are the two key properties required for a problem to be solvable by Dynamic Programming?",
    options: [
      "Sorting and searching",
      "Overlapping subproblems and optimal substructure",
      "Divide and conquer",
      "Greedy choice and recursion",
    ],
    correctAnswer: 1,
    explanation: "Dynamic Programming requires overlapping subproblems (same subproblems solved multiple times) and optimal substructure (optimal solution can be constructed from optimal solutions of subproblems).",
    difficulty: "medium",
  },
  {
    id: "4",
    topicId: "graphs",
    question: "Which data structure is used for BFS traversal of a graph?",
    options: ["Stack", "Queue", "Priority Queue", "Array"],
    correctAnswer: 1,
    explanation: "BFS uses a queue to maintain the order of visiting nodes level by level. Nodes are added to the back and processed from the front (FIFO).",
    difficulty: "easy",
  },
  {
    id: "5",
    topicId: "hashing",
    question: "What is the average time complexity for insertion in a hash table?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    correctAnswer: 2,
    explanation: "Hash tables provide O(1) average-case insertion because the hash function directly computes the bucket index where the element should be stored.",
    difficulty: "easy",
  },
];

type QuizState = "selection" | "playing" | "result";

export default function QuizPage() {
  const { world } = useTheme();
  const [quizState, setQuizState] = useState<QuizState>("selection");
  const [selectedMode, setSelectedMode] = useState<QuizMode | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const question = mockQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;

  const handleModeSelect = (mode: QuizMode) => {
    setSelectedMode(mode);
    setQuizState("playing");
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setIsRevealed(false);
  };

  const handleAnswerSelect = (index: number) => {
    if (isRevealed) return;
    setSelectedAnswer(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setIsRevealed(true);
    const isCorrect = selectedAnswer === question.correctAnswer;
    if (isCorrect) setScore((prev) => prev + 1);
    setAnswers((prev) => [...prev, selectedAnswer]);
  };

  const handleNextQuestion = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsRevealed(false);
    } else {
      setQuizState("result");
    }
  };

  const handleRetry = () => {
    setQuizState("selection");
    setSelectedMode(null);
    setCurrentQuestion(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setIsRevealed(false);
  };

  if (quizState === "selection") {
    return (
      <div className="space-y-6 pb-20 md:pb-6">
        <div>
          <h1
            className={cn(
              "font-bold",
              world === "gaming" ? "text-3xl gradient-text" : "text-2xl"
            )}
          >
            {world === "gaming" ? "Arena Mode" : "Quiz Master"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {world === "gaming"
              ? "Enter the arena and prove your DSA mastery!"
              : "Test your knowledge with adaptive quizzes."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {quizModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <Card
                key={mode.id}
                className={cn(
                  "cursor-pointer transition-all duration-200 hover:border-primary/50",
                  world === "gaming" && "card-lift"
                )}
                onClick={() => handleModeSelect(mode.id)}
                data-testid={`quiz-mode-${mode.id}`}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
                        world === "gaming"
                          ? "bg-gradient-to-br from-primary/20 to-secondary/20"
                          : "bg-muted"
                      )}
                    >
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1">{mode.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {mode.description}
                      </p>
                      {mode.id === "daily_challenge" && (
                        <Badge
                          className={cn(
                            "mt-2",
                            world === "gaming"
                              ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none"
                              : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                          )}
                        >
                          <Flame className="h-3 w-3 mr-1" />
                          2x XP Today
                        </Badge>
                      )}
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  if (quizState === "result") {
    const percentage = (score / mockQuestions.length) * 100;
    const isGreat = percentage >= 80;
    const isGood = percentage >= 60;

    return (
      <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-6">
        <Card
          className={cn(
            "overflow-hidden text-center",
            world === "gaming" && "border-primary/30"
          )}
        >
          {world === "gaming" && (
            <div className="h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
          )}
          <CardContent className="pt-12 pb-8">
            <div
              className={cn(
                "mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6",
                isGreat
                  ? world === "gaming"
                    ? "bg-gradient-to-br from-amber-400 to-yellow-500"
                    : "bg-amber-500"
                  : isGood
                  ? "bg-primary"
                  : "bg-muted"
              )}
            >
              <Trophy
                className={cn(
                  "h-10 w-10",
                  isGreat || isGood ? "text-white" : "text-muted-foreground"
                )}
              />
            </div>
            
            <h2
              className={cn(
                "font-bold mb-2",
                world === "gaming" ? "text-3xl gradient-text" : "text-2xl"
              )}
            >
              {isGreat
                ? world === "gaming" ? "Legendary Performance!" : "Excellent!"
                : isGood
                ? world === "gaming" ? "Well Played!" : "Good Job!"
                : world === "gaming" ? "Keep Training!" : "Keep Practicing!"}
            </h2>
            
            <p className="text-muted-foreground mb-6">
              You scored {score} out of {mockQuestions.length} questions correctly.
            </p>

            <div
              className={cn(
                "inline-flex items-center gap-2 px-6 py-3 rounded-full",
                world === "gaming"
                  ? "bg-gradient-to-r from-primary/20 to-secondary/20"
                  : "bg-muted"
              )}
            >
              <span
                className={cn(
                  "text-4xl font-bold tabular-nums",
                  world === "gaming" && "gradient-text"
                )}
              >
                {Math.round(percentage)}%
              </span>
              <span className="text-muted-foreground">accuracy</span>
            </div>

            {world === "gaming" && (
              <div className="flex items-center justify-center gap-4 mt-6">
                <div className="flex items-center gap-1">
                  <Zap className="h-5 w-5 text-primary" />
                  <span className="font-medium">+{score * 10} XP</span>
                </div>
                {isGreat && (
                  <Badge className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white border-none">
                    Achievement Unlocked!
                  </Badge>
                )}
              </div>
            )}
          </CardContent>

          <div className="border-t p-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              variant="outline"
              onClick={handleRetry}
              data-testid="button-retry-quiz"
              className="gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Try Again
            </Button>
            <Button
              onClick={handleRetry}
              data-testid="button-new-quiz"
              className={cn(
                "gap-2",
                world === "gaming" &&
                  "bg-gradient-to-r from-primary to-secondary text-white"
              )}
            >
              New Quiz
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              data-testid="button-share-result"
              className="gap-2"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={handleRetry} data-testid="button-exit-quiz">
          Exit Quiz
        </Button>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="gap-1">
            <Brain className="h-3 w-3" />
            {currentQuestion + 1}/{mockQuestions.length}
          </Badge>
          {selectedMode === "timed" && (
            <Badge variant="outline" className="gap-1">
              <Clock className="h-3 w-3" />
              2:30
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium">{Math.round(progress)}%</span>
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

      <Card
        className={cn(
          "overflow-hidden",
          world === "gaming" && "border-primary/20"
        )}
      >
        {world === "gaming" && (
          <div className="h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
        )}
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2 mb-3">
            <DifficultyBadge difficulty={question.difficulty} size="sm" />
            <Badge variant="secondary" className="text-xs">
              {question.topicId.charAt(0).toUpperCase() + question.topicId.slice(1)}
            </Badge>
          </div>
          <CardTitle
            className={cn(
              "leading-relaxed",
              world === "gaming" ? "text-xl" : "text-lg"
            )}
          >
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {question.options.map((option, index) => (
            <QuizOption
              key={index}
              index={index}
              text={option}
              isSelected={selectedAnswer === index}
              isCorrect={index === question.correctAnswer}
              isRevealed={isRevealed}
              onClick={() => handleAnswerSelect(index)}
            />
          ))}

          {isRevealed && (
            <div
              className={cn(
                "mt-4 p-4 rounded-lg border",
                selectedAnswer === question.correctAnswer
                  ? "bg-green-500/10 border-green-500/20"
                  : "bg-amber-500/10 border-amber-500/20"
              )}
            >
              <p className="text-sm font-medium mb-1">Explanation:</p>
              <p className="text-sm text-muted-foreground">{question.explanation}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        {!isRevealed ? (
          <Button
            onClick={handleSubmitAnswer}
            disabled={selectedAnswer === null}
            data-testid="button-submit-answer"
            className={cn(
              "gap-2",
              world === "gaming" &&
                selectedAnswer !== null &&
                "bg-gradient-to-r from-primary to-secondary text-white"
            )}
          >
            Check Answer
          </Button>
        ) : (
          <Button
            onClick={handleNextQuestion}
            data-testid="button-next-question"
            className={cn(
              "gap-2",
              world === "gaming" &&
                "bg-gradient-to-r from-primary to-secondary text-white"
            )}
          >
            {currentQuestion < mockQuestions.length - 1 ? (
              <>
                Next Question
                <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              <>
                View Results
                <Trophy className="h-4 w-4" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

import { pgTable, text, serial, integer, boolean, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export type ThemeWorld = "gaming" | "professional";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email"),
  avatarUrl: text("avatar_url"),
  bio: text("bio"),
  leetcodeHandle: text("leetcode_handle"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userPreferences = pgTable("user_preferences", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull().unique(),
  theme: text("theme").notNull().default("gaming"),
  darkMode: boolean("dark_mode").notNull().default(true),
  goal: text("goal").notNull().default("interview_prep"),
  skillLevel: text("skill_level").notNull().default("intermediate"),
  dailyTimeCommitment: integer("daily_time_commitment").notNull().default(45),
  preferredStudyWindow: text("preferred_study_window").notNull().default("evening"),
  selectedTopics: json("selected_topics").$type<string[]>().notNull().default([]),
  notificationsEnabled: boolean("notifications_enabled").notNull().default(true),
  dailyReminderTime: text("daily_reminder_time"),
  onboardingCompleted: boolean("onboarding_completed").notNull().default(false),
});

export const dsaTopics = pgTable("dsa_topics", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  description: text("description").notNull(),
  iconName: text("icon_name").notNull(),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  type: text("type").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  topicId: text("topic_id").references(() => dsaTopics.id),
  difficulty: text("difficulty").notNull(),
  status: text("status").notNull().default("not_started"),
  estimatedTime: integer("estimated_time").notNull(),
  scheduledDate: text("scheduled_date").notNull(),
  completedAt: timestamp("completed_at"),
  order: integer("order").notNull().default(0),
});

export const recapCards = pgTable("recap_cards", {
  id: serial("id").primaryKey(),
  topicId: text("topic_id").references(() => dsaTopics.id).notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  codeExample: text("code_example"),
  visualizationType: text("visualization_type"),
  difficulty: text("difficulty").notNull(),
  order: integer("order").notNull().default(0),
});

export const quizQuestions = pgTable("quiz_questions", {
  id: serial("id").primaryKey(),
  topicId: text("topic_id").references(() => dsaTopics.id).notNull(),
  question: text("question").notNull(),
  options: json("options").$type<string[]>().notNull(),
  correctAnswer: integer("correct_answer").notNull(),
  explanation: text("explanation").notNull(),
  difficulty: text("difficulty").notNull(),
});

export const quizSessions = pgTable("quiz_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  mode: text("mode").notNull(),
  topicId: text("topic_id").references(() => dsaTopics.id),
  questions: json("questions").$type<number[]>().notNull(),
  answers: json("answers").$type<number[]>().notNull().default([]),
  score: integer("score").notNull().default(0),
  totalQuestions: integer("total_questions").notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  timeLimit: integer("time_limit"),
});

export const leetcodeSubmissions = pgTable("leetcode_submissions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  problemLink: text("problem_link").notNull(),
  platform: text("platform").notNull().default("leetcode"),
  difficulty: text("difficulty").notNull(),
  timeTaken: integer("time_taken").notNull(),
  approach: text("approach").notNull(),
  confidence: integer("confidence").notNull(),
  notes: text("notes"),
  isWeakTopic: boolean("is_weak_topic").notNull().default(false),
  topicId: text("topic_id").references(() => dsaTopics.id),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const dailyProgress = pgTable("daily_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  date: text("date").notNull(),
  tasksCompleted: integer("tasks_completed").notNull().default(0),
  totalTasks: integer("total_tasks").notNull().default(0),
  quizScore: integer("quiz_score"),
  problemsSolved: integer("problems_solved").notNull().default(0),
  timeSpent: integer("time_spent").notNull().default(0),
  streak: integer("streak").notNull().default(0),
});

export const userStats = pgTable("user_stats", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull().unique(),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  totalProblemsAttempted: integer("total_problems_attempted").notNull().default(0),
  totalProblemsSolved: integer("total_problems_solved").notNull().default(0),
  averageConfidence: integer("average_confidence").notNull().default(0),
  averageTimePerProblem: integer("average_time_per_problem").notNull().default(0),
  weakTopics: json("weak_topics").$type<string[]>().notNull().default([]),
  strongTopics: json("strong_topics").$type<string[]>().notNull().default([]),
  totalQuizzesTaken: integer("total_quizzes_taken").notNull().default(0),
  averageQuizScore: integer("average_quiz_score").notNull().default(0),
  lastActiveAt: timestamp("last_active_at").defaultNow().notNull(),
});

export const bookmarks = pgTable("bookmarks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  itemType: text("item_type").notNull(),
  itemId: text("item_id").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const feedCards = pgTable("feed_cards", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  topicId: text("topic_id").references(() => dsaTopics.id),
  codeSnippet: text("code_snippet"),
  difficulty: text("difficulty"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ one, many }) => ({
  preferences: one(userPreferences, {
    fields: [users.id],
    references: [userPreferences.userId],
  }),
  tasks: many(tasks),
  quizSessions: many(quizSessions),
  submissions: many(leetcodeSubmissions),
  progress: many(dailyProgress),
  stats: one(userStats, {
    fields: [users.id],
    references: [userStats.userId],
  }),
  bookmarks: many(bookmarks),
}));

export const userPreferencesRelations = relations(userPreferences, ({ one }) => ({
  user: one(users, {
    fields: [userPreferences.userId],
    references: [users.id],
  }),
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
  user: one(users, {
    fields: [tasks.userId],
    references: [users.id],
  }),
  topic: one(dsaTopics, {
    fields: [tasks.topicId],
    references: [dsaTopics.id],
  }),
}));

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertUserPreferencesSchema = createInsertSchema(userPreferences).omit({ id: true });
export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true });
export const insertLeetCodeSubmissionSchema = createInsertSchema(leetcodeSubmissions).omit({ id: true, userId: true, submittedAt: true });

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UserPreferences = typeof userPreferences.$inferSelect;
export type InsertUserPreferences = z.infer<typeof insertUserPreferencesSchema>;
export type DSATopic = typeof dsaTopics.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type RecapCard = typeof recapCards.$inferSelect;
export type QuizQuestion = typeof quizQuestions.$inferSelect;
export type QuizSession = typeof quizSessions.$inferSelect;
export type LeetCodeSubmission = typeof leetcodeSubmissions.$inferSelect;
export type InsertLeetCodeSubmission = z.infer<typeof insertLeetCodeSubmissionSchema>;
export type DailyProgress = typeof dailyProgress.$inferSelect;
export type UserStats = typeof userStats.$inferSelect;
export type Bookmark = typeof bookmarks.$inferSelect;
export type FeedCard = typeof feedCards.$inferSelect;

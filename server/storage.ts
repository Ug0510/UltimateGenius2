import { 
  users, userPreferences, tasks, quizQuestions, quizSessions,
  leetcodeSubmissions, dailyProgress, userStats, bookmarks, 
  feedCards, recapCards, dsaTopics,
  type User, type InsertUser, type UserPreferences, type InsertUserPreferences,
  type Task, type InsertTask, type QuizQuestion, type QuizSession,
  type LeetCodeSubmission, type InsertLeetCodeSubmission, type DailyProgress,
  type UserStats, type Bookmark, type FeedCard, type RecapCard, type DSATopic,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc, asc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<User>): Promise<User | undefined>;
  
  getUserPreferences(userId: number): Promise<UserPreferences | undefined>;
  createUserPreferences(userId: number, prefs: Partial<InsertUserPreferences>): Promise<UserPreferences>;
  updateUserPreferences(userId: number, updates: Partial<UserPreferences>): Promise<UserPreferences | undefined>;
  
  getTasks(userId: number, date?: string): Promise<Task[]>;
  getTask(id: number): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: number): Promise<boolean>;
  
  getQuizQuestions(topicId?: string, limit?: number): Promise<QuizQuestion[]>;
  getQuizQuestion(id: number): Promise<QuizQuestion | undefined>;
  getQuizSessions(userId: number): Promise<QuizSession[]>;
  getQuizSession(id: number): Promise<QuizSession | undefined>;
  createQuizSession(session: Omit<QuizSession, "id">): Promise<QuizSession>;
  updateQuizSession(id: number, updates: Partial<QuizSession>): Promise<QuizSession | undefined>;
  
  getSubmissions(userId: number): Promise<LeetCodeSubmission[]>;
  getSubmission(id: number): Promise<LeetCodeSubmission | undefined>;
  createSubmission(userId: number, submission: InsertLeetCodeSubmission): Promise<LeetCodeSubmission>;
  updateSubmission(id: number, updates: Partial<LeetCodeSubmission>): Promise<LeetCodeSubmission | undefined>;
  deleteSubmission(id: number): Promise<boolean>;
  
  getDailyProgress(userId: number, date?: string): Promise<DailyProgress | undefined>;
  getDailyProgressRange(userId: number, startDate: string, endDate: string): Promise<DailyProgress[]>;
  createOrUpdateDailyProgress(progress: Omit<DailyProgress, "id">): Promise<DailyProgress>;
  
  getUserStats(userId: number): Promise<UserStats | undefined>;
  updateUserStats(userId: number, updates: Partial<UserStats>): Promise<UserStats>;
  
  getBookmarks(userId: number): Promise<Bookmark[]>;
  addBookmark(userId: number, itemType: string, itemId: string): Promise<Bookmark>;
  removeBookmark(id: number): Promise<boolean>;
  
  getFeedCards(type?: string, limit?: number): Promise<FeedCard[]>;
  getRecapCards(topicId?: string): Promise<RecapCard[]>;
  getTopics(): Promise<DSATopic[]>;
  
  seedDefaultData(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return user;
  }

  async getUserPreferences(userId: number): Promise<UserPreferences | undefined> {
    const [prefs] = await db.select().from(userPreferences).where(eq(userPreferences.userId, userId));
    return prefs;
  }

  async createUserPreferences(userId: number, prefs: Partial<InsertUserPreferences>): Promise<UserPreferences> {
    const [newPrefs] = await db.insert(userPreferences).values({ ...prefs, userId }).returning();
    return newPrefs;
  }

  async updateUserPreferences(userId: number, updates: Partial<UserPreferences>): Promise<UserPreferences | undefined> {
    const [prefs] = await db.update(userPreferences).set(updates).where(eq(userPreferences.userId, userId)).returning();
    return prefs;
  }

  async getTasks(userId: number, date?: string): Promise<Task[]> {
    if (date) {
      return db.select().from(tasks)
        .where(and(eq(tasks.userId, userId), eq(tasks.scheduledDate, date)))
        .orderBy(asc(tasks.order));
    }
    return db.select().from(tasks).where(eq(tasks.userId, userId)).orderBy(asc(tasks.order));
  }

  async getTask(id: number): Promise<Task | undefined> {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    return task;
  }

  async createTask(task: InsertTask): Promise<Task> {
    const [newTask] = await db.insert(tasks).values(task).returning();
    return newTask;
  }

  async updateTask(id: number, updates: Partial<Task>): Promise<Task | undefined> {
    const [task] = await db.update(tasks).set(updates).where(eq(tasks.id, id)).returning();
    return task;
  }

  async deleteTask(id: number): Promise<boolean> {
    const result = await db.delete(tasks).where(eq(tasks.id, id)).returning();
    return result.length > 0;
  }

  async getQuizQuestions(topicId?: string, limit?: number): Promise<QuizQuestion[]> {
    let query = db.select().from(quizQuestions);
    if (topicId) {
      query = query.where(eq(quizQuestions.topicId, topicId)) as typeof query;
    }
    if (limit) {
      query = query.limit(limit) as typeof query;
    }
    return query;
  }

  async getQuizQuestion(id: number): Promise<QuizQuestion | undefined> {
    const [question] = await db.select().from(quizQuestions).where(eq(quizQuestions.id, id));
    return question;
  }

  async getQuizSessions(userId: number): Promise<QuizSession[]> {
    return db.select().from(quizSessions)
      .where(eq(quizSessions.userId, userId))
      .orderBy(desc(quizSessions.startedAt));
  }

  async getQuizSession(id: number): Promise<QuizSession | undefined> {
    const [session] = await db.select().from(quizSessions).where(eq(quizSessions.id, id));
    return session;
  }

  async createQuizSession(session: Omit<QuizSession, "id">): Promise<QuizSession> {
    const [newSession] = await db.insert(quizSessions).values(session).returning();
    return newSession;
  }

  async updateQuizSession(id: number, updates: Partial<QuizSession>): Promise<QuizSession | undefined> {
    const [session] = await db.update(quizSessions).set(updates).where(eq(quizSessions.id, id)).returning();
    return session;
  }

  async getSubmissions(userId: number): Promise<LeetCodeSubmission[]> {
    return db.select().from(leetcodeSubmissions)
      .where(eq(leetcodeSubmissions.userId, userId))
      .orderBy(desc(leetcodeSubmissions.submittedAt));
  }

  async getSubmission(id: number): Promise<LeetCodeSubmission | undefined> {
    const [submission] = await db.select().from(leetcodeSubmissions).where(eq(leetcodeSubmissions.id, id));
    return submission;
  }

  async createSubmission(userId: number, submission: InsertLeetCodeSubmission): Promise<LeetCodeSubmission> {
    const [newSubmission] = await db.insert(leetcodeSubmissions)
      .values({ ...submission, userId })
      .returning();
    return newSubmission;
  }

  async updateSubmission(id: number, updates: Partial<LeetCodeSubmission>): Promise<LeetCodeSubmission | undefined> {
    const [submission] = await db.update(leetcodeSubmissions).set(updates).where(eq(leetcodeSubmissions.id, id)).returning();
    return submission;
  }

  async deleteSubmission(id: number): Promise<boolean> {
    const result = await db.delete(leetcodeSubmissions).where(eq(leetcodeSubmissions.id, id)).returning();
    return result.length > 0;
  }

  async getDailyProgress(userId: number, date?: string): Promise<DailyProgress | undefined> {
    const targetDate = date || new Date().toISOString().split("T")[0];
    const [progress] = await db.select().from(dailyProgress)
      .where(and(eq(dailyProgress.userId, userId), eq(dailyProgress.date, targetDate)));
    return progress;
  }

  async getDailyProgressRange(userId: number, startDate: string, endDate: string): Promise<DailyProgress[]> {
    return db.select().from(dailyProgress)
      .where(and(
        eq(dailyProgress.userId, userId),
        gte(dailyProgress.date, startDate),
        lte(dailyProgress.date, endDate)
      ))
      .orderBy(asc(dailyProgress.date));
  }

  async createOrUpdateDailyProgress(progress: Omit<DailyProgress, "id">): Promise<DailyProgress> {
    const existing = await this.getDailyProgress(progress.userId, progress.date);
    if (existing) {
      const [updated] = await db.update(dailyProgress)
        .set(progress)
        .where(eq(dailyProgress.id, existing.id))
        .returning();
      return updated;
    }
    const [newProgress] = await db.insert(dailyProgress).values(progress).returning();
    return newProgress;
  }

  async getUserStats(userId: number): Promise<UserStats | undefined> {
    const [stats] = await db.select().from(userStats).where(eq(userStats.userId, userId));
    return stats;
  }

  async updateUserStats(userId: number, updates: Partial<UserStats>): Promise<UserStats> {
    const existing = await this.getUserStats(userId);
    if (existing) {
      const [updated] = await db.update(userStats)
        .set({ ...updates, lastActiveAt: new Date() })
        .where(eq(userStats.userId, userId))
        .returning();
      return updated;
    }
    const [newStats] = await db.insert(userStats)
      .values({ userId, ...updates, lastActiveAt: new Date() })
      .returning();
    return newStats;
  }

  async getBookmarks(userId: number): Promise<Bookmark[]> {
    return db.select().from(bookmarks)
      .where(eq(bookmarks.userId, userId))
      .orderBy(desc(bookmarks.createdAt));
  }

  async addBookmark(userId: number, itemType: string, itemId: string): Promise<Bookmark> {
    const [bookmark] = await db.insert(bookmarks)
      .values({ userId, itemType, itemId })
      .returning();
    return bookmark;
  }

  async removeBookmark(id: number): Promise<boolean> {
    const result = await db.delete(bookmarks).where(eq(bookmarks.id, id)).returning();
    return result.length > 0;
  }

  async getFeedCards(type?: string, limit?: number): Promise<FeedCard[]> {
    let query = db.select().from(feedCards).orderBy(desc(feedCards.createdAt));
    if (type) {
      query = query.where(eq(feedCards.type, type)) as typeof query;
    }
    if (limit) {
      query = query.limit(limit) as typeof query;
    }
    return query;
  }

  async getRecapCards(topicId?: string): Promise<RecapCard[]> {
    if (topicId) {
      return db.select().from(recapCards)
        .where(eq(recapCards.topicId, topicId))
        .orderBy(asc(recapCards.order));
    }
    return db.select().from(recapCards).orderBy(asc(recapCards.order));
  }

  async getTopics(): Promise<DSATopic[]> {
    return db.select().from(dsaTopics);
  }

  async seedDefaultData(): Promise<void> {
    const existingTopics = await db.select().from(dsaTopics);
    if (existingTopics.length > 0) return;

    const topicsData: DSATopic[] = [
      { id: "arrays", name: "Arrays", category: "arrays", difficulty: "easy", description: "Array manipulation and traversal", iconName: "grid" },
      { id: "strings", name: "Strings", category: "strings", difficulty: "easy", description: "String manipulation and pattern matching", iconName: "text" },
      { id: "linked_lists", name: "Linked Lists", category: "linked_lists", difficulty: "medium", description: "Single and doubly linked lists", iconName: "link" },
      { id: "trees", name: "Trees", category: "trees", difficulty: "medium", description: "Binary trees and BST operations", iconName: "tree" },
      { id: "graphs", name: "Graphs", category: "graphs", difficulty: "hard", description: "Graph traversal and algorithms", iconName: "network" },
      { id: "dp", name: "Dynamic Programming", category: "dp", difficulty: "hard", description: "Memoization and tabulation", iconName: "layers" },
      { id: "sorting", name: "Sorting", category: "sorting", difficulty: "easy", description: "Sorting algorithms and techniques", iconName: "arrow-up-down" },
      { id: "searching", name: "Searching", category: "searching", difficulty: "easy", description: "Binary search and variants", iconName: "search" },
      { id: "hashing", name: "Hashing", category: "hashing", difficulty: "medium", description: "Hash tables and hash maps", iconName: "hash" },
      { id: "stack_queue", name: "Stack & Queue", category: "stack_queue", difficulty: "easy", description: "LIFO and FIFO structures", iconName: "layers" },
      { id: "heap", name: "Heap", category: "heap", difficulty: "medium", description: "Priority queues and heap operations", iconName: "pyramid" },
      { id: "recursion", name: "Recursion", category: "recursion", difficulty: "medium", description: "Recursive problem solving", iconName: "repeat" },
      { id: "backtracking", name: "Backtracking", category: "backtracking", difficulty: "hard", description: "Backtracking algorithms", iconName: "undo" },
      { id: "greedy", name: "Greedy", category: "greedy", difficulty: "medium", description: "Greedy algorithm strategies", iconName: "zap" },
      { id: "bit_manipulation", name: "Bit Manipulation", category: "bit_manipulation", difficulty: "medium", description: "Bitwise operations", iconName: "binary" },
    ];
    await db.insert(dsaTopics).values(topicsData);

    const [user] = await db.insert(users).values({
      username: "genius",
      email: "user@example.com",
      bio: "Learning DSA one algorithm at a time!",
    }).returning();

    await db.insert(userPreferences).values({
      userId: user.id,
      theme: "gaming",
      darkMode: true,
      goal: "interview_prep",
      skillLevel: "intermediate",
      dailyTimeCommitment: 45,
      preferredStudyWindow: "evening",
      selectedTopics: ["arrays", "strings", "trees", "dp", "searching"],
      notificationsEnabled: true,
      dailyReminderTime: "09:00",
      onboardingCompleted: true,
    });

    await db.insert(userStats).values({
      userId: user.id,
      currentStreak: 7,
      longestStreak: 14,
      totalProblemsAttempted: 156,
      totalProblemsSolved: 142,
      averageConfidence: 4,
      averageTimePerProblem: 22,
      weakTopics: ["dp", "graphs"],
      strongTopics: ["arrays", "searching", "strings"],
      totalQuizzesTaken: 24,
      averageQuizScore: 82,
    });

    const today = new Date().toISOString().split("T")[0];
    await db.insert(tasks).values([
      {
        userId: user.id,
        type: "recap",
        title: "Two Pointer Technique",
        description: "Review the two-pointer pattern with visual examples and practice problems.",
        topicId: "arrays",
        difficulty: "easy",
        status: "completed",
        estimatedTime: 10,
        scheduledDate: today,
        completedAt: new Date(),
        order: 1,
      },
      {
        userId: user.id,
        type: "quiz",
        title: "Array Fundamentals Quiz",
        description: "Test your understanding of array operations and time complexities.",
        topicId: "arrays",
        difficulty: "easy",
        status: "in_progress",
        estimatedTime: 15,
        scheduledDate: today,
        order: 2,
      },
      {
        userId: user.id,
        type: "problem",
        title: "Solve: Maximum Subarray",
        description: "Find the contiguous subarray with the largest sum using Kadane's algorithm.",
        topicId: "dp",
        difficulty: "medium",
        status: "not_started",
        estimatedTime: 25,
        scheduledDate: today,
        order: 3,
      },
      {
        userId: user.id,
        type: "recap",
        title: "Binary Search Deep Dive",
        description: "Learn binary search variations and edge cases.",
        topicId: "searching",
        difficulty: "easy",
        status: "not_started",
        estimatedTime: 15,
        scheduledDate: today,
        order: 4,
      },
    ]);

    await db.insert(quizQuestions).values([
      {
        topicId: "arrays",
        question: "What is the time complexity of accessing an element in an array by index?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
        correctAnswer: 0,
        explanation: "Array access by index is O(1) because arrays store elements in contiguous memory locations.",
        difficulty: "easy",
      },
      {
        topicId: "arrays",
        question: "Which sorting algorithm has the best average-case time complexity?",
        options: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"],
        correctAnswer: 2,
        explanation: "Quick Sort has an average-case time complexity of O(n log n).",
        difficulty: "medium",
      },
      {
        topicId: "searching",
        question: "What is the prerequisite for Binary Search to work correctly?",
        options: ["Array must be sorted", "Array must have unique elements", "Array must have even length", "Array must be of integers"],
        correctAnswer: 0,
        explanation: "Binary Search requires the array to be sorted.",
        difficulty: "easy",
      },
      {
        topicId: "trees",
        question: "In a Binary Search Tree, where would you find the minimum value?",
        options: ["Root node", "Leftmost node", "Rightmost node", "Random position"],
        correctAnswer: 1,
        explanation: "In a BST, smaller values are always stored in the left subtree. The minimum value is at the leftmost node.",
        difficulty: "easy",
      },
      {
        topicId: "dp",
        question: "What is the key difference between memoization and tabulation?",
        options: ["Memoization is top-down, tabulation is bottom-up", "Memoization is faster", "Tabulation uses more memory", "No difference"],
        correctAnswer: 0,
        explanation: "Memoization uses top-down approach with recursion and caching, while tabulation uses bottom-up approach.",
        difficulty: "medium",
      },
    ]);

    await db.insert(recapCards).values([
      {
        topicId: "arrays",
        title: "Two Pointer Technique",
        content: "The two-pointer technique uses two pointers to traverse an array from different positions. It's especially useful for sorted arrays.",
        codeExample: `function twoSum(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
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
        topicId: "arrays",
        title: "Sliding Window Pattern",
        content: "The sliding window technique maintains a subset of elements as a 'window' that slides over the data.",
        codeExample: `function maxSubarraySum(arr, k) {
  let maxSum = 0, windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];
  maxSum = windowSum;
  for (let i = k; i < arr.length; i++) {
    windowSum = windowSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}`,
        difficulty: "medium",
        order: 2,
      },
      {
        topicId: "searching",
        title: "Binary Search Fundamentals",
        content: "Binary search is a divide-and-conquer algorithm that works on sorted arrays.",
        codeExample: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        difficulty: "easy",
        order: 1,
      },
    ]);

    await db.insert(feedCards).values([
      {
        type: "concept",
        title: "Two Pointer Technique Mastery",
        content: "The two-pointer technique can reduce time complexity from O(n^2) to O(n) for problems like finding pairs with a specific sum.",
        topicId: "arrays",
        codeSnippet: `let left = 0, right = n - 1;
while (left < right) {
  const sum = arr[left] + arr[right];
  if (sum === target) return [left, right];
  sum < target ? left++ : right--;
}`,
        difficulty: "easy",
      },
      {
        type: "challenge",
        title: "Mini Challenge: Palindrome Check",
        content: "Can you write a function to check if a string is a palindrome without using extra space?",
        topicId: "strings",
        difficulty: "easy",
      },
      {
        type: "tip",
        title: "Pro Tip: Sliding Window Pattern",
        content: "When dealing with contiguous subarrays of a specific size, think Sliding Window!",
        topicId: "arrays",
      },
      {
        type: "motivation",
        title: "Keep Going!",
        content: "Every problem you solve makes you better. The best programmers weren't born knowing algorithms.",
      },
      {
        type: "daily_challenge",
        title: "Daily Challenge: Maximum Subarray",
        content: "Find the contiguous subarray with the largest sum. This classic problem introduces Kadane's algorithm!",
        topicId: "dp",
        difficulty: "medium",
      },
    ]);

    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      await db.insert(dailyProgress).values({
        userId: user.id,
        date: dateStr,
        tasksCompleted: Math.floor(Math.random() * 5) + 1,
        totalTasks: 5,
        quizScore: Math.floor(Math.random() * 30) + 70,
        problemsSolved: Math.floor(Math.random() * 4) + 1,
        timeSpent: Math.floor(Math.random() * 60) + 20,
        streak: 7 - Math.min(i, 7),
      });
    }
  }
}

export const storage = new DatabaseStorage();

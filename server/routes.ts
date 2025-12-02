import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertLeetCodeSubmissionSchema,
  insertTaskSchema,
  insertUserPreferencesSchema,
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await storage.seedDefaultData();
  
  const DEFAULT_USER_ID = 1;

  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser(DEFAULT_USER_ID);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  app.patch("/api/user", async (req, res) => {
    try {
      const user = await storage.updateUser(DEFAULT_USER_ID, req.body);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to update user" });
    }
  });

  app.get("/api/preferences", async (req, res) => {
    try {
      const prefs = await storage.getUserPreferences(DEFAULT_USER_ID);
      if (!prefs) {
        return res.status(404).json({ error: "Preferences not found" });
      }
      res.json(prefs);
    } catch (error) {
      res.status(500).json({ error: "Failed to get preferences" });
    }
  });

  app.post("/api/preferences", async (req, res) => {
    try {
      const result = insertUserPreferencesSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.message });
      }
      const prefs = await storage.createUserPreferences(DEFAULT_USER_ID, result.data);
      res.status(201).json(prefs);
    } catch (error) {
      res.status(500).json({ error: "Failed to create preferences" });
    }
  });

  app.patch("/api/preferences", async (req, res) => {
    try {
      const prefs = await storage.updateUserPreferences(DEFAULT_USER_ID, req.body);
      if (!prefs) {
        return res.status(404).json({ error: "Preferences not found" });
      }
      res.json(prefs);
    } catch (error) {
      res.status(500).json({ error: "Failed to update preferences" });
    }
  });

  app.get("/api/topics", async (req, res) => {
    try {
      const topics = await storage.getTopics();
      res.json(topics);
    } catch (error) {
      res.status(500).json({ error: "Failed to get topics" });
    }
  });

  app.get("/api/tasks", async (req, res) => {
    try {
      const date = req.query.date as string | undefined;
      const tasks = await storage.getTasks(DEFAULT_USER_ID, date);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to get tasks" });
    }
  });

  app.get("/api/tasks/today", async (req, res) => {
    try {
      const today = new Date().toISOString().split("T")[0];
      const tasks = await storage.getTasks(DEFAULT_USER_ID, today);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to get today's tasks" });
    }
  });

  app.get("/api/tasks/:id", async (req, res) => {
    try {
      const task = await storage.getTask(parseInt(req.params.id));
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: "Failed to get task" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const result = insertTaskSchema.safeParse({ ...req.body, userId: DEFAULT_USER_ID });
      if (!result.success) {
        return res.status(400).json({ error: result.error.message });
      }
      const task = await storage.createTask(result.data);
      res.status(201).json(task);
    } catch (error) {
      res.status(500).json({ error: "Failed to create task" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const task = await storage.updateTask(parseInt(req.params.id), req.body);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTask(parseInt(req.params.id));
      if (!deleted) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  app.get("/api/quiz/questions", async (req, res) => {
    try {
      const topicId = req.query.topicId as string | undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const questions = await storage.getQuizQuestions(topicId, limit);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get quiz questions" });
    }
  });

  app.get("/api/quiz/questions/:id", async (req, res) => {
    try {
      const question = await storage.getQuizQuestion(parseInt(req.params.id));
      if (!question) {
        return res.status(404).json({ error: "Question not found" });
      }
      res.json(question);
    } catch (error) {
      res.status(500).json({ error: "Failed to get question" });
    }
  });

  app.get("/api/quiz/sessions", async (req, res) => {
    try {
      const sessions = await storage.getQuizSessions(DEFAULT_USER_ID);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get quiz sessions" });
    }
  });

  app.get("/api/quiz/sessions/:id", async (req, res) => {
    try {
      const session = await storage.getQuizSession(parseInt(req.params.id));
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to get session" });
    }
  });

  app.post("/api/quiz/sessions", async (req, res) => {
    try {
      const { mode, topicId, questions, timeLimit } = req.body;
      const session = await storage.createQuizSession({
        userId: DEFAULT_USER_ID,
        mode,
        topicId,
        questions,
        answers: [],
        score: 0,
        totalQuestions: questions.length,
        startedAt: new Date(),
        timeLimit,
        completedAt: null,
      });
      res.status(201).json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to create quiz session" });
    }
  });

  app.patch("/api/quiz/sessions/:id", async (req, res) => {
    try {
      const session = await storage.updateQuizSession(parseInt(req.params.id), req.body);
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      res.status(500).json({ error: "Failed to update session" });
    }
  });

  app.get("/api/submissions", async (req, res) => {
    try {
      const submissions = await storage.getSubmissions(DEFAULT_USER_ID);
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Failed to get submissions" });
    }
  });

  app.get("/api/submissions/:id", async (req, res) => {
    try {
      const submission = await storage.getSubmission(parseInt(req.params.id));
      if (!submission) {
        return res.status(404).json({ error: "Submission not found" });
      }
      res.json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to get submission" });
    }
  });

  app.post("/api/submissions", async (req, res) => {
    try {
      const result = insertLeetCodeSubmissionSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: result.error.message });
      }
      const submission = await storage.createSubmission(DEFAULT_USER_ID, result.data);
      res.status(201).json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to create submission" });
    }
  });

  app.patch("/api/submissions/:id", async (req, res) => {
    try {
      const submission = await storage.updateSubmission(parseInt(req.params.id), req.body);
      if (!submission) {
        return res.status(404).json({ error: "Submission not found" });
      }
      res.json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to update submission" });
    }
  });

  app.delete("/api/submissions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteSubmission(parseInt(req.params.id));
      if (!deleted) {
        return res.status(404).json({ error: "Submission not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete submission" });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getUserStats(DEFAULT_USER_ID);
      if (!stats) {
        return res.status(404).json({ error: "Stats not found" });
      }
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to get stats" });
    }
  });

  app.patch("/api/stats", async (req, res) => {
    try {
      const stats = await storage.updateUserStats(DEFAULT_USER_ID, req.body);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to update stats" });
    }
  });

  app.get("/api/progress", async (req, res) => {
    try {
      const date = req.query.date as string | undefined;
      const progress = await storage.getDailyProgress(DEFAULT_USER_ID, date);
      if (!progress) {
        return res.json({
          userId: DEFAULT_USER_ID,
          date: date || new Date().toISOString().split("T")[0],
          tasksCompleted: 0,
          totalTasks: 0,
          problemsSolved: 0,
          timeSpent: 0,
          streak: 0,
        });
      }
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to get progress" });
    }
  });

  app.get("/api/progress/range", async (req, res) => {
    try {
      const startDate = req.query.startDate as string;
      const endDate = req.query.endDate as string;
      if (!startDate || !endDate) {
        return res.status(400).json({ error: "startDate and endDate are required" });
      }
      const progress = await storage.getDailyProgressRange(DEFAULT_USER_ID, startDate, endDate);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to get progress range" });
    }
  });

  app.post("/api/progress", async (req, res) => {
    try {
      const progress = await storage.createOrUpdateDailyProgress({
        ...req.body,
        userId: DEFAULT_USER_ID,
      });
      res.status(201).json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to update progress" });
    }
  });

  app.get("/api/bookmarks", async (req, res) => {
    try {
      const bookmarks = await storage.getBookmarks(DEFAULT_USER_ID);
      res.json(bookmarks);
    } catch (error) {
      res.status(500).json({ error: "Failed to get bookmarks" });
    }
  });

  app.post("/api/bookmarks", async (req, res) => {
    try {
      const { itemType, itemId } = req.body;
      if (!itemType || !itemId) {
        return res.status(400).json({ error: "itemType and itemId are required" });
      }
      const bookmark = await storage.addBookmark(DEFAULT_USER_ID, itemType, itemId);
      res.status(201).json(bookmark);
    } catch (error) {
      res.status(500).json({ error: "Failed to create bookmark" });
    }
  });

  app.delete("/api/bookmarks/:id", async (req, res) => {
    try {
      const deleted = await storage.removeBookmark(parseInt(req.params.id));
      if (!deleted) {
        return res.status(404).json({ error: "Bookmark not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete bookmark" });
    }
  });

  app.get("/api/feed", async (req, res) => {
    try {
      const type = req.query.type as string | undefined;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const cards = await storage.getFeedCards(type, limit);
      res.json(cards);
    } catch (error) {
      res.status(500).json({ error: "Failed to get feed cards" });
    }
  });

  app.get("/api/recap", async (req, res) => {
    try {
      const topicId = req.query.topicId as string | undefined;
      const cards = await storage.getRecapCards(topicId);
      res.json(cards);
    } catch (error) {
      res.status(500).json({ error: "Failed to get recap cards" });
    }
  });

  return httpServer;
}

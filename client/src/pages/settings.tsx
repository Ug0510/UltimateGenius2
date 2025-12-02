import { useState } from "react";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Bell,
  Clock,
  Palette,
  Download,
  Trash2,
  HelpCircle,
  Info,
  Gamepad2,
  Briefcase,
  Sun,
  Moon,
  Monitor,
  ExternalLink,
} from "lucide-react";

export default function SettingsPage() {
  const { world, setWorld, darkMode, setDarkMode } = useTheme();

  const [notifications, setNotifications] = useState({
    enabled: true,
    dailyReminder: true,
    reminderTime: "09:00",
    streakAlerts: true,
    quizReminders: true,
    weeklyReport: true,
  });

  return (
    <div className="space-y-6 pb-20 md:pb-6 max-w-2xl">
      <div>
        <h1
          className={cn(
            "font-bold",
            world === "gaming" ? "text-3xl gradient-text" : "text-2xl"
          )}
        >
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">
          Customize your learning experience.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Appearance</CardTitle>
          </div>
          <CardDescription>
            Choose your theme world and color mode.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Theme World</Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setWorld("gaming")}
                data-testid="theme-gaming"
                className={cn(
                  "relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                  world === "gaming"
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                )}
              >
                <Gamepad2 className={cn("h-8 w-8", world === "gaming" && "text-primary")} />
                <span className="font-medium">Gaming Zone</span>
                <span className="text-xs text-muted-foreground text-center">
                  Vibrant, neon, achievement-driven
                </span>
                {world === "gaming" && (
                  <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
                )}
              </button>
              <button
                onClick={() => setWorld("professional")}
                data-testid="theme-professional"
                className={cn(
                  "relative flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all",
                  world === "professional"
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                )}
              >
                <Briefcase className={cn("h-8 w-8", world === "professional" && "text-primary")} />
                <span className="font-medium">Professional</span>
                <span className="text-xs text-muted-foreground text-center">
                  Clean, minimal, focused
                </span>
                {world === "professional" && (
                  <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
                )}
              </button>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>Color Mode</Label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setDarkMode("light")}
                data-testid="color-light"
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-lg border transition-all",
                  darkMode === "light"
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                )}
              >
                <Sun className="h-5 w-5" />
                <span className="text-sm">Light</span>
              </button>
              <button
                onClick={() => setDarkMode("dark")}
                data-testid="color-dark"
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-lg border transition-all",
                  darkMode === "dark"
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                )}
              >
                <Moon className="h-5 w-5" />
                <span className="text-sm">Dark</span>
              </button>
              <button
                onClick={() => setDarkMode("system")}
                data-testid="color-system"
                className={cn(
                  "flex flex-col items-center gap-2 p-3 rounded-lg border transition-all",
                  darkMode === "system"
                    ? "border-primary bg-primary/10"
                    : "border-border hover:border-primary/50"
                )}
              >
                <Monitor className="h-5 w-5" />
                <span className="text-sm">System</span>
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Notifications</CardTitle>
          </div>
          <CardDescription>
            Manage your notification preferences.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="notifications-enabled" className="cursor-pointer">
                Enable Notifications
              </Label>
              <p className="text-sm text-muted-foreground">
                Receive reminders and updates
              </p>
            </div>
            <Switch
              id="notifications-enabled"
              checked={notifications.enabled}
              onCheckedChange={(v) =>
                setNotifications((prev) => ({ ...prev, enabled: v }))
              }
              data-testid="switch-notifications"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="daily-reminder" className="cursor-pointer">
                Daily Reminder
              </Label>
              <p className="text-sm text-muted-foreground">
                Get reminded to practice
              </p>
            </div>
            <Switch
              id="daily-reminder"
              checked={notifications.dailyReminder}
              onCheckedChange={(v) =>
                setNotifications((prev) => ({ ...prev, dailyReminder: v }))
              }
              disabled={!notifications.enabled}
              data-testid="switch-daily-reminder"
            />
          </div>

          {notifications.dailyReminder && notifications.enabled && (
            <div className="flex items-center gap-4 pl-4 border-l-2 border-muted">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div className="flex-1">
                <Label htmlFor="reminder-time">Reminder Time</Label>
              </div>
              <Input
                id="reminder-time"
                type="time"
                value={notifications.reminderTime}
                onChange={(e) =>
                  setNotifications((prev) => ({
                    ...prev,
                    reminderTime: e.target.value,
                  }))
                }
                className="w-32"
                data-testid="input-reminder-time"
              />
            </div>
          )}

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="streak-alerts" className="cursor-pointer">
                Streak Alerts
              </Label>
              <p className="text-sm text-muted-foreground">
                Get notified when your streak is at risk
              </p>
            </div>
            <Switch
              id="streak-alerts"
              checked={notifications.streakAlerts}
              onCheckedChange={(v) =>
                setNotifications((prev) => ({ ...prev, streakAlerts: v }))
              }
              disabled={!notifications.enabled}
              data-testid="switch-streak-alerts"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="weekly-report" className="cursor-pointer">
                Weekly Report
              </Label>
              <p className="text-sm text-muted-foreground">
                Receive a weekly progress summary
              </p>
            </div>
            <Switch
              id="weekly-report"
              checked={notifications.weeklyReport}
              onCheckedChange={(v) =>
                setNotifications((prev) => ({ ...prev, weeklyReport: v }))
              }
              disabled={!notifications.enabled}
              data-testid="switch-weekly-report"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Download className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">Data & Privacy</CardTitle>
          </div>
          <CardDescription>
            Manage your data and account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button variant="outline" className="w-full justify-start" data-testid="button-export-data">
            <Download className="h-4 w-4 mr-2" />
            Export My Data
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-destructive hover:text-destructive"
                data-testid="button-delete-account"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Account
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Account</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your
                  account and remove all your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Delete Account
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            <CardTitle className="text-base">About</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Version</span>
            <span className="text-sm font-medium">1.0.0</span>
          </div>
          <Separator />
          <Button variant="ghost" className="w-full justify-start" data-testid="button-help">
            <HelpCircle className="h-4 w-4 mr-2" />
            Help & Support
          </Button>
          <Button variant="ghost" className="w-full justify-start" data-testid="button-about">
            <ExternalLink className="h-4 w-4 mr-2" />
            About Ultimate Genius
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

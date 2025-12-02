import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme-context";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { FABButton } from "@/components/layout/fab-button";

import Dashboard from "@/pages/dashboard";
import TasksPage from "@/pages/tasks";
import LearnPage from "@/pages/learn";
import QuizPage from "@/pages/quiz";
import TrackPage from "@/pages/track";
import InsightsPage from "@/pages/insights";
import FeedPage from "@/pages/feed";
import ProfilePage from "@/pages/profile";
import SettingsPage from "@/pages/settings";
import OnboardingPage from "@/pages/onboarding";
import NotFound from "@/pages/not-found";

function MainLayout({ children }: { children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex min-h-screen w-full">
        <div className="hidden md:block">
          <AppSidebar />
        </div>
        <div className="flex flex-col flex-1 w-full">
          <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 py-3 md:hidden">
            <SidebarTrigger data-testid="button-sidebar-trigger" />
            <span className="font-bold text-lg gradient-text">Ultimate Genius</span>
            <div className="w-8" />
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
        <MobileNav />
        <FABButton />
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <MainLayout><Dashboard /></MainLayout>} />
      <Route path="/tasks" component={() => <MainLayout><TasksPage /></MainLayout>} />
      <Route path="/learn" component={() => <MainLayout><LearnPage /></MainLayout>} />
      <Route path="/quiz" component={() => <MainLayout><QuizPage /></MainLayout>} />
      <Route path="/track" component={() => <MainLayout><TrackPage /></MainLayout>} />
      <Route path="/insights" component={() => <MainLayout><InsightsPage /></MainLayout>} />
      <Route path="/feed" component={() => <MainLayout><FeedPage /></MainLayout>} />
      <Route path="/profile" component={() => <MainLayout><ProfilePage /></MainLayout>} />
      <Route path="/settings" component={() => <MainLayout><SettingsPage /></MainLayout>} />
      <Route path="/onboarding" component={OnboardingPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;

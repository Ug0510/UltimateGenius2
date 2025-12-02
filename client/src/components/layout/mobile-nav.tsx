import { useLocation, Link } from "wouter";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ListChecks,
  BookOpen,
  Brain,
  Code,
} from "lucide-react";

const mobileNav = [
  { name: "Home", href: "/", icon: LayoutDashboard },
  { name: "Tasks", href: "/tasks", icon: ListChecks },
  { name: "Learn", href: "/learn", icon: BookOpen },
  { name: "Quiz", href: "/quiz", icon: Brain },
  { name: "Track", href: "/track", icon: Code },
];

export function MobileNav() {
  const [location] = useLocation();
  const { world } = useTheme();

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden"
      )}
    >
      <div className="flex items-center justify-around py-2">
        {mobileNav.map((item) => {
          const isActive = location === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              data-testid={`mobile-nav-${item.name.toLowerCase()}`}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 text-xs transition-colors",
                isActive
                  ? world === "gaming"
                    ? "text-primary"
                    : "text-primary"
                  : "text-muted-foreground"
              )}
            >
              <div
                className={cn(
                  "relative p-1.5 rounded-lg transition-all",
                  isActive &&
                    (world === "gaming"
                      ? "bg-primary/20"
                      : "bg-primary/10")
                )}
              >
                <Icon className="h-5 w-5" />
                {world === "gaming" && isActive && (
                  <div className="absolute inset-0 rounded-lg bg-primary/20 blur-sm" />
                )}
              </div>
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

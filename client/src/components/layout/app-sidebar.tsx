import { useLocation, Link } from "wouter";
import { useTheme } from "@/lib/theme-context";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeSwitcher } from "@/components/theme-switcher";
import {
  LayoutDashboard,
  ListChecks,
  BookOpen,
  Brain,
  Code,
  BarChart3,
  Newspaper,
  User,
  Settings,
  Zap,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Today's Tasks", href: "/tasks", icon: ListChecks },
  { name: "Learn", href: "/learn", icon: BookOpen },
  { name: "Quiz", href: "/quiz", icon: Brain },
  { name: "Track", href: "/track", icon: Code },
  { name: "Insights", href: "/insights", icon: BarChart3 },
  { name: "Feed", href: "/feed", icon: Newspaper },
];

const bottomNavigation = [
  { name: "Profile", href: "/profile", icon: User },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { world } = useTheme();

  return (
    <Sidebar className={cn(world === "gaming" && "sidebar-glow")}>
      <SidebarHeader className="border-b p-4">
        <Link href="/" className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl",
              world === "gaming"
                ? "bg-gradient-to-br from-primary to-secondary"
                : "bg-primary"
            )}
          >
            <Zap className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span
              className={cn(
                "font-bold text-lg leading-tight",
                world === "gaming" && "gradient-text"
              )}
            >
              Ultimate Genius
            </span>
            <span className="text-xs text-muted-foreground">
              {world === "gaming" ? "Level Up Your DSA" : "Master DSA"}
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => {
                const isActive = location === item.href;
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                      className={cn(
                        world === "gaming" && isActive && "bg-primary/20 text-primary"
                      )}
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {bottomNavigation.map((item) => {
                const isActive = location === item.href;
                const Icon = item.icon;

                return (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      data-testid={`nav-${item.name.toLowerCase()}`}
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <Icon className="h-5 w-5" />
                        <span>{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="p-4 border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="" />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  UG
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Guest User</span>
                <span className="text-xs text-muted-foreground">Level 1</span>
              </div>
            </div>
            <ThemeSwitcher />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

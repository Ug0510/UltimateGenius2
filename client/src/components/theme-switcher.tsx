import { useTheme } from "@/lib/theme-context";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Gamepad2, Briefcase, Sun, Moon, Monitor, Palette } from "lucide-react";

export function ThemeSwitcher() {
  const { world, setWorld, darkMode, setDarkMode, isDark } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          data-testid="button-theme-switcher"
          className="relative"
        >
          <Palette className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Theme World</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() => setWorld("gaming")}
          data-testid="menu-item-gaming"
          className="gap-2"
        >
          <Gamepad2 className="h-4 w-4" />
          <span>Gaming Zone</span>
          {world === "gaming" && (
            <span className="ml-auto text-xs text-primary">Active</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setWorld("professional")}
          data-testid="menu-item-professional"
          className="gap-2"
        >
          <Briefcase className="h-4 w-4" />
          <span>Professional</span>
          {world === "professional" && (
            <span className="ml-auto text-xs text-primary">Active</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={() => setDarkMode("light")}
          data-testid="menu-item-light"
          className="gap-2"
        >
          <Sun className="h-4 w-4" />
          <span>Light</span>
          {darkMode === "light" && (
            <span className="ml-auto text-xs text-primary">Active</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setDarkMode("dark")}
          data-testid="menu-item-dark"
          className="gap-2"
        >
          <Moon className="h-4 w-4" />
          <span>Dark</span>
          {darkMode === "dark" && (
            <span className="ml-auto text-xs text-primary">Active</span>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setDarkMode("system")}
          data-testid="menu-item-system"
          className="gap-2"
        >
          <Monitor className="h-4 w-4" />
          <span>System</span>
          {darkMode === "system" && (
            <span className="ml-auto text-xs text-primary">Active</span>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function QuickThemeToggle() {
  const { world, setWorld } = useTheme();
  
  return (
    <Button
      variant={world === "gaming" ? "default" : "outline"}
      size="sm"
      onClick={() => setWorld(world === "gaming" ? "professional" : "gaming")}
      data-testid="button-quick-theme-toggle"
      className="gap-2"
    >
      {world === "gaming" ? (
        <>
          <Gamepad2 className="h-4 w-4" />
          <span className="hidden sm:inline">Gaming</span>
        </>
      ) : (
        <>
          <Briefcase className="h-4 w-4" />
          <span className="hidden sm:inline">Professional</span>
        </>
      )}
    </Button>
  );
}

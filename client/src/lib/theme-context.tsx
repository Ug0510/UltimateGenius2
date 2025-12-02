import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ThemeWorld } from "@shared/schema";

type DarkMode = "light" | "dark" | "system";

interface ThemeContextType {
  world: ThemeWorld;
  setWorld: (world: ThemeWorld) => void;
  darkMode: DarkMode;
  setDarkMode: (mode: DarkMode) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [world, setWorldState] = useState<ThemeWorld>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme-world");
      return (saved === "gaming" || saved === "professional") ? saved : "gaming";
    }
    return "gaming";
  });

  const [darkMode, setDarkModeState] = useState<DarkMode>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("dark-mode");
      return (saved === "light" || saved === "dark" || saved === "system") ? saved : "dark";
    }
    return "dark";
  });

  const [isDark, setIsDark] = useState(false);

  const setWorld = (newWorld: ThemeWorld) => {
    setWorldState(newWorld);
    localStorage.setItem("theme-world", newWorld);
  };

  const setDarkMode = (mode: DarkMode) => {
    setDarkModeState(mode);
    localStorage.setItem("dark-mode", mode);
  };

  useEffect(() => {
    const root = document.documentElement;
    
    root.classList.remove("gaming", "dark");
    
    if (world === "gaming") {
      root.classList.add("gaming");
    }
    
    let shouldBeDark = false;
    if (darkMode === "dark") {
      shouldBeDark = true;
    } else if (darkMode === "system") {
      shouldBeDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    
    if (shouldBeDark) {
      root.classList.add("dark");
    }
    
    setIsDark(shouldBeDark);
  }, [world, darkMode]);

  useEffect(() => {
    if (darkMode === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = (e: MediaQueryListEvent) => {
        const root = document.documentElement;
        if (e.matches) {
          root.classList.add("dark");
          setIsDark(true);
        } else {
          root.classList.remove("dark");
          setIsDark(false);
        }
      };
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, [darkMode]);

  return (
    <ThemeContext.Provider value={{ world, setWorld, darkMode, setDarkMode, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

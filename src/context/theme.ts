import { createContext, useContext } from "react";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export interface ThemeContextValue {
  /** The user's stored preference — may be "system". */
  theme: Theme;
  /** The actual theme currently applied to the page ("light" or "dark"). */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
}

// Keep this key in sync with the blocking inline script in index.html,
// which applies the class before first paint to avoid a theme flash.
export const THEME_STORAGE_KEY = "portfolio-theme";

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

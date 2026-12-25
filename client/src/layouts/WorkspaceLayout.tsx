import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";

import { useThemeStore } from "../stores/theme.store";

// applying selected theme to all workspace pages
function WorkspaceLayout() {
  const theme = useThemeStore((state) => state.theme);
  const isSystemDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;

  const [systemTheme, setSystemTheme] = useState(
    isSystemDark ? "dark" : "light",
  );

  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function handleThemeChange(e: MediaQueryListEvent) {
      setSystemTheme(e.matches ? "dark" : "light");
    }

    mediaQuery.addEventListener("change", handleThemeChange);

    return () => {
      mediaQuery.removeEventListener("change", handleThemeChange);
    };
  }, []);

  return (
    <div data-theme={resolvedTheme}>
      <Outlet />
    </div>
  );
}

export default WorkspaceLayout;

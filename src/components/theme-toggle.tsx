"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

// The script in layout.tsx puts the "light" class on <html> before the page shows, so the
// class is the one place that knows the theme. The server can't know it and says dark.
const isLight = () => document.documentElement.classList.contains("light");

function onThemeChange(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const light = useSyncExternalStore(onThemeChange, isLight, () => false);

  function toggle() {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted transition-colors hover:border-accent hover:text-foreground"
    >
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}

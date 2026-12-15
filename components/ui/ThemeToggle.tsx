"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    const current =
      (document.documentElement.getAttribute("data-theme") as "light" | "dark") ||
      (localStorage.getItem("cbs_theme") as "light" | "dark") ||
      "light";
    setTheme(current);

    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<"light" | "dark">;
      if (customEvent.detail) {
        setTheme(customEvent.detail);
      }
    };

    window.addEventListener("cbs-theme-change", handleThemeChange);
    return () => window.removeEventListener("cbs-theme-change", handleThemeChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme: "light" | "dark" = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("cbs_theme", nextTheme);
    } catch {
      // storage unavailable
    }
    window.dispatchEvent(
      new CustomEvent<"light" | "dark">("cbs-theme-change", { detail: nextTheme })
    );
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 p-2 rounded-lg transition-colors duration-150",
        "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--site-surface-hover)] hover:border-[var(--ink-soft)]",
        className
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <div className="relative w-4 h-4 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {mounted && isDark ? (
            <motion.div
              key="moon"
              initial={shouldReduceMotion ? false : { rotate: -60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { rotate: 60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="text-[var(--accent-ink)]"
            >
              <Moon size={16} />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={shouldReduceMotion ? false : { rotate: 60, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { rotate: -60, scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="text-[var(--ink)]"
            >
              <Sun size={16} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showLabel && (
        <span className="text-xs font-medium">
          {isDark ? "Light" : "Dark"}
        </span>
      )}
    </button>
  );
}

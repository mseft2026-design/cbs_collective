"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Read current theme from html attribute or localStorage
    const current =
      (document.documentElement.getAttribute("data-theme") as "light" | "dark") ||
      (localStorage.getItem("cbs_theme") as "light" | "dark") ||
      "light";
    setTheme(current);

    const handleThemeChange = (e: Event) => {
      const customEvent = e as CustomEvent<"light" | "dark">;
      if (customEvent.detail) {
        setTheme(customEvent.detail);
      } else {
        const next =
          (document.documentElement.getAttribute("data-theme") as "light" | "dark") || "light";
        setTheme(next);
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
    // Dispatch event so other toggles sync immediately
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
        "relative inline-flex items-center justify-center gap-2 p-2 rounded-xl transition-all duration-300",
        "border border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-text)] hover:border-[var(--site-accent)]/60 hover:text-[var(--site-accent)]",
        "focus-visible:outline-2 focus-visible:outline-[var(--site-accent)] shadow-sm",
        className
      )}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {mounted && isDark ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-[#F5E500]"
            >
              <Moon size={18} className="fill-[#F5E500]/20 stroke-[2.2]" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="text-[#07518A]"
            >
              <Sun size={18} className="fill-[#F5E500]/40 stroke-[2.2]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showLabel && (
        <span className="text-xs font-semibold tracking-wide">
          {isDark ? "Light Mode" : "Dark Mode"}
        </span>
      )}
    </button>
  );
}

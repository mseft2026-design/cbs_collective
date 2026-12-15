"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  spotlight?: boolean;
  spotlightColor?: string;
  elevation?: boolean;
}

export function InteractiveCard({
  children,
  className = "",
  spotlight: _spotlight,
  spotlightColor: _spotlightColor,
  elevation = true,
}: InteractiveCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-[transform,border-color] duration-150 ease-out",
        elevation && "hover:-translate-y-0.5 hover:border-[var(--ink-soft)]",
        className
      )}
    >
      {children}
    </div>
  );
}

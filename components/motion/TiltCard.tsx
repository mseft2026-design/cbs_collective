"use client";

import { ReactNode, ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  spotlightIntensity?: number;
  scaleOnHover?: number;
  featured?: boolean;
}

/**
 * Editorial flat card container — 1px border, 12px radius, subtle 150ms hover lift.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt: _maxTilt,
  spotlightIntensity: _spotlightIntensity,
  scaleOnHover: _scaleOnHover,
  featured: _featured,
  ...htmlProps
}: TiltCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-[transform,border-color] duration-150 ease-out hover:-translate-y-0.5 hover:border-[var(--ink-soft)]",
        className
      )}
      {...htmlProps}
    >
      {children}
    </div>
  );
}

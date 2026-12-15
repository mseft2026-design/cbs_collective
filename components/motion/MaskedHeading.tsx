"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { VIEWPORT_ONCE } from "@/lib/motion";

interface MaskedHeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  splitWords?: boolean;
  trigger?: "load" | "scroll";
  delay?: number;
  stagger?: number;
}

/**
 * MaskedHeading — subtle editorial reveal (fade + translateY 12px over 350ms).
 * Keeps full accessible text in the heading and real spaces between words.
 */
export function MaskedHeading({
  children,
  as: Tag = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
}: MaskedHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const PlainTag = Tag;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  const MotionTag = motion[Tag as "h2"];
  const motionProps =
    trigger === "load"
      ? {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] as const },
        }
      : {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: VIEWPORT_ONCE,
          transition: { duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <MotionTag {...(motionProps as any)} className={className}>
      {children}
    </MotionTag>
  );
}

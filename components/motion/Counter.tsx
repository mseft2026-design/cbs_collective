"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CounterProps {
  value: string | number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export function Counter({
  value,
  duration = 0.6,
  className = "",
  suffix = "",
  prefix = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();

  const strVal = String(value).trim();
  const match = strVal.match(/^([^0-9]*)(\d+)(.*)$/);

  const parsedPrefix = prefix || (match ? match[1] : "");
  const targetNumber = match ? parseInt(match[2], 10) : NaN;
  const parsedSuffix = suffix || (match ? match[3] : "");

  // Never animate years or large numbers (>= 1000); render final value by default
  const shouldAnimate =
    !isNaN(targetNumber) && targetNumber > 0 && targetNumber < 1000 && !shouldReduceMotion;

  const [displayNumber, setDisplayNumber] = useState<number>(targetNumber);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!shouldAnimate || !isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(Math.max(1, Math.round(easeProgress * targetNumber)));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setDisplayNumber(targetNumber);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView, shouldAnimate, targetNumber, duration]);

  if (isNaN(targetNumber)) {
    return (
      <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {parsedPrefix}
      {shouldAnimate ? displayNumber : targetNumber}
      {parsedSuffix}
    </span>
  );
}

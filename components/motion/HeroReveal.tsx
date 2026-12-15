"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroRevealProps {
  eyebrow?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
  primaryBtnText?: string;
  primaryBtnLink?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;
  batchLabel?: string;
  enrolledCount?: string;
  location?: string;
  headingSizeCls?: string;
  textAlignCls?: string;
  showEyebrow?: boolean;
  mobileTextCenter?: boolean;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HeroReveal({
  eyebrow = "Centre for Budget Studies, CUSAT",
  title = "M.Sc. Econometrics and Financial Technology, Batch 2026–2028",
  description = "Our students are studying quantitative economics, applied econometrics, public finance, and financial technology at Cochin University of Science and Technology.",
  primaryBtnText = "Meet the students",
  primaryBtnLink = "#our-batch",
  secondaryBtnText = "About the Centre",
  secondaryBtnLink = "/about",
  location = "Kalamassery, Kochi",
  textAlignCls = "text-left",
  showEyebrow = true,
}: HeroRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Column: Staggered Editorial Reveal */}
      <motion.div
        className={cn("lg:col-span-7 space-y-6", textAlignCls)}
        initial={shouldReduceMotion ? "visible" : "hidden"}
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.08,
            },
          },
        }}
      >
        {showEyebrow && eyebrow && (
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } },
            }}
            className="section-label"
          >
            {eyebrow}
          </motion.span>
        )}

        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
          }}
          className="font-semibold text-[var(--ink)] tracking-tight"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
            }}
            className="text-base sm:text-lg text-[var(--muted)] leading-relaxed"
          >
            {description}
          </motion.p>
        )}

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
          }}
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          <Link href={primaryBtnLink} className="btn-primary group">
            <span>{primaryBtnText}</span>
            <ArrowRight
              size={16}
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>

          <Link href={secondaryBtnLink} className="btn-outline">
            <span>{secondaryBtnText}</span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Right Column: Clean Institutional Summary Card */}
      <motion.div
        className="lg:col-span-5"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.15, ease: EASE_OUT }}
      >
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-hover)] hover:border-[var(--ink-soft)] transition-all duration-200 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--accent-ink)] shrink-0">
              <GraduationCap size={20} aria-hidden />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-ink)]">
                Class of 2026–2028
              </div>
              <div className="text-sm font-semibold text-[var(--ink)]">
                Centre for Budget Studies (CBS)
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border)] space-y-2">
            <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
              Cochin University of Science and Technology
            </div>
            <p className="text-sm text-[var(--text)] leading-relaxed">
              M.Sc. Econometrics and Financial Technology · Our Students &amp; Academic Community
            </p>
            <p className="text-xs text-[var(--muted)] inline-flex items-center gap-1.5 pt-1">
              <MapPin size={12} className="text-[var(--accent-ink)]" aria-hidden />
              <span>{location}</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

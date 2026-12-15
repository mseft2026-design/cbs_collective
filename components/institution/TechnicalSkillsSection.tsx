"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { TechnicalSkillsContent, TechnicalSkillItem } from "@/types/cms";
import { VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TechnicalSkillsSectionProps {
  data: TechnicalSkillsContent;
  headingSizeCls?: string;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function TechnicalSkillsSection({ data }: TechnicalSkillsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleSkills: TechnicalSkillItem[] = (data?.skills || [])
    .filter((s) => !s.isHidden)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="max-w-2xl mb-8"
      >
        <span className="section-label">Curriculum Tooling</span>
        <h2 className="mt-2 font-semibold text-[var(--ink)]">
          {data?.title || "Technical Skills"}
        </h2>
        <p className="text-sm text-[var(--muted)] mt-2">
          {data?.subtitle ||
            "Statistical, econometric, and data analysis software covered across the programme."}
        </p>
      </motion.div>

      <motion.ul
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        initial={shouldReduceMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.045,
            },
          },
        }}
      >
        {visibleSkills.map((skill) => (
          <motion.li
            key={skill.id}
            variants={{
              hidden: { opacity: 0, y: 14, scale: 0.97 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.4, ease: EASE_OUT },
              },
            }}
            className="group bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4 h-28 flex flex-col items-center justify-center text-center shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] hover:border-[var(--accent)]/60"
          >
            <div
              className={cn(
                "h-12 w-full flex items-center justify-center px-2 py-1 transition-colors duration-200",
                !skill.invertInDark && "dark:bg-white/95 dark:rounded-lg"
              )}
            >
              {skill.logoUrl ? (
                <img
                  src={skill.logoUrl}
                  alt={skill.name}
                  loading="lazy"
                  className={cn(
                    "max-h-10 max-w-[110px] w-auto h-auto object-contain transition-transform duration-200 ease-out group-hover:scale-105",
                    skill.invertInDark && "dark:invert"
                  )}
                />
              ) : (
                <span className="text-sm font-semibold text-[var(--muted)]">
                  {skill.name}
                </span>
              )}
            </div>
            <span className="mt-2 text-xs font-medium text-[var(--text)] transition-colors duration-150 group-hover:text-[var(--ink)]">
              {skill.name}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import type {
  InternshipExperienceContent,
  InternshipCategoryItem,
} from "@/types/cms";
import { VIEWPORT_ONCE } from "@/lib/motion";

interface InternshipExperienceSectionProps {
  data: InternshipExperienceContent;
  headingSizeCls?: string;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function InternshipExperienceSection({
  data,
}: InternshipExperienceSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleCategories: InternshipCategoryItem[] = (data?.categories || [])
    .filter((c) => !c.isHidden)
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
        <span className="section-label">Placements &amp; Internships</span>
        <h2 className="mt-2 font-semibold text-[var(--ink)]">
          {data?.title || "Internship Experience"}
        </h2>
        <p className="text-sm text-[var(--muted)] mt-2">
          {data?.subtitle ||
            "CBS students have previously interned at these organisations."}
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        initial={shouldReduceMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.08,
            },
          },
        }}
      >
        {visibleCategories.map((category) => {
          const visibleOrgs = (category.organisations || [])
            .filter((o) => !o.isHidden)
            .slice()
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

          return (
            <motion.div
              key={category.id}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: EASE_OUT },
                },
              }}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-5 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] hover:border-[var(--accent)]/50"
            >
              <h3 className="text-base font-semibold text-[var(--ink)] pb-3 mb-4 border-b border-[var(--border)]">
                {category.name}
              </h3>

              <ul className="grid grid-cols-2 gap-3">
                {visibleOrgs.map((org) => (
                  <li
                    key={org.id}
                    className="group rounded-lg border border-[var(--border)] bg-[var(--bg)]/60 p-3 h-24 flex flex-col items-center justify-center text-center transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:bg-[var(--surface)]"
                  >
                    {org.logoUrl && (
                      <div className="h-10 w-full flex items-center justify-center mb-1.5 px-2 py-0.5 dark:bg-white/95 dark:rounded-md">
                        <img
                          src={org.logoUrl}
                          alt={org.name}
                          loading="lazy"
                          className="max-h-8 max-w-[100px] w-auto h-auto object-contain transition-transform duration-200 ease-out group-hover:scale-105"
                        />
                      </div>
                    )}
                    <span className="text-xs font-medium text-[var(--text)] leading-tight line-clamp-2">
                      {org.name}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

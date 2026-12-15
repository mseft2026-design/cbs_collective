"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { TechnicalSkillsContent, TechnicalSkillItem } from "@/types/cms";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { EASINGS, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TechnicalSkillsSectionProps {
  data: TechnicalSkillsContent;
  headingSizeCls?: string;
}

export function TechnicalSkillsSection({
  data,
  headingSizeCls = "text-3xl sm:text-4xl",
}: TechnicalSkillsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleSkills: TechnicalSkillItem[] = (data?.skills || [])
    .filter((s) => !s.isHidden)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div>
      <div className="max-w-2xl mb-10">
        <MaskedHeading
          as="h2"
          className={cn("font-extrabold text-[var(--site-text)] tracking-tight", headingSizeCls)}
          stagger={0.07}
        >
          {data?.title || "Technical Skills"}
        </MaskedHeading>
        {data?.subtitle && (
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.45, delay: 0.15, ease: EASINGS.smoothOut }}
            className="text-sm sm:text-base text-[var(--site-text-muted)] mt-2.5 leading-relaxed"
          >
            {data.subtitle}
          </motion.p>
        )}
      </div>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
        initial={shouldReduceMotion ? "visible" : "hidden"}
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.045,
              delayChildren: shouldReduceMotion ? 0 : 0.1,
            },
          },
        }}
      >
        {visibleSkills.map((skill) => (
          <motion.div
            key={skill.id}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: EASINGS.smoothOut },
              },
            }}
            className="group bg-[var(--site-surface)] border border-[var(--site-border)] rounded-2xl p-5 flex flex-col items-center justify-between text-center hover:-translate-y-1 hover:shadow-md hover:border-[var(--site-accent)]/40 transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform"
          >
            <div
              className={cn(
                "w-full h-16 flex items-center justify-center px-2 py-1.5 transition-colors duration-300",
                !skill.invertInDark && "dark:bg-white/95 dark:rounded-xl"
              )}
            >
              {skill.logoUrl ? (
                <img
                  src={skill.logoUrl}
                  alt={skill.name}
                  loading="lazy"
                  className={cn(
                    "max-h-12 max-w-full w-auto h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-105",
                    skill.invertInDark && "dark:invert"
                  )}
                />
              ) : (
                <span className="text-sm font-bold text-[var(--site-text-muted)]">
                  {skill.name}
                </span>
              )}
            </div>

            <div className="mt-3 w-full">
              <h3 className="text-xs sm:text-sm font-semibold text-[var(--site-text)] leading-snug transition-colors duration-200 group-hover:text-[var(--site-accent)]">
                {skill.name}
              </h3>
              {skill.description && (
                <p className="text-[11px] text-[var(--site-text-muted)] mt-1 leading-relaxed line-clamp-2">
                  {skill.description}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Brain,
  Lightbulb,
  Presentation,
  Users,
  Compass,
  MessageSquare,
  Target,
  CheckCircle2,
} from "lucide-react";
import type {
  TechnicalSkillsContent,
  TechnicalSkillItem,
  SoftSkillItem,
} from "@/types/cms";
import { VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface TechnicalSkillsSectionProps {
  data: TechnicalSkillsContent;
  headingSizeCls?: string;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const SOFT_SKILL_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  Brain,
  Lightbulb,
  Presentation,
  Users,
  Compass,
  MessageSquare,
  Target,
  CheckCircle2,
};

const DEFAULT_SOFT_SKILLS: SoftSkillItem[] = [
  { id: "soft-analytical", name: "Analytical & Critical Thinking", icon: "Brain", order: 1 },
  { id: "soft-problem-solving", name: "Problem Solving", icon: "Lightbulb", order: 2 },
  { id: "soft-communication", name: "Communication & Presentation", icon: "Presentation", order: 3 },
  { id: "soft-teamwork", name: "Teamwork & Collaboration", icon: "Users", order: 4 },
  { id: "soft-adaptability", name: "Adaptability & Learning Agility", icon: "Compass", order: 5 },
];

export function TechnicalSkillsSection({ data }: TechnicalSkillsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleSkills: TechnicalSkillItem[] = (data?.skills || [])
    .filter((s) => !s.isHidden)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const rawSoftSkills = data?.softSkills ?? DEFAULT_SOFT_SKILLS;
  const visibleSoftSkills: SoftSkillItem[] = rawSoftSkills
    .filter((s) => !s.isHidden)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const showSoftSkills = !data?.softSkillsHidden && visibleSoftSkills.length > 0;

  return (
    <div className="space-y-12">
      {/* Overall Skills Header */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        className="max-w-2xl"
      >
        <span className="section-label">Curriculum &amp; Competencies</span>
        <h2 className="mt-2 font-semibold text-[var(--ink)]">Skills</h2>
      </motion.div>

      {/* Subsection A: Technical Skills */}
      <div className="space-y-5">
        <div className="max-w-2xl">
          <h3 className="text-lg sm:text-xl font-semibold text-[var(--ink)]">
            {data?.title || "Technical Skills"}
          </h3>
          <p className="text-sm text-[var(--muted)] mt-1">
            {data?.subtitle ||
              "Statistical, econometric, and data analysis software covered across the programme."}
          </p>
        </div>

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

      {/* Subsection B: Soft Skills */}
      {showSoftSkills && (
        <div className="pt-8 border-t border-[var(--border)] space-y-5">
          <div className="max-w-2xl">
            <h3 className="text-lg sm:text-xl font-semibold text-[var(--ink)]">
              {data?.softSkillsTitle || "Soft Skills"}
            </h3>
            {data?.softSkillsSubtitle !== "" && (
              <p className="text-sm text-[var(--muted)] mt-1">
                {data?.softSkillsSubtitle ||
                  "Core analytical, problem-solving, communication, and collaborative competencies."}
              </p>
            )}
          </div>

          <motion.ul
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
            initial={shouldReduceMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.05,
                },
              },
            }}
          >
            {visibleSoftSkills.map((soft) => {
              const IconComp = SOFT_SKILL_ICONS[soft.icon || "Brain"] || Brain;
              return (
                <motion.li
                  key={soft.id}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.35, ease: EASE_OUT },
                    },
                  }}
                  className="group bg-[var(--surface)] border border-[var(--border)] rounded-xl p-4 flex items-center gap-3 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] hover:border-[var(--accent)]/60"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--accent-ink)] flex items-center justify-center shrink-0 transition-colors duration-150 group-hover:border-[var(--accent)]/50">
                    <IconComp size={17} aria-hidden />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[var(--text)] leading-snug">
                    {soft.name}
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      )}
    </div>
  );
}

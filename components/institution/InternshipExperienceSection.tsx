"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Landmark,
  Building2,
  Briefcase,
  LineChart,
  TrendingUp,
  ShieldCheck,
  Calculator,
  Cpu,
  Sprout,
  Umbrella,
} from "lucide-react";
import type {
  InternshipExperienceContent,
  InternshipCategoryItem,
  CapstoneProjectAreaItem,
} from "@/types/cms";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { EASINGS, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface InternshipExperienceSectionProps {
  data: InternshipExperienceContent;
  headingSizeCls?: string;
}

const CAPSTONE_ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  TrendingUp,
  ShieldCheck,
  Calculator,
  Cpu,
  Sprout,
  Umbrella,
};

function getCategoryIcon(index: number) {
  const icons = [Landmark, Building2, Briefcase, LineChart];
  return icons[index % icons.length];
}

export function InternshipExperienceSection({
  data,
  headingSizeCls = "text-3xl sm:text-4xl",
}: InternshipExperienceSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const visibleCategories: InternshipCategoryItem[] = (data?.categories || [])
    .filter((c) => !c.isHidden)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const visibleCapstoneAreas: CapstoneProjectAreaItem[] = (data?.capstoneAreas || [])
    .filter((a) => !a.isHidden)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const showCapstone = !data?.capstoneHidden && visibleCapstoneAreas.length > 0;

  return (
    <div>
      {/* Exact Heading & Subtitle */}
      <div className="max-w-3xl mb-10">
        <MaskedHeading
          as="h2"
          className={cn("font-extrabold text-[var(--site-text)] tracking-tight", headingSizeCls)}
          stagger={0.07}
        >
          {data?.title || "Internship Experience"}
        </MaskedHeading>
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.45, delay: 0.15, ease: EASINGS.smoothOut }}
          className="text-sm sm:text-base text-[var(--site-text-muted)] mt-2.5 leading-relaxed italic"
        >
          {data?.subtitle || "CBS students have previously interned at these organisations."}
        </motion.p>
        <motion.div
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.5, delay: 0.25, ease: EASINGS.smoothOut }}
          className="w-16 h-0.5 bg-[var(--site-accent)] rounded-full mt-3 opacity-80 origin-left"
        />
      </div>

      {/* Main Layout: 4 Organisation Categories + Industry-Guided Capstone Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <motion.div
          className={cn(
            "grid grid-cols-1 sm:grid-cols-2 gap-5",
            showCapstone ? "lg:col-span-8" : "lg:col-span-12"
          )}
          initial={shouldReduceMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.08,
                delayChildren: shouldReduceMotion ? 0 : 0.1,
              },
            },
          }}
        >
          {visibleCategories.map((category, catIdx) => {
            const CategoryIcon = getCategoryIcon(catIdx);
            const visibleOrgs = (category.organisations || [])
              .filter((o) => !o.isHidden)
              .slice()
              .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

            return (
              <motion.div
                key={category.id}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: EASINGS.smoothOut },
                  },
                }}
                className="bg-[var(--site-surface)] border border-[var(--site-border)] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:border-[var(--site-accent)]/35 hover:shadow-md transition-[border-color,box-shadow] duration-300 ease-out"
              >
                {/* Category Header */}
                <div className="px-5 py-3.5 bg-[var(--site-bg-alt)] border-b border-[var(--site-border)] flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[var(--site-accent)]/12 text-[var(--site-accent)] flex items-center justify-center shrink-0">
                    <CategoryIcon size={15} />
                  </div>
                  <h3 className="text-sm font-bold text-[var(--site-text)] tracking-tight">
                    {category.name}
                  </h3>
                </div>

                {/* Organisations Grid */}
                <div className="p-4 grid grid-cols-2 gap-3 flex-1 items-stretch">
                  {visibleOrgs.map((org) => (
                    <div
                      key={org.id}
                      className="group rounded-xl border border-[var(--site-border)]/70 bg-[var(--site-bg)]/50 p-3 flex flex-col items-center justify-center text-center hover:-translate-y-0.5 hover:border-[var(--site-accent)]/40 hover:shadow-xs transition-[transform,border-color,box-shadow] duration-250 ease-out"
                    >
                      {org.logoUrl && (
                        <div className="w-full h-11 flex items-center justify-center mb-2 px-1.5 py-1 dark:bg-white/95 dark:rounded-lg">
                          <img
                            src={org.logoUrl}
                            alt={org.name}
                            loading="lazy"
                            className="max-h-9 max-w-full w-auto h-auto object-contain transition-transform duration-250 ease-out group-hover:scale-105"
                          />
                        </div>
                      )}
                      <span className="text-[11px] sm:text-xs font-medium text-[var(--site-text)] leading-snug">
                        {org.name}
                      </span>
                      {org.description && (
                        <span className="text-[10px] text-[var(--site-text-muted)] mt-1 leading-tight">
                          {org.description}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Industry-Guided Capstone Projects */}
        {showCapstone && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, delay: 0.18, ease: EASINGS.smoothOut }}
            className="lg:col-span-4 bg-[var(--site-surface)] border border-[var(--site-border)] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:border-[var(--site-accent)]/35 hover:shadow-md transition-[border-color,box-shadow] duration-300 ease-out"
          >
            <div className="px-5 py-3.5 bg-[var(--site-bg-alt)] border-b border-[var(--site-border)] flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[var(--site-accent)]/12 text-[var(--site-accent)] flex items-center justify-center shrink-0">
                <TrendingUp size={15} />
              </div>
              <h3 className="text-sm font-bold text-[var(--site-text)] tracking-tight">
                {data?.capstoneTitle || "Industry-Guided Capstone Projects"}
              </h3>
            </div>

            <div className="p-4 flex flex-col gap-2.5 flex-1 justify-between">
              {visibleCapstoneAreas.map((area) => {
                const AreaIcon = CAPSTONE_ICON_MAP[area.icon || "TrendingUp"] || TrendingUp;
                return (
                  <div
                    key={area.id}
                    className="group flex items-center gap-3 px-3.5 py-3 rounded-xl bg-[var(--site-bg)]/60 border border-[var(--site-border)]/70 hover:translate-x-0.5 hover:border-[var(--site-accent)]/40 transition-[transform,border-color] duration-250 ease-out"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--site-surface)] border border-[var(--site-border)] text-[var(--site-accent)] flex items-center justify-center shrink-0 transition-transform duration-250 ease-out group-hover:scale-105">
                      <AreaIcon size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-semibold text-[var(--site-text)] leading-snug">
                        {area.title}
                      </div>
                      {area.description && (
                        <div className="text-[11px] text-[var(--site-text-muted)] mt-0.5 leading-snug">
                          {area.description}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

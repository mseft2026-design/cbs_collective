"use client";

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
        <h2 className={cn("font-extrabold text-[var(--site-text)] tracking-tight", headingSizeCls)}>
          {data?.title || "Internship Experience"}
        </h2>
        <p className="text-sm sm:text-base text-[var(--site-text-muted)] mt-2.5 leading-relaxed italic">
          {data?.subtitle || "CBS students have previously interned at these organisations."}
        </p>
        <div className="w-16 h-0.5 bg-[var(--site-accent)] rounded-full mt-3 opacity-80" />
      </div>

      {/* Main Layout: 4 Organisation Categories + Industry-Guided Capstone Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className={cn(
            "grid grid-cols-1 sm:grid-cols-2 gap-5",
            showCapstone ? "lg:col-span-8" : "lg:col-span-12"
          )}
        >
          {visibleCategories.map((category, catIdx) => {
            const CategoryIcon = getCategoryIcon(catIdx);
            const visibleOrgs = (category.organisations || [])
              .filter((o) => !o.isHidden)
              .slice()
              .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

            return (
              <div
                key={category.id}
                className="bg-[var(--site-surface)] border border-[var(--site-border)] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:border-[var(--site-accent)]/35 transition-colors"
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
                      className="rounded-xl border border-[var(--site-border)]/70 bg-[var(--site-bg)]/50 p-3 flex flex-col items-center justify-center text-center hover:border-[var(--site-accent)]/40 hover:shadow-xs transition-all duration-200"
                    >
                      {org.logoUrl && (
                        <div className="w-full h-11 flex items-center justify-center mb-2 px-1.5 py-1 dark:bg-white/95 dark:rounded-lg">
                          <img
                            src={org.logoUrl}
                            alt={org.name}
                            loading="lazy"
                            className="max-h-9 max-w-full w-auto h-auto object-contain"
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
              </div>
            );
          })}
        </div>

        {/* Industry-Guided Capstone Projects */}
        {showCapstone && (
          <div className="lg:col-span-4 bg-[var(--site-surface)] border border-[var(--site-border)] rounded-2xl overflow-hidden flex flex-col shadow-xs">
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
                    className="flex items-center gap-3 px-3.5 py-3 rounded-xl bg-[var(--site-bg)]/60 border border-[var(--site-border)]/70 hover:border-[var(--site-accent)]/40 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[var(--site-surface)] border border-[var(--site-border)] text-[var(--site-accent)] flex items-center justify-center shrink-0">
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
          </div>
        )}
      </div>
    </div>
  );
}

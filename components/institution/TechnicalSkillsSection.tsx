"use client";

import type { TechnicalSkillsContent, TechnicalSkillItem } from "@/types/cms";
import { cn } from "@/lib/utils";

interface TechnicalSkillsSectionProps {
  data: TechnicalSkillsContent;
  headingSizeCls?: string;
}

export function TechnicalSkillsSection({
  data,
  headingSizeCls = "text-3xl sm:text-4xl",
}: TechnicalSkillsSectionProps) {
  const visibleSkills: TechnicalSkillItem[] = (data?.skills || [])
    .filter((s) => !s.isHidden)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div>
      <div className="max-w-2xl mb-10">
        <h2 className={cn("font-extrabold text-[var(--site-text)] tracking-tight", headingSizeCls)}>
          {data?.title || "Technical Skills"}
        </h2>
        {data?.subtitle && (
          <p className="text-sm sm:text-base text-[var(--site-text-muted)] mt-2.5 leading-relaxed">
            {data.subtitle}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {visibleSkills.map((skill) => (
          <div
            key={skill.id}
            className="group bg-[var(--site-surface)] border border-[var(--site-border)] rounded-2xl p-5 flex flex-col items-center justify-between text-center hover:-translate-y-0.5 hover:shadow-md hover:border-[var(--site-accent)]/40 transition-all duration-300"
          >
            <div
              className={cn(
                "w-full h-16 flex items-center justify-center px-2 py-1.5 transition-colors",
                !skill.invertInDark && "dark:bg-white/95 dark:rounded-xl"
              )}
            >
              {skill.logoUrl ? (
                <img
                  src={skill.logoUrl}
                  alt={skill.name}
                  loading="lazy"
                  className={cn(
                    "max-h-12 max-w-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105",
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
              <h3 className="text-xs sm:text-sm font-semibold text-[var(--site-text)] leading-snug">
                {skill.name}
              </h3>
              {skill.description && (
                <p className="text-[11px] text-[var(--site-text-muted)] mt-1 leading-relaxed line-clamp-2">
                  {skill.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

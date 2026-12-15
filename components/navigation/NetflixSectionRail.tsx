"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronRight, Layers, Minus, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface RailItem {
  id: string;
  label: string;
  shortLabel?: string;
  badge: string;
}

// Map from section type → anchor id (must match SECTION_ANCHOR_MAP in SectionRenderer)
const TYPE_TO_ANCHOR: Record<string, string> = {
  hero: "hero",
  stats: "stats",
  about: "about-centre",
  cusat: "cusat",
  vision_mission: "vision-mission",
  curriculum: "curriculum",
  technical_skills: "technical-skills",
  internship_experience: "internship-experience",
  programme: "programme",
  faculty: "faculty",
  students: "our-batch",
  milestones: "milestones",
};

// Map from section type → human-readable rail label
const TYPE_TO_LABEL: Record<string, { label: string; shortLabel: string }> = {
  hero:                  { label: "Executive Briefing",     shortLabel: "Overview"    },
  stats:                 { label: "Key Statistics",         shortLabel: "Stats"       },
  about:                 { label: "About the Centre",       shortLabel: "About"       },
  cusat:                 { label: "About CUSAT",            shortLabel: "CUSAT"       },
  vision_mission:        { label: "Vision & Mission",       shortLabel: "Vision"      },
  curriculum:            { label: "Curriculum",             shortLabel: "Curriculum"  },
  technical_skills:      { label: "Technical Skills",       shortLabel: "Skills"      },
  internship_experience: { label: "Internship Experience",  shortLabel: "Internships" },
  programme:             { label: "M.Sc. Programme",        shortLabel: "Programme"   },
  faculty:               { label: "Faculty & Leadership",   shortLabel: "Faculty"     },
  students:              { label: "2026–2028 Students",     shortLabel: "Students"    },
  milestones:            { label: "Milestones",             shortLabel: "Milestones"  },
};

export interface RailSection {
  id: string;
  type: string;
  order: number;
}

interface NetflixSectionRailProps {
  sections: RailSection[];
}

export function NetflixSectionRail({ sections }: NetflixSectionRailProps) {
  // Build rail items from live sections config, preserving order
  const RAIL_SECTIONS: RailItem[] = sections
    .sort((a, b) => a.order - b.order)
    .map((sec, idx) => {
      const anchor = TYPE_TO_ANCHOR[sec.type] ?? sec.id;
      const labels = TYPE_TO_LABEL[sec.type] ?? { label: sec.type, shortLabel: sec.type };
      return {
        id: anchor,
        label: labels.label,
        shortLabel: labels.shortLabel,
        badge: String(idx + 1).padStart(2, "0"),
      };
    });

  const [activeId, setActiveId] = useState<string>(RAIL_SECTIONS[0]?.id ?? "hero");
  const [isVisible, setIsVisible] = useState(false);
  const [isDocked, setIsDocked] = useState(true);
  const railRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isClickScrollingRef = useRef(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Show rail after scrolling past initial hero billboard
  useEffect(() => {
    function handleScroll() {
      const sy = window.scrollY;
      setIsVisible(sy > 180);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track sections via IntersectionObserver — re-run when RAIL_SECTIONS changes
  const railSectionIds = RAIL_SECTIONS.map((s) => s.id).join(",");
  useEffect(() => {
    const sectionIds = RAIL_SECTIONS.map((s) => s.id);
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !isClickScrollingRef.current) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-25% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [railSectionIds]);

  // Smooth scroll to section
  const handleJump = (id: string) => {
    // Lock observer from overriding active pill during smooth scrolling
    isClickScrollingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 1000);

    setActiveId(id);
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.pushState(null, "", "/");
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", `/#${id}`);
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence mode="wait">
      {isDocked ? (
        <motion.div
          key="docked-pill"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <button
            type="button"
            onClick={() => setIsDocked(false)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--site-surface)] backdrop-blur-xl border border-[var(--site-border)] text-[var(--site-accent)] text-xs font-bold uppercase tracking-wider shadow-xl hover:bg-[var(--site-accent)] hover:text-[var(--site-btn-primary-text)] transition-all"
          >
            <Layers size={13} />
            <span>Sections</span>
            <Maximize2 size={12} />
          </button>
        </motion.div>
      ) : (
        <motion.aside
          key="expanded-rail"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="sticky top-[68px] z-40 bg-[var(--site-header-bg)] backdrop-blur-2xl border-y border-[var(--site-border)] py-2.5 shadow-md"
          aria-label="Section Quick Navigator"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Left Category Indicator */}
            <div className="hidden sm:flex items-center gap-2 shrink-0 text-[var(--site-text-subtle)] text-[11px] font-semibold tracking-wider uppercase">
              <Layers size={13} className="text-[var(--site-accent)]" />
              <span>Sections</span>
              <ChevronRight size={12} className="text-[var(--site-text-subtle)]" />
            </div>

            {/* Horizontal Scroll Track with zero ugly scrollbars */}
            <div
              ref={railRef}
              className="flex-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
            >
              {RAIL_SECTIONS.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleJump(sec.id)}
                    className={cn(
                      "relative shrink-0 flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 outline-none select-none",
                      isActive
                        ? "text-[var(--site-btn-primary-text)] font-bold shadow-md"
                        : "text-[var(--site-text-muted)] hover:text-[var(--site-text)] hover:bg-[var(--site-surface-hover)]"
                    )}
                  >
                    {/* Active Glowing Pill */}
                    {isActive && (
                      <motion.div
                        layoutId="activeRailPill"
                        className="absolute inset-0 rounded-full bg-[var(--site-accent)] -z-10 shadow-sm"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 600, damping: 30 }
                        }
                      />
                    )}

                    <span
                      className={cn(
                        "text-[10px] font-mono px-1 py-0.2 rounded transition-colors",
                        isActive
                          ? "bg-black/20 text-white font-bold"
                          : "text-[var(--site-accent)] font-semibold"
                      )}
                    >
                      {sec.badge}
                    </span>
                    <span className="truncate">{sec.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Controls: Batch Quick Badge & Minimize Rail */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleJump("our-batch")}
                className="hidden md:flex text-[11px] font-bold tracking-wider uppercase text-[var(--site-accent)] hover:text-[var(--site-text)] px-2.5 py-1 rounded-md bg-[var(--site-surface)] border border-[var(--site-border)] transition-all items-center gap-1.5"
              >
                <Sparkles size={11} />
                <span>26 Students</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDocked(true)}
                className="p-1 rounded-md text-[var(--site-text-subtle)] hover:text-[var(--site-text)] hover:bg-[var(--site-surface-hover)] transition-colors"
                title="Minimize section navigation rail"
                aria-label="Minimize section navigation rail"
              >
                <Minus size={14} />
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

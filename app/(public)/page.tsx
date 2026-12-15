import type { Metadata } from "next";
import { Megaphone, ArrowRight } from "lucide-react";
import { getAllCmsContent } from "@/lib/cms";
import { getPublishedStudents } from "@/lib/students";
import { getPageSectionsConfig } from "@/lib/actions";
import { SectionRenderer } from "@/components/builder/SectionRenderer";
import { NetflixSectionRail, type RailSection } from "@/components/navigation/NetflixSectionRail";

export const metadata: Metadata = {
  title: "CBS CUSAT — Academic Batch 2026–2028 | Centre for Budget Studies",
  description:
    "Official website of the Centre for Budget Studies, Cochin University of Science and Technology (CUSAT). Representing Academic Batch 2026–2028.",
};

export const revalidate = 60;

export default async function HomePage() {
  const [cms, students, sectionsConfig] = await Promise.all([
    getAllCmsContent(),
    getPublishedStudents(),
    getPageSectionsConfig(false), // Published config only
  ]);

  const { announcements } = cms;

  // Get visible sections sorted by order
  const visibleSections = (sectionsConfig?.sections || [])
    .filter((s: any) => !s.isHidden && !s.isDeleted)
    .sort((a: any, b: any) => a.order - b.order);

  return (
    <div className="space-y-0 selection:bg-[var(--site-accent)] selection:text-[var(--site-btn-primary-text)]">
      {/* ── ANNOUNCEMENT NOTICE BAR ───────────────────────────── */}
      {announcements?.enabled && (
        <aside
          aria-label="Announcement"
          className="bg-[var(--site-surface)] border-b border-[var(--site-border)] text-[var(--site-text)] text-xs py-2.5 px-4 text-center sticky top-0 z-40 backdrop-blur-md"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1 font-bold text-[var(--site-accent)] uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full bg-[var(--site-surface-hover)] border border-[var(--site-border)]">
              <Megaphone size={11} /> {announcements.badge || "Announcement"}
            </span>
            <span className="text-[var(--site-text)]">{announcements.message}</span>
            {announcements.linkText && announcements.linkUrl && (
              <a
                href={announcements.linkUrl}
                className="font-semibold text-[var(--site-accent)] hover:underline inline-flex items-center gap-1 ml-1"
              >
                <span>{announcements.linkText}</span>
                <ArrowRight size={11} />
              </a>
            )}
          </div>
        </aside>
      )}

      {/* ── NETFLIX-STYLE STICKY SECTION RAIL ──────────────────── */}
      <NetflixSectionRail sections={visibleSections as RailSection[]} />

      {/* ── DYNAMIC SECTIONS FROM BUILDER CONFIG ───────────────── */}
      {visibleSections.map((section: any) => (
        <SectionRenderer
          key={section.id}
          section={section}
          students={students}
          cmsFallback={cms}
        />
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import { getAllCmsContent } from "@/lib/cms";
import { getPublishedStudents } from "@/lib/students";
import { getPageSectionsConfig } from "@/lib/actions";
import { SectionRenderer } from "@/components/builder/SectionRenderer";

export const metadata: Metadata = {
  title: "Academic Batch 2026–2028",
  description:
    "Student showcase and academic profile for the Centre for Budget Studies (CBS), Cochin University of Science and Technology (CUSAT), Batch 2026–2028.",
};

export const revalidate = 60;

export default async function HomePage() {
  const [cms, students, sectionsConfig] = await Promise.all([
    getAllCmsContent(),
    getPublishedStudents(),
    getPageSectionsConfig(false),
  ]);

  const visibleSections = (sectionsConfig?.sections || [])
    .filter((s: any) => !s.isHidden && !s.isDeleted)
    .sort((a: any, b: any) => a.order - b.order);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Centre for Budget Studies, CUSAT",
    alternateName: "CBS CUSAT",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://cbscusat.vercel.app",
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "Cochin University of Science and Technology",
      url: "https://cusat.ac.in",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "CUSAT Main Campus, South Kalamassery",
      addressLocality: "Kochi",
      addressRegion: "Kerala",
      postalCode: "682022",
      addressCountry: "IN",
    },
    email: "cbs@cusat.ac.in",
  };

  return (
    <div className="space-y-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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

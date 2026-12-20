import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, User } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { StudentCvActions } from "@/components/students/StudentCvActions";
import { getPublishedStudentBySlugOrId } from "@/lib/students";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const { student } = await getPublishedStudentBySlugOrId(id);
  if (!student) return { title: "Student Not Found" };

  const description =
    student.summary ||
    student.introduction ||
    `${student.full_name} — M.Sc. Econometrics and Financial Technology, Batch 2026–2028, Centre for Budget Studies, CUSAT.`;

  return {
    title: `${student.full_name} — Batch 2026–2028`,
    description,
    alternates: {
      canonical: `/students/${student.slug}`,
    },
    openGraph: {
      title: `${student.full_name} | CBS CUSAT`,
      description,
      url: `/students/${student.slug}`,
      type: "profile",
    },
  };
}

export const revalidate = 60;

export default async function StudentProfilePage({ params }: Props) {
  const { id } = await params;
  const { student, matchedById } = await getPublishedStudentBySlugOrId(id);

  if (!student) notFound();

  if (matchedById && student.slug !== id) {
    redirect(`/students/${student.slug}`);
  }

  const skills = student.interests ?? [];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: student.full_name,
    description: student.summary || student.introduction || undefined,
    affiliation: {
      "@type": "EducationalOrganization",
      name: "Centre for Budget Studies, CUSAT",
    },
    sameAs: student.linkedin_url ? [student.linkedin_url] : undefined,
    knowsAbout: skills.length > 0 ? skills : undefined,
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-site max-w-4xl">
        <Link
          href="/#our-batch"
          className="inline-flex items-center gap-2 text-[var(--muted)] hover:text-[var(--ink)] text-sm font-medium mb-8"
        >
          <ArrowLeft size={16} aria-hidden />
          <span>Back to students</span>
        </Link>

        <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden md:flex shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
          {/* Portrait (4:5) */}
          <div className="relative w-full aspect-[4/5] md:w-72 shrink-0 bg-[var(--site-bg-alt)] border-b md:border-b-0 md:border-r border-[var(--border)] overflow-hidden">
            {student.photo_url ? (
              <Image
                src={student.photo_url}
                alt={`Portrait of ${student.full_name}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 288px"
                loading="lazy"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
                  <User size={40} className="text-[var(--muted)]" aria-hidden />
                </div>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col flex-1 justify-between space-y-6">
            <div>
              <span className="section-label">
                M.Sc. Econometrics and Financial Technology · 2026–2028
              </span>
              <h1 className="text-2xl sm:text-3xl font-semibold text-[var(--ink)] mt-2 mb-3">
                {student.full_name}
              </h1>

              {student.interested_in && (
                <p className="text-sm text-[var(--text)] mb-3">
                  <span className="font-semibold">Interested in:</span> {student.interested_in}
                </p>
              )}

              {skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg)] border border-[var(--border)] text-[var(--text)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              {(student.introduction || student.summary) && (
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed whitespace-pre-line">
                  {student.introduction || student.summary}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border)]">
              {student.cv_url && student.cv_preview_url && (
                <StudentCvActions
                  studentName={student.full_name}
                  downloadUrl={student.cv_url}
                  previewUrl={student.cv_preview_url}
                  fileType={student.cv_file_type}
                />
              )}

              {student.linkedin_url && (
                <a
                  href={student.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm"
                  aria-label={`${student.full_name} on LinkedIn`}
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn Profile</span>
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Eye, User } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { CvPreviewModal } from "@/components/students/CvPreviewModal";
import { StudentWithUrls } from "@/types/student";

interface StudentCardProps {
  student: StudentWithUrls;
  index?: number;
}

export function StudentCard({ student, index = 0 }: StudentCardProps) {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const skills = student.interests ?? [];
  const displaySkills = skills.slice(0, 3);
  const extraCount = skills.length - displaySkills.length;
  const summaryText = (student.summary || student.introduction || "").trim();
  const hasCv = Boolean(student.cv_url && student.cv_preview_url);

  return (
    <>
      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some", margin: "120px 0px 80px 0px" }}
        transition={{
          duration: 0.3,
          delay: shouldReduceMotion ? 0 : Math.min((index % 4) * 0.04, 0.15),
          ease: [0.16, 1, 0.3, 1],
        }}
        className="group relative flex flex-col h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-hover)] hover:border-[var(--accent)]/60"
      >
        {/* 4:5 Portrait */}
        <div className="relative w-full aspect-[4/5] bg-[var(--site-bg-alt)] overflow-hidden shrink-0 border-b border-[var(--border)]">
          {student.photo_url ? (
            <Image
              src={student.photo_url}
              alt={`Portrait of ${student.full_name}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
                <User size={28} className="text-[var(--muted)]" aria-hidden />
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-[var(--ink)] leading-snug transition-colors duration-150 group-hover:text-[var(--accent-ink)]">
              <Link
                href={`/students/${student.slug}`}
                aria-label={`View ${student.full_name}'s profile`}
                className="after:absolute after:inset-0 focus:outline-none"
              >
                {student.full_name}
              </Link>
            </h3>

            {student.linkedin_url && (
              <a
                href={student.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${student.full_name} on LinkedIn`}
                className="relative z-10 p-1.5 rounded-md text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg)] transition-colors duration-150 shrink-0"
              >
                <LinkedInIcon size={15} />
              </a>
            )}
          </div>

          {summaryText && (
            <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-1 mt-1.5">
              {summaryText}
            </p>
          )}

          {student.interested_in && (
            <p className="text-[11px] text-[var(--muted)] mt-1 line-clamp-1">
              <span className="font-medium text-[var(--text)]">Interested in:</span>{" "}
              {student.interested_in}
            </p>
          )}

          {/* Max 3 skill chips + +N */}
          {displaySkills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
              {displaySkills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[var(--bg)] border border-[var(--border)] text-[var(--text)]"
                >
                  {skill}
                </span>
              ))}
              {extraCount > 0 && (
                <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[var(--bg)] border border-[var(--border)] text-[var(--muted)] font-mono tabular-nums">
                  +{extraCount}
                </span>
              )}
            </div>
          )}

          {/* Actions: Profile + View CV */}
          <div className="flex items-center gap-2 mt-auto pt-3 border-t border-[var(--border)]">
            <Link
              href={`/students/${student.slug}`}
              className="relative z-10 btn-outline py-1.5 px-3 text-xs flex-1 justify-center"
            >
              Profile
            </Link>

            {hasCv ? (
              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                className="relative z-10 btn-primary py-1.5 px-3 text-xs flex-1 justify-center"
                aria-label={`View ${student.full_name}'s CV`}
              >
                <Eye size={13} aria-hidden />
                <span>View CV</span>
              </button>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                title="CV not uploaded"
                className="relative z-10 py-1.5 px-3 text-xs flex-1 justify-center inline-flex items-center gap-1.5 text-[var(--muted)] border border-[var(--border)] rounded-lg bg-[var(--bg)]/50 opacity-60 cursor-not-allowed"
              >
                <span>CV unavailable</span>
              </button>
            )}
          </div>
        </div>
      </motion.article>

      {hasCv && student.cv_url && student.cv_preview_url && (
        <CvPreviewModal
          isOpen={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
          studentName={student.full_name}
          previewUrl={student.cv_preview_url}
          downloadUrl={student.cv_url}
          fileType={student.cv_file_type}
        />
      )}
    </>
  );
}

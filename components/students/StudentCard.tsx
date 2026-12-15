"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, User, ArrowUpRight } from "lucide-react";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { StudentWithUrls } from "@/types/student";
import { TiltCard } from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";
import { EASINGS } from "@/lib/motion";

interface StudentCardProps {
  student: StudentWithUrls;
  index?: number;
}

export function StudentCard({ student, index = 0 }: StudentCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const interests = student.interests ?? [];
  const displayInterests = interests.slice(0, 3);
  const hasMore = interests.length > 3;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.04, 0.35),
        ease: EASINGS.smoothOut,
      }}
      className="h-full"
    >
      <TiltCard
        className="glass-card flex flex-col h-full overflow-hidden border-[var(--site-border)] hover:border-[var(--site-accent)]/50 group transition-all duration-300 relative bg-[var(--site-surface)] shadow-sm hover:shadow-md"
        maxTilt={5}
        spotlightIntensity={0.08}
        scaleOnHover={1.015}
      >
        {/* 1:1 Square Photo Container */}
        <div className="relative w-full aspect-square bg-[var(--site-bg-alt)] overflow-hidden shrink-0">
          {/* Shimmer skeleton until image loads */}
          {student.photo_url && !imageLoaded && (
            <div className="absolute inset-0 skeleton-shimmer z-0" />
          )}

          {student.photo_url ? (
            <Image
              src={student.photo_url}
              alt={`Portrait of ${student.full_name}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className={cn(
                "object-cover object-center transition-all duration-700 ease-out group-hover:scale-105",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
              priority={false}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--site-surface)] to-[var(--site-bg-alt)]">
              <div className="w-20 h-20 rounded-full bg-[var(--site-surface-hover)] border border-[var(--site-border)] flex items-center justify-center">
                <User size={36} className="text-[var(--site-text-subtle)]" />
              </div>
            </div>
          )}

          {/* Vignette — natural depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--site-surface)]/80 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none" />

          {/* Accent frame reveal on hover */}
          <div className="absolute inset-0 border-2 border-[var(--site-accent)]/0 group-hover:border-[var(--site-accent)]/30 pointer-events-none transition-all duration-400 rounded-[inherit]" />
        </div>

        {/* Content Body */}
        <div className="flex flex-col flex-1 p-5 relative z-10">
          <h3 className="font-bold text-[var(--site-text)] text-base tracking-tight mb-2 group-hover:text-[var(--site-accent)] transition-colors duration-300">
            {student.full_name}
          </h3>

          {/* Interests Badges */}
          {displayInterests.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {displayInterests.map((interest, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[var(--site-surface-hover)] border border-[var(--site-border)] text-[var(--site-text-muted)] transition-colors"
                >
                  {interest}
                </span>
              ))}
              {hasMore && (
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-[var(--site-surface-hover)] text-[var(--site-text-subtle)]">
                  +{interests.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Biography excerpt */}
          {student.introduction && (
            <p className="text-xs text-[var(--site-text-muted)] leading-relaxed line-clamp-3 mb-5 flex-1">
              {student.introduction}
            </p>
          )}

          {/* Actions Bar */}
          <div className="flex items-center gap-2 mt-auto pt-3 border-t border-[var(--site-border)]">
            {student.linkedin_url && (
              <a
                href={student.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline py-2 px-3 text-xs flex-1 justify-center group/btn transition-transform active:scale-95"
                aria-label={`${student.full_name} LinkedIn profile`}
              >
                <LinkedInIcon size={13} className="transition-transform duration-200 group-hover/btn:scale-110" />
                <span>LinkedIn</span>
              </a>
            )}

            {student.cv_url && (
              <a
                href={student.cv_url}
                download
                className="btn-primary py-2 px-3 text-xs flex-1 justify-center group/btn transition-transform active:scale-95 shadow-sm hover:shadow-md"
                aria-label={`Download ${student.full_name}'s CV`}
              >
                <FileText size={13} className="transition-transform duration-200 group-hover/btn:-translate-y-0.5" />
                <span>Resume</span>
              </a>
            )}

            <Link
              href={`/students/${student.id}`}
              className="p-2 rounded-lg text-[var(--site-text-muted)] hover:text-[var(--site-text)] hover:bg-[var(--site-surface-hover)] border border-[var(--site-border)] transition-all shrink-0 hover:border-[var(--site-accent)] active:scale-95"
              title="View Full Profile"
              aria-label={`View profile of ${student.full_name}`}
            >
              <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}

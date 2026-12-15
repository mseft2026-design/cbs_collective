import Image from "next/image";
import { Building2 } from "lucide-react";
import { Faculty } from "@/config/faculty";

interface FacultyCardProps {
  member: Faculty;
}

export function FacultyCard({ member }: FacultyCardProps) {
  return (
    <div className="group relative bg-[var(--site-surface)] border border-[var(--site-border)] rounded-2xl overflow-hidden hover:scale-[1.02] hover:border-[var(--site-accent)]/50 hover:shadow-lg transition-all duration-500 flex flex-col h-full shadow-sm">
      {/* Top accent hairline on hover */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--site-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

      {/* 4:5 Portrait Container with natural framing and zero cut-off */}
      <div className="relative aspect-[4/5] w-full bg-[var(--site-bg-alt)] overflow-hidden shrink-0">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`Official portrait of ${member.name}`}
            fill
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={false}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--site-surface)] to-[var(--site-bg-alt)]">
            <div className="text-[var(--site-text-subtle)] text-6xl font-bold select-none">
              {member.name.charAt(0)}
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--site-surface)]/70 via-transparent to-transparent opacity-60 pointer-events-none group-hover:opacity-40 transition-opacity duration-500" />
      </div>

      {/* Profile Information */}
      <div className="p-6 flex flex-col flex-grow justify-between space-y-3 bg-[var(--site-surface)]">
        <div>
          <h3 className="text-lg font-bold text-[var(--site-text)] tracking-tight leading-snug group-hover:text-[var(--site-accent)] transition-colors duration-300">
            {member.name}
          </h3>
          <p className="text-xs font-semibold text-[var(--site-accent)] tracking-wide mt-1">
            {member.title}
          </p>
          {member.department && (
            <p className="text-xs text-[var(--site-text-muted)] font-medium flex items-center gap-1.5 mt-2">
              <Building2 className="w-3.5 h-3.5 text-[var(--site-text-subtle)] shrink-0" />
              <span>{member.department}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

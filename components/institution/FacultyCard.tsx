import Image from "next/image";
import { Faculty } from "@/config/faculty";

interface FacultyCardProps {
  member: Faculty;
}

export function FacultyCard({ member }: FacultyCardProps) {
  return (
    <article className="group flex flex-col items-start text-left transition-transform duration-200 ease-out hover:-translate-y-1">
      <div className="relative w-40 sm:w-44 lg:w-48 aspect-[4/5] rounded-lg bg-[var(--site-bg-alt)] border border-[var(--border)] group-hover:border-[var(--accent)]/60 overflow-hidden mb-3 shadow-[var(--shadow-card)] transition-colors duration-200">
        {member.photo ? (
          <Image
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            fill
            className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
            sizes="(min-width:1024px) 192px, 160px"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[var(--muted)] text-3xl font-semibold select-none">
            {member.name.charAt(0)}
          </div>
        )}
      </div>

      <h3 className="text-[18px] font-semibold text-[var(--ink)] leading-snug transition-colors duration-150 group-hover:text-[var(--accent-ink)]">
        {member.name}
      </h3>
      <p className="text-[14px] text-[var(--muted)] mt-0.5 leading-snug">
        {member.title}
        {member.department ? `, ${member.department}` : ""}
      </p>
    </article>
  );
}

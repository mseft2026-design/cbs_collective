"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { StudentCard } from "./StudentCard";
import { StudentWithUrls } from "@/types/student";

interface StudentGridProps {
  students: StudentWithUrls[];
}

export function StudentGrid({ students }: StudentGridProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) => {
      const skills = s.interests ?? [];
      return (
        s.full_name.toLowerCase().includes(q) ||
        s.summary?.toLowerCase().includes(q) ||
        s.introduction?.toLowerCase().includes(q) ||
        s.interested_in?.toLowerCase().includes(q) ||
        skills.some((sk) => sk.toLowerCase().includes(q))
      );
    });
  }, [students, query]);

  return (
    <div className="space-y-6">
      {/* Search + Live Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden
          />
          <input
            type="search"
            placeholder="Search by name or skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-site pl-10 pr-10 text-sm py-2"
            aria-label="Search students by name or skill"
            id="student-search"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)]"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div
          className="text-sm text-[var(--muted)] font-mono tabular-nums shrink-0"
          aria-live="polite"
        >
          Showing {filtered.length} of {students.length} students
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filtered.map((student, idx) => (
            <StudentCard key={student.id} student={student} index={idx} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] text-center py-16 px-4">
          <p className="font-semibold text-[var(--ink)] text-base mb-1">
            No matching student profiles
          </p>
          <p className="text-sm text-[var(--muted)] mx-auto">
            Try clearing or adjusting your search query.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 btn-outline text-xs py-2 px-4"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}

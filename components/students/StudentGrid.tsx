"use client";

import { useState, useMemo } from "react";
import { Search, X, Filter } from "lucide-react";
import { StudentCard } from "./StudentCard";
import { StudentWithUrls } from "@/types/student";
import { STUDENT_FILTER_CATEGORIES, cn } from "@/lib/utils";

interface StudentGridProps {
  students: StudentWithUrls[];
}

export function StudentGrid({ students }: StudentGridProps) {
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  function toggleCategory(category: string) {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  }

  function clearAllFilters() {
    setQuery("");
    setSelectedCategories([]);
  }

  const hasActiveFilters = query.trim().length > 0 || selectedCategories.length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      const studentTags = s.interests ?? [];

      if (selectedCategories.length > 0) {
        const matchesCategory = selectedCategories.some((cat) =>
          studentTags.some((tag) => tag.toLowerCase() === cat.toLowerCase())
        );
        if (!matchesCategory) return false;
      }

      if (!q) return true;

      return (
        s.full_name.toLowerCase().includes(q) ||
        s.summary?.toLowerCase().includes(q) ||
        s.introduction?.toLowerCase().includes(q) ||
        s.interested_in?.toLowerCase().includes(q) ||
        studentTags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [students, query, selectedCategories]);

  return (
    <div className="space-y-6">
      {/* Search + Live Count */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden
            />
            <input
              type="search"
              placeholder="Search by name or area of interest…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input-site pl-10 pr-10 text-sm py-2"
              aria-label="Search students by name or area of interest"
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

          <div className="flex items-center gap-3 shrink-0">
            <div
              className="text-sm text-[var(--muted)] font-mono tabular-nums"
              aria-live="polite"
            >
              Showing {filtered.length} of {students.length} students
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-medium text-[var(--accent-ink)] hover:text-[var(--ink)] underline underline-offset-2 transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Multi-Select Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2 pt-1"
          role="group"
          aria-label="Filter students by area of interest or expertise"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] mr-1">
            <Filter size={13} aria-hidden />
            <span>Filter by area:</span>
          </span>

          {STUDENT_FILTER_CATEGORIES.map((category) => {
            const isSelected = selectedCategories.includes(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => toggleCategory(category)}
                aria-pressed={isSelected}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-150",
                  isSelected
                    ? "bg-[var(--site-btn-primary-bg)] text-[var(--site-btn-primary-text)] border-[var(--site-btn-primary-bg)] font-semibold"
                    : "bg-[var(--surface)] text-[var(--text)] border-[var(--border)] hover:border-[var(--ink-soft)] hover:bg-[var(--site-surface-hover)]"
                )}
              >
                {category}
              </button>
            );
          })}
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
            {selectedCategories.length > 0
              ? "No students currently match the selected filters and search query."
              : "Try clearing or adjusting your search query."}
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-4 btn-outline text-xs py-2 px-4"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}

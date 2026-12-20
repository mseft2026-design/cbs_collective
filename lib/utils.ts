import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const STUDENT_FILTER_CATEGORIES = [
  "Finance",
  "Banking",
  "Data Analysis and Modelling",
  "Research",
  "ESG",
] as const;

export type StudentFilterCategory = (typeof STUDENT_FILTER_CATEGORIES)[number];

export const SKILL_TAXONOMY = [
  "R",
  "Python",
  "SQL",
  "Stata",
  "SPSS",
  "Excel",
  "Time Series",
  "Credit Risk",
  "Public Finance",
  "Financial Markets",
  "Data Visualisation",
] as const;

export type SkillTaxonomyTag = (typeof SKILL_TAXONOMY)[number];

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getStorageUrl(bucket: string, path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("/")) {
    return path;
  }
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) return null;
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;
}

export function generateFilename(originalName: string, prefix: string): string {
  const ext = originalName.split(".").pop()?.toLowerCase() || "bin";
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${random}.${ext}`;
}

export function formatInterests(interests: string[] | null): string {
  if (!interests || interests.length === 0) return "";
  return interests.join(" · ");
}

/**
 * Normalize whitespace and convert student names to clean Title Case,
 * preserving initials (e.g. "A. Parvathi", "P. K.").
 */
export function normalizeStudentName(raw: string): string {
  const cleaned = (raw || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return "";
  return cleaned
    .split(" ")
    .map((word) => {
      if (/^[A-Za-z]\.?$/.test(word)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

/**
 * Generate a URL-safe slug from a student's name (e.g. "A. Parvathi" -> "a-parvathi").
 */
export function slugifyStudentName(name: string): string {
  return (name || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "student";
}

/**
 * Map free-form or legacy student tags to consistent Title Case / fixed taxonomy casing.
 */
export function normalizeSkillTag(tag: string): string {
  const cleaned = (tag || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return "";
  const lower = cleaned.toLowerCase();

  const categoryMatch = STUDENT_FILTER_CATEGORIES.find(
    (c) => c.toLowerCase() === lower
  );
  if (categoryMatch) return categoryMatch;

  const exactMatch = SKILL_TAXONOMY.find((t) => t.toLowerCase() === lower);
  if (exactMatch) return exactMatch;

  if (lower === "ibm spss") return "SPSS";
  if (lower === "microsoft excel" || lower === "ms excel") return "Excel";
  if (lower === "data visualization" || lower === "data viz") return "Data Visualisation";
  if (lower === "econometrics" || lower === "time series analysis") return "Time Series";
  if (lower === "public budgeting" || lower === "fiscal policy") return "Public Finance";
  if (lower === "capital markets" || lower === "financial analysis") return "Financial Markets";

  return cleaned
    .split(" ")
    .map((w) => (w.length <= 3 && w === w.toUpperCase() ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
    .join(" ");
}

export function normalizeSkillTags(tags: string[] | null | undefined): string[] {
  if (!tags || !Array.isArray(tags)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of tags) {
    const normalized = normalizeSkillTag(raw);
    if (normalized && !seen.has(normalized.toLowerCase())) {
      seen.add(normalized.toLowerCase());
      result.push(normalized);
    }
  }
  return result;
}

export function getCvExtension(cvPath: string | null | undefined): string {
  if (!cvPath) return "";
  const cleanPath = cvPath.split("?")[0].split("#")[0];
  const parts = cleanPath.split(".");
  return parts.length > 1 ? parts.pop()!.toLowerCase() : "";
}

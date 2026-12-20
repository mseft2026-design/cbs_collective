import { StudentWithUrls } from "@/types/student";
import {
  getCvExtension,
  getStorageUrl,
  normalizeSkillTags,
  normalizeStudentName,
  slugifyStudentName,
} from "@/lib/utils";
import { placeholderStudents } from "@/lib/placeholder-students";

function enrichStudent(row: any, usedSlugs: Set<string>): StudentWithUrls {
  const normalizedName = normalizeStudentName(row.full_name || "");
  let slug = slugifyStudentName(normalizedName);
  if (usedSlugs.has(slug)) {
    const suffix = String(row.id || "").slice(0, 6);
    slug = suffix ? `${slug}-${suffix}` : `${slug}-${usedSlugs.size + 1}`;
  }
  usedSlugs.add(slug);

  const cvExt = getCvExtension(row.cv_path) || "pdf";

  return {
    ...row,
    full_name: normalizedName || row.full_name,
    interests: normalizeSkillTags(row.interests),
    slug,
    photo_url: getStorageUrl("student-photos", row.photo_path),
    cv_url: row.cv_path ? `/api/cv/${slug}` : null,
    cv_preview_url: row.cv_path ? `/api/cv/${slug}?mode=inline` : null,
    cv_file_type: row.cv_path ? cvExt : null,
  };
}

export async function getPublishedStudents(): Promise<StudentWithUrls[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey || supabaseUrl.includes("your-supabase")) {
    return placeholderStudents;
  }

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true })
      .order("full_name", { ascending: true });

    if (error || !data || data.length === 0) {
      return placeholderStudents;
    }

    const usedSlugs = new Set<string>();
    return data.map((s) => enrichStudent(s, usedSlugs));
  } catch {
    return placeholderStudents;
  }
}

export async function getPublishedStudentBySlugOrId(
  slugOrId: string
): Promise<{ student: StudentWithUrls | null; matchedById: boolean }> {
  const students = await getPublishedStudents();
  const bySlug = students.find((s) => s.slug === slugOrId);
  if (bySlug) {
    return { student: bySlug, matchedById: false };
  }
  const byId = students.find((s) => s.id === slugOrId);
  if (byId) {
    return { student: byId, matchedById: true };
  }
  return { student: null, matchedById: false };
}

import { StudentWithUrls } from "@/types/student";
import {
  SKILL_TAXONOMY,
  STUDENT_FILTER_CATEGORIES,
  slugifyStudentName,
} from "@/lib/utils";

// 26 placeholder students for display when the database is empty or not configured.
// Replace these by adding real students via the Admin dashboard.
export const placeholderStudents: StudentWithUrls[] = Array.from(
  { length: 26 },
  (_, i) => {
    const fullName = `Student ${String(i + 1).padStart(2, "0")}`;
    return {
      id: `placeholder-${i + 1}`,
      slug: slugifyStudentName(fullName),
      full_name: fullName,
      photo_path: null,
      photo_url: null,
      interests: [
        STUDENT_FILTER_CATEGORIES[i % STUDENT_FILTER_CATEGORIES.length],
        SKILL_TAXONOMY[i % SKILL_TAXONOMY.length],
      ],
      introduction:
        "Profile pending update via the student directory.",
      summary: null,
      interested_in: null,
      linkedin_url: null,
      cv_path: null,
      cv_url: null,
      published: true,
      display_order: i + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }
);

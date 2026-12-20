// CBS CUSAT — Student type definitions

export interface Student {
  id: string;
  full_name: string;
  photo_path: string | null;
  interests: string[] | null;
  introduction: string | null;
  summary?: string | null;
  interested_in?: string | null;
  linkedin_url: string | null;
  cv_path: string | null;
  published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface StudentFormData {
  full_name: string;
  interests: string[];
  introduction: string;
  summary?: string;
  interested_in?: string;
  linkedin_url: string;
  display_order: number;
  published: boolean;
}

export type StudentWithUrls = Student & {
  slug: string;
  photo_url: string | null;
  cv_url: string | null;
  cv_preview_url?: string | null;
  cv_file_type?: string | null;
};

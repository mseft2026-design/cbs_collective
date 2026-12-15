import { NextResponse } from "next/server";
import { getPublishedStudentBySlugOrId } from "@/lib/students";
import { createServiceClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const { student } = await getPublishedStudentBySlugOrId(slug);

  if (!student || !student.published || !student.cv_path) {
    return NextResponse.json({ error: "CV not found" }, { status: 404 });
  }

  if (
    student.cv_path.startsWith("http://") ||
    student.cv_path.startsWith("https://") ||
    student.cv_path.startsWith("/")
  ) {
    return NextResponse.redirect(student.cv_path, {
      status: 302,
      headers: { "Cache-Control": "no-store" },
    });
  }

  try {
    const service = createServiceClient();
    const { data, error } = await service.storage
      .from("student-cvs")
      .createSignedUrl(student.cv_path, 60, {
        download: `${student.slug}-cv.pdf`,
      });

    if (error || !data?.signedUrl) {
      return NextResponse.json(
        { error: "Unable to generate CV link" },
        { status: 500 }
      );
    }

    return NextResponse.redirect(data.signedUrl, {
      status: 302,
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "CV service unavailable" },
      { status: 500 }
    );
  }
}

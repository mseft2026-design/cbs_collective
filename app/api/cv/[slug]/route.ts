import { NextResponse } from "next/server";
import { getPublishedStudentBySlugOrId } from "@/lib/students";
import { createServiceClient } from "@/lib/supabase/server";
import { getCvExtension } from "@/lib/utils";

function getMimeType(ext: string): string {
  switch (ext) {
    case "pdf":
      return "application/pdf";
    case "doc":
      return "application/msword";
    case "docx":
      return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    default:
      return "application/octet-stream";
  }
}

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const { searchParams } = new URL(request.url);
  const isInline = searchParams.get("mode") === "inline";

  const { student } = await getPublishedStudentBySlugOrId(slug);

  if (!student || !student.published || !student.cv_path) {
    return NextResponse.json({ error: "CV not found" }, { status: 404 });
  }

  const ext = getCvExtension(student.cv_path) || "pdf";
  const mimeType = getMimeType(ext);
  const safeFileName = `${student.slug}-cv.${ext}`;
  const disposition = isInline
    ? `inline; filename="${safeFileName}"`
    : `attachment; filename="${safeFileName}"`;

  // Legacy external or local relative URL
  if (
    student.cv_path.startsWith("http://") ||
    student.cv_path.startsWith("https://") ||
    student.cv_path.startsWith("/")
  ) {
    if (student.cv_path.startsWith("/")) {
      return NextResponse.redirect(new URL(student.cv_path, request.url), {
        status: 302,
        headers: { "Cache-Control": "no-store" },
      });
    }
    try {
      const upstream = await fetch(student.cv_path);
      if (!upstream.ok) {
        return NextResponse.json({ error: "CV not accessible" }, { status: 404 });
      }
      const buffer = await upstream.arrayBuffer();
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          "Content-Type": mimeType,
          "Content-Disposition": disposition,
          "Cache-Control": "private, no-store",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch {
      return NextResponse.json(
        { error: "Unable to load CV file" },
        { status: 502 }
      );
    }
  }

  try {
    const service = createServiceClient();
    const { data, error } = await service.storage
      .from("student-cvs")
      .createSignedUrl(student.cv_path, 60);

    if (error || !data?.signedUrl) {
      return NextResponse.json(
        { error: "Unable to generate CV access link" },
        { status: 500 }
      );
    }

    const fileRes = await fetch(data.signedUrl);
    if (!fileRes.ok) {
      return NextResponse.json(
        { error: "CV file could not be retrieved" },
        { status: 404 }
      );
    }

    const fileBuffer = await fileRes.arrayBuffer();

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": mimeType,
        "Content-Disposition": disposition,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "CV service unavailable" },
      { status: 500 }
    );
  }
}

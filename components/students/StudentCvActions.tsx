"use client";

import { useState } from "react";
import { Eye, Download } from "lucide-react";
import { CvPreviewModal } from "@/components/students/CvPreviewModal";

interface StudentCvActionsProps {
  studentName: string;
  downloadUrl: string;
  previewUrl: string;
  fileType?: string | null;
}

export function StudentCvActions({
  studentName,
  downloadUrl,
  previewUrl,
  fileType,
}: StudentCvActionsProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setPreviewOpen(true)}
        className="btn-primary text-sm"
        aria-label={`View ${studentName}'s CV online`}
      >
        <Eye size={15} aria-hidden />
        <span>View CV</span>
      </button>

      <a
        href={downloadUrl}
        download
        className="btn-outline text-sm"
        aria-label={`Download ${studentName}'s CV`}
      >
        <Download size={15} aria-hidden />
        <span>Download CV</span>
      </a>

      <CvPreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        studentName={studentName}
        previewUrl={previewUrl}
        downloadUrl={downloadUrl}
        fileType={fileType}
      />
    </>
  );
}

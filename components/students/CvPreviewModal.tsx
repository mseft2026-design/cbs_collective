"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  X,
  Download,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  FileWarning,
  Loader2,
  RotateCw,
  Columns2,
  Maximize,
} from "lucide-react";

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  previewUrl: string;
  downloadUrl: string;
  fileType?: string | null;
}

type FitMode = "width" | "page" | "custom";

export function CvPreviewModal({
  isOpen,
  onClose,
  studentName,
  previewUrl,
  downloadUrl,
  fileType = "pdf",
}: CvPreviewModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const viewerAreaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<any>(null);
  const renderTaskRef = useRef<any>(null);

  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [fitMode, setFitMode] = useState<FitMode>("width");
  const [customScale, setCustomScale] = useState(1.1);
  const [effectiveScale, setEffectiveScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [reloadKey, setReloadKey] = useState(0);

  const normalizedType = (fileType || "pdf").toLowerCase();
  const isPdf = normalizedType === "pdf";

  // Lock body scroll and handle Escape key
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.fullscreenElement) {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setPageNumber((p) => Math.max(1, p - 1));
      } else if (e.key === "ArrowRight") {
        setPageNumber((p) => (numPages > 0 ? Math.min(numPages, p + 1) : p));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, numPages]);

  // Track fullscreen changes
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // Measure viewer area size responsively
  useEffect(() => {
    if (!isOpen || !viewerAreaRef.current) return;
    const el = viewerAreaRef.current;

    const updateSize = () => {
      setContainerSize({
        width: el.clientWidth,
        height: el.clientHeight,
      });
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen]);

  // Load PDF document when modal opens
  useEffect(() => {
    if (!isOpen || !isPdf) return;

    let cancelled = false;
    const controller = new AbortController();

    async function loadPdf() {
      setLoading(true);
      setErrorMsg(null);
      setPageNumber(1);
      setNumPages(0);

      try {
        const res = await fetch(previewUrl, {
          signal: controller.signal,
          credentials: "same-origin",
        });

        if (!res.ok) {
          throw new Error("Could not load the CV document.");
        }

        const buffer = await res.arrayBuffer();
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjsLib.getDocument({ data: buffer });
        const doc = await loadingTask.promise;

        if (cancelled) {
          (doc as any).destroy?.();
          return;
        }

        pdfDocRef.current = doc;
        setNumPages(doc.numPages);
      } catch (err: any) {
        if (cancelled || err?.name === "AbortError") return;
        setErrorMsg(
          err?.message || "Unable to display PDF preview. Please download the file instead."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      controller.abort();
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {}
      }
      if (pdfDocRef.current) {
        try {
          pdfDocRef.current.destroy();
        } catch {}
        pdfDocRef.current = null;
      }
    };
  }, [isOpen, isPdf, previewUrl, reloadKey]);

  // Render active PDF page onto canvas
  const renderPage = useCallback(async () => {
    const doc = pdfDocRef.current;
    const canvas = canvasRef.current;
    if (!doc || !canvas || numPages === 0 || containerSize.width === 0) return;

    if (renderTaskRef.current) {
      try {
        renderTaskRef.current.cancel();
      } catch {}
    }

    try {
      const page = await doc.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });

      const availableWidth = Math.max(260, containerSize.width - 32);
      const availableHeight = Math.max(300, containerSize.height - 32);

      let targetScale = customScale;
      if (fitMode === "width") {
        targetScale = Math.min(2.2, availableWidth / baseViewport.width);
      } else if (fitMode === "page") {
        const wScale = availableWidth / baseViewport.width;
        const hScale = availableHeight / baseViewport.height;
        targetScale = Math.min(2.2, Math.min(wScale, hScale));
      }

      targetScale = Math.max(0.4, Math.min(2.5, targetScale));
      setEffectiveScale(targetScale);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: targetScale });

      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const renderTask = page.render({
        canvasContext: ctx,
        viewport,
      });
      renderTaskRef.current = renderTask;
      await renderTask.promise;
    } catch (err: any) {
      if (err?.name === "RenderingCancelledException") return;
    }
  }, [numPages, pageNumber, fitMode, customScale, containerSize]);

  useEffect(() => {
    if (isOpen && isPdf && !loading && !errorMsg) {
      renderPage();
    }
  }, [isOpen, isPdf, loading, errorMsg, renderPage]);

  async function toggleFullscreen() {
    if (!modalRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await modalRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API unsupported or blocked
    }
  }

  function handleZoomIn() {
    setFitMode("custom");
    setCustomScale((prev) => Math.min(2.5, Number((effectiveScale + 0.2).toFixed(2))));
  }

  function handleZoomOut() {
    setFitMode("custom");
    setCustomScale((prev) => Math.max(0.5, Number((effectiveScale - 0.2).toFixed(2))));
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`CV preview for ${studentName}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="w-full max-w-5xl h-[92vh] bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Toolbar */}
        <div className="px-3 sm:px-5 py-3 border-b border-[var(--border)] bg-[var(--bg)] flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-semibold text-[var(--ink)] truncate">
              {studentName} — Curriculum Vitae
            </h2>
          </div>

          {/* PDF Controls */}
          {isPdf && !loading && !errorMsg && numPages > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Page Navigation */}
              <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5">
                <button
                  type="button"
                  onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                  disabled={pageNumber <= 1}
                  className="p-1.5 rounded-md text-[var(--ink)] hover:bg-[var(--bg)] disabled:opacity-35"
                  aria-label="Previous page"
                  title="Previous page"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="px-2 text-xs font-mono tabular-nums text-[var(--text)]">
                  {pageNumber} / {numPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
                  disabled={pageNumber >= numPages}
                  className="p-1.5 rounded-md text-[var(--ink)] hover:bg-[var(--bg)] disabled:opacity-35"
                  aria-label="Next page"
                  title="Next page"
                >
                  <ChevronRight size={15} />
                </button>
              </div>

              {/* Zoom Controls */}
              <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="p-1.5 rounded-md text-[var(--ink)] hover:bg-[var(--bg)]"
                  aria-label="Zoom out"
                  title="Zoom out"
                >
                  <ZoomOut size={15} />
                </button>
                <span className="px-1.5 text-xs font-mono tabular-nums text-[var(--muted)] min-w-[46px] text-center">
                  {Math.round(effectiveScale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="p-1.5 rounded-md text-[var(--ink)] hover:bg-[var(--bg)]"
                  aria-label="Zoom in"
                  title="Zoom in"
                >
                  <ZoomIn size={15} />
                </button>
              </div>

              {/* Fit Width / Fit Page */}
              <div className="hidden sm:inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5">
                <button
                  type="button"
                  onClick={() => setFitMode("width")}
                  className={`px-2 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1 transition-colors ${
                    fitMode === "width"
                      ? "bg-[var(--site-btn-primary-bg)] text-[var(--site-btn-primary-text)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                  title="Fit to width"
                >
                  <Columns2 size={13} aria-hidden />
                  <span>Fit Width</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFitMode("page")}
                  className={`px-2 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1 transition-colors ${
                    fitMode === "page"
                      ? "bg-[var(--site-btn-primary-bg)] text-[var(--site-btn-primary-text)]"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                  title="Fit to page"
                >
                  <Maximize size={13} aria-hidden />
                  <span>Fit Page</span>
                </button>
              </div>

              {/* Fullscreen */}
              <button
                type="button"
                onClick={toggleFullscreen}
                className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--bg)]"
                aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen view"}
                title={isFullscreen ? "Exit fullscreen" : "Fullscreen view"}
              >
                {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
            </div>
          )}

          {/* Download & Close */}
          <div className="flex items-center gap-2 ml-auto sm:ml-0">
            <a
              href={downloadUrl}
              download
              className="btn-primary text-xs py-1.5 px-3"
              aria-label={`Download ${studentName}'s CV`}
            >
              <Download size={14} aria-hidden />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={() => {
                if (document.fullscreenElement) {
                  document.exitFullscreen().catch(() => {});
                }
                onClose();
              }}
              className="btn-outline text-xs py-1.5 px-2.5"
              aria-label="Close CV preview"
            >
              <X size={15} aria-hidden />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </div>

        {/* Document Viewport */}
        <div
          ref={viewerAreaRef}
          className="flex-1 overflow-auto bg-[var(--site-bg-alt)] flex items-start justify-center p-4"
        >
          {!isPdf ? (
            <div className="my-auto max-w-md w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center mx-auto text-[var(--accent-ink)]">
                <FileWarning size={22} aria-hidden />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-[var(--ink)]">
                  Online preview unavailable for {normalizedType.toUpperCase()} files
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  Browser preview is supported for PDF documents. You can download the original {normalizedType.toUpperCase()} CV file directly to your device.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2.5 pt-1">
                <a href={downloadUrl} download className="btn-primary text-xs py-2 px-4">
                  <Download size={14} aria-hidden />
                  <span>Download CV</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-outline text-xs py-2 px-4"
                >
                  Back to Profile
                </button>
              </div>
            </div>
          ) : loading ? (
            <div className="my-auto flex flex-col items-center gap-3 text-[var(--muted)]">
              <Loader2 size={28} className="animate-spin text-[var(--accent-ink)]" />
              <p className="text-sm font-medium">Loading CV document…</p>
            </div>
          ) : errorMsg ? (
            <div className="my-auto max-w-md w-full bg-[var(--surface)] border border-[var(--border)] rounded-xl p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center mx-auto text-red-500">
                <FileWarning size={22} aria-hidden />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-[var(--ink)]">
                  Unable to load CV preview
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{errorMsg}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setReloadKey((k) => k + 1)}
                  className="btn-outline text-xs py-2 px-3.5"
                >
                  <RotateCw size={13} aria-hidden />
                  <span>Retry</span>
                </button>
                <a href={downloadUrl} download className="btn-primary text-xs py-2 px-4">
                  <Download size={14} aria-hidden />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="my-auto shadow-md border border-[var(--border)] bg-white rounded-md overflow-hidden">
              <canvas
                ref={canvasRef}
                aria-label={`Page ${pageNumber} of ${numPages} of ${studentName}'s CV`}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

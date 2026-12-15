"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Save,
  Send,
  Eye,
  EyeOff,
  RotateCcw,
  Plus,
  Trash2,
  Check,
  AlertCircle,
  Loader2,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon,
} from "lucide-react";
import { SectionKey } from "@/types/cms";
import { saveSectionContent, uploadCmsAsset } from "@/lib/actions";
import { TechnicalSkillsEditor } from "@/components/admin/cms/TechnicalSkillsEditor";
import { InternshipExperienceEditor } from "@/components/admin/cms/InternshipExperienceEditor";
import { FacultyEditor } from "@/components/admin/cms/FacultyEditor";
import { TechnicalSkillsSection } from "@/components/institution/TechnicalSkillsSection";
import { InternshipExperienceSection } from "@/components/institution/InternshipExperienceSection";

interface SectionEditorProps {
  sectionKey: SectionKey;
  initialContent: any;
  title: string;
  description: string;
}

export function SectionEditor({
  sectionKey,
  initialContent,
  title,
  description,
}: SectionEditorProps) {
  const [content, setContent] = useState<any>(initialContent || {});
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );
  const [uploadingAsset, setUploadingAsset] = useState(false);

  function updateField(key: string, val: any) {
    setContent((prev: any) => ({ ...prev, [key]: val }));
  }

  async function handleSave(status: "draft" | "published") {
    if (status === "draft") setSaving(true);
    else setPublishing(true);
    setStatusMsg(null);

    try {
      await saveSectionContent(sectionKey, content, status);
      setStatusMsg({
        type: "success",
        text: status === "published" ? "Content published live successfully!" : "Draft saved successfully.",
      });
    } catch (err: any) {
      setStatusMsg({
        type: "error",
        text: err.message || "Failed to save section content",
      });
    } finally {
      setSaving(false);
      setPublishing(false);
    }
  }

  async function uploadAssetFile(file: File): Promise<string> {
    setUploadingAsset(true);
    setStatusMsg(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await uploadCmsAsset(formData);
      setStatusMsg({ type: "success", text: "Image uploaded successfully." });
      return res.url;
    } catch (err: any) {
      setStatusMsg({ type: "error", text: err.message || "Upload failed" });
      throw err;
    } finally {
      setUploadingAsset(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>, fieldName: string) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingAsset(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await uploadCmsAsset(formData);
      updateField(fieldName, res.url);
      setStatusMsg({ type: "success", text: "Image uploaded successfully." });
    } catch (err: any) {
      setStatusMsg({ type: "error", text: err.message || "Upload failed" });
    } finally {
      setUploadingAsset(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="glass-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("edit")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "edit"
                ? "bg-[var(--site-accent)] text-[#090d16]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            Form Editor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === "preview"
                ? "bg-[var(--site-accent)] text-[#090d16]"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Eye size={13} />
            Interactive Preview
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleSave("draft")}
            disabled={saving || publishing}
            className="btn-outline text-xs py-2 px-3.5 flex items-center gap-1.5"
          >
            {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            onClick={() => handleSave("published")}
            disabled={saving || publishing}
            className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
          >
            {publishing ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
            <span>Publish Live</span>
          </button>
        </div>
      </div>

      {/* Status banner */}
      {statusMsg && (
        <div
          className={`p-3.5 rounded-xl text-xs flex items-center gap-2 border ${
            statusMsg.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-red-500/10 border-red-500/30 text-red-300"
          }`}
        >
          {statusMsg.type === "success" ? <Check size={14} /> : <AlertCircle size={14} />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {/* Editor Body */}
      {activeTab === "edit" ? (
        <div className="glass-card p-6 md:p-8 space-y-6">
          {/* RENDER SPECIFIC SECTION FORM */}
          {sectionKey === "header" && (
            <div className="space-y-6">
              {/* Brand & Logo */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Header Brand &amp; Logo
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Brand Title
                    </label>
                    <input
                      type="text"
                      value={content.brandTitle || ""}
                      onChange={(e) => updateField("brandTitle", e.target.value)}
                      className="input-site text-sm font-bold"
                      placeholder="CBS CUSAT"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Brand Subtitle
                    </label>
                    <input
                      type="text"
                      value={content.brandSubtitle || ""}
                      onChange={(e) => updateField("brandSubtitle", e.target.value)}
                      className="input-site text-sm"
                      placeholder="Academic Batch 2026–2028 · CUSAT"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Navbar Logo URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={content.logoUrl || ""}
                      onChange={(e) => updateField("logoUrl", e.target.value)}
                      className="input-site text-sm flex-1"
                      placeholder="/images/cbs-logo.png"
                    />
                    <label className="btn-outline text-xs py-2 px-3 cursor-pointer flex items-center gap-1.5 shrink-0">
                      <ImageIcon size={14} />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, "logoUrl")}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Navigation Menu Links
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const links = [...(content.navLinks || [])];
                      links.push({
                        id: `nav-${Date.now()}`,
                        label: "New Link",
                        href: "/#",
                        sectionId: "",
                        visible: true,
                        order: links.length + 1,
                      });
                      updateField("navLinks", links);
                    }}
                    className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5"
                  >
                    <Plus size={13} /> Add Nav Link
                  </button>
                </div>

                <div className="space-y-3">
                  {(content.navLinks || []).map((link: any, idx: number) => (
                    <div
                      key={link.id || idx}
                      className="p-3.5 rounded-xl bg-black/20 border border-white/10 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-white/50">
                          #{idx + 1} · {link.label || "Untitled"}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => {
                              const next = [...(content.navLinks || [])];
                              [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                              next.forEach((item: any, i: number) => (item.order = i + 1));
                              updateField("navLinks", next);
                            }}
                            className="p-1.5 rounded hover:bg-white/10 text-white/60 disabled:opacity-30"
                            title="Move Up"
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            type="button"
                            disabled={idx === (content.navLinks || []).length - 1}
                            onClick={() => {
                              const next = [...(content.navLinks || [])];
                              [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                              next.forEach((item: any, i: number) => (item.order = i + 1));
                              updateField("navLinks", next);
                            }}
                            className="p-1.5 rounded hover:bg-white/10 text-white/60 disabled:opacity-30"
                            title="Move Down"
                          >
                            <ArrowDown size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...(content.navLinks || [])];
                              next[idx] = { ...link, visible: link.visible === false };
                              updateField("navLinks", next);
                            }}
                            className="p-1.5 rounded hover:bg-white/10 text-white/70"
                            title={link.visible === false ? "Show Link" : "Hide Link"}
                          >
                            {link.visible === false ? <EyeOff size={13} /> : <Eye size={13} />}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const next = (content.navLinks || []).filter(
                                (_: any, i: number) => i !== idx
                              );
                              next.forEach((item: any, i: number) => (item.order = i + 1));
                              updateField("navLinks", next);
                            }}
                            className="p-1.5 rounded hover:bg-red-500/20 text-red-400"
                            title="Remove Link"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={link.label || ""}
                          onChange={(e) => {
                            const next = [...(content.navLinks || [])];
                            next[idx] = { ...link, label: e.target.value };
                            updateField("navLinks", next);
                          }}
                          className="input-site text-xs"
                          placeholder="Label"
                        />
                        <input
                          type="text"
                          value={link.href || ""}
                          onChange={(e) => {
                            const next = [...(content.navLinks || [])];
                            next[idx] = { ...link, href: e.target.value };
                            updateField("navLinks", next);
                          }}
                          className="input-site text-xs font-mono"
                          placeholder="/#section or /about"
                        />
                        <input
                          type="text"
                          value={link.sectionId || ""}
                          onChange={(e) => {
                            const next = [...(content.navLinks || [])];
                            next[idx] = { ...link, sectionId: e.target.value };
                            updateField("navLinks", next);
                          }}
                          className="input-site text-xs font-mono"
                          placeholder="Section ID (optional)"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Header CTA & Admin Icon */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Header Action Button &amp; Controls
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Primary Header Button Text
                    </label>
                    <input
                      type="text"
                      value={content.ctaText || ""}
                      onChange={(e) => updateField("ctaText", e.target.value)}
                      className="input-site text-sm"
                      placeholder="Meet Students"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Primary Header Button URL
                    </label>
                    <input
                      type="text"
                      value={content.ctaUrl || ""}
                      onChange={(e) => updateField("ctaUrl", e.target.value)}
                      className="input-site text-sm font-mono"
                      placeholder="/#our-batch"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-6 pt-1">
                  <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={content.ctaVisible !== false}
                      onChange={(e) => updateField("ctaVisible", e.target.checked)}
                    />
                    Show Header Action Button
                  </label>
                  <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={content.showAdminLink !== false}
                      onChange={(e) => updateField("showAdminLink", e.target.checked)}
                    />
                    Show Admin Console Link in Header
                  </label>
                </div>
              </div>
            </div>
          )}

          {sectionKey === "hero" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Cohort Badge
                  </label>
                  <input
                    type="text"
                    value={content.badge || ""}
                    onChange={(e) => updateField("badge", e.target.value)}
                    className="input-site text-sm"
                    placeholder="Academic Batch 2026–2028"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Subtitle / University
                  </label>
                  <input
                    type="text"
                    value={content.subtitle || ""}
                    onChange={(e) => updateField("subtitle", e.target.value)}
                    className="input-site text-sm"
                    placeholder="Cochin University of Science and Technology (CUSAT)"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Main Title
                  </label>
                  <input
                    type="text"
                    value={content.title || ""}
                    onChange={(e) => updateField("title", e.target.value)}
                    className="input-site text-sm"
                    placeholder="Centre for Budget Studies"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Title Highlight Brand
                  </label>
                  <input
                    type="text"
                    value={content.titleHighlight || ""}
                    onChange={(e) => updateField("titleHighlight", e.target.value)}
                    className="input-site text-sm"
                    placeholder="CBS CUSAT"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Hero Narrative / Description
                </label>
                <textarea
                  rows={4}
                  value={content.description || ""}
                  onChange={(e) => updateField("description", e.target.value)}
                  className="input-site text-sm"
                  placeholder="A premier academic and policy research institute..."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Primary Button Label
                  </label>
                  <input
                    type="text"
                    value={content.primaryBtnText || ""}
                    onChange={(e) => updateField("primaryBtnText", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Primary Button Destination Link
                  </label>
                  <input
                    type="text"
                    value={content.primaryBtnLink || ""}
                    onChange={(e) => updateField("primaryBtnLink", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Secondary Button Label
                  </label>
                  <input
                    type="text"
                    value={content.secondaryBtnText || ""}
                    onChange={(e) => updateField("secondaryBtnText", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Secondary Button Destination Link
                  </label>
                  <input
                    type="text"
                    value={content.secondaryBtnLink || ""}
                    onChange={(e) => updateField("secondaryBtnLink", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/8 space-y-3">
                <label className="text-xs font-semibold text-white/80 block">
                  Background Banner Image & Overlay
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={content.bgImageUrl || ""}
                    onChange={(e) => updateField("bgImageUrl", e.target.value)}
                    className="input-site text-sm flex-1"
                    placeholder="https://... or upload below"
                  />
                  <label className="btn-outline text-xs py-2 px-3 cursor-pointer shrink-0">
                    <ImageIcon size={14} />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "bgImageUrl")}
                      className="hidden"
                      disabled={uploadingAsset}
                    />
                  </label>
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <span className="text-xs text-white/60">Overlay Darkness:</span>
                  <input
                    type="range"
                    min="20"
                    max="95"
                    value={content.overlayOpacity || 70}
                    onChange={(e) => updateField("overlayOpacity", parseInt(e.target.value, 10))}
                    className="flex-1 accent-[var(--site-accent)]"
                  />
                  <span className="text-xs font-mono text-[var(--site-accent)]">
                    {content.overlayOpacity || 70}%
                  </span>
                </div>
              </div>
            </div>
          )}

          {sectionKey === "about" && (
            <div className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Section Headline
                </label>
                <input
                  type="text"
                  value={content.title || ""}
                  onChange={(e) => updateField("title", e.target.value)}
                  className="input-site text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Summary Lead Description
                </label>
                <textarea
                  rows={3}
                  value={content.description || ""}
                  onChange={(e) => updateField("description", e.target.value)}
                  className="input-site text-sm"
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold text-white/80 block">
                  Detailed Paragraphs
                </label>
                {(content.paragraphs || []).map((p: string, idx: number) => (
                  <div key={idx} className="flex gap-2">
                    <textarea
                      rows={3}
                      value={p}
                      onChange={(e) => {
                        const next = [...(content.paragraphs || [])];
                        next[idx] = e.target.value;
                        updateField("paragraphs", next);
                      }}
                      className="input-site text-sm flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = content.paragraphs.filter((_: any, i: number) => i !== idx);
                        updateField("paragraphs", next);
                      }}
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg self-start"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateField("paragraphs", [...(content.paragraphs || []), ""])
                  }
                  className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5"
                >
                  <Plus size={13} /> Add Paragraph
                </button>
              </div>
            </div>
          )}

          {/* ── CUSAT INSTITUTIONAL HERITAGE & PROFILE EDITOR ── */}
          {sectionKey === "cusat" && (
            <div className="space-y-8">
              {/* 1. Institutional Overview */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--site-accent)]" />
                  Institutional Introduction &amp; Official Seal
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">
                      University Title / Main Heading
                    </label>
                    <input
                      type="text"
                      value={content.title || ""}
                      onChange={(e) => updateField("title", e.target.value)}
                      className="input-site text-sm"
                      placeholder="Cochin University of Science and Technology (CUSAT)"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">
                      Introductory Overview Paragraph
                    </label>
                    <textarea
                      rows={4}
                      value={content.description || ""}
                      onChange={(e) => updateField("description", e.target.value)}
                      className="input-site text-sm leading-relaxed"
                      placeholder="The University of Cochin was reconstituted as..."
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">
                      CUSAT Official Logo / Seal Path (Transparent PNG)
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        value={content.logoUrl || "/images/cusat-logo.png"}
                        onChange={(e) => updateField("logoUrl", e.target.value)}
                        className="input-site text-sm flex-1 font-mono text-xs"
                        placeholder="/images/cusat-logo.png"
                      />
                      <label className="btn-outline text-xs py-2 px-3 flex items-center gap-1.5 cursor-pointer shrink-0">
                        <ImageIcon size={14} />
                        <span>Upload Seal</span>
                        <input
                          type="file"
                          accept="image/png,image/webp,image/svg+xml"
                          className="hidden"
                          onChange={(e) => handleImageUpload(e, "logoUrl")}
                        />
                      </label>
                    </div>
                    <p className="text-[11px] text-white/40 mt-1">
                      Must be a transparent PNG without rectangular background boxes or frames.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Block Ordering Setting */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">Content Block Sequence</h4>
                  <p className="text-[11px] text-white/50">Control whether rankings appear above or below the research &amp; recruiter cards</p>
                </div>
                <select
                  value={content.statsOrder || "before_cards"}
                  onChange={(e) => updateField("statsOrder", e.target.value)}
                  className="input-site text-xs py-1.5 px-3 w-auto bg-[#0d131f] text-white"
                >
                  <option value="before_cards">Rankings First (Above Research &amp; Recruiter)</option>
                  <option value="after_cards">Rankings Second (Below Research &amp; Recruiter)</option>
                </select>
              </div>

              {/* 3. Ranking & Accolade Cards (Granular editing & reordering) */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      Accolades &amp; Ranking Cards ({content.statsCards?.length || 0})
                    </h3>
                    <p className="text-[11px] text-white/50">
                      Edit each statistic value, title, description, icon, visibility, and display order.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextCards = [...(content.statsCards || [])];
                      nextCards.push({
                        id: `stat-${Date.now()}`,
                        value: "New Rank",
                        title: "Category Title",
                        description: "Description of the achievement or national standing...",
                        icon: "award",
                        visible: true,
                        order: nextCards.length + 1,
                      });
                      updateField("statsCards", nextCards);
                    }}
                    className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5"
                  >
                    <Plus size={13} />
                    <span>Add Statistic Card</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {(content.statsCards || []).map((card: any, idx: number) => {
                    const moveCard = (dir: -1 | 1) => {
                      const targetIdx = idx + dir;
                      if (targetIdx < 0 || targetIdx >= content.statsCards.length) return;
                      const copy = [...content.statsCards];
                      const temp = copy[idx];
                      copy[idx] = copy[targetIdx];
                      copy[targetIdx] = temp;
                      copy.forEach((c: any, i: number) => (c.order = i + 1));
                      updateField("statsCards", copy);
                    };

                    const toggleCardVisibility = () => {
                      const copy = [...content.statsCards];
                      copy[idx].visible = copy[idx].visible === false ? true : false;
                      updateField("statsCards", copy);
                    };

                    const deleteCard = () => {
                      if (confirm(`Delete "${card.title || card.value}" statistic card?`)) {
                        const filtered = content.statsCards.filter((_: any, i: number) => i !== idx);
                        filtered.forEach((c: any, i: number) => (c.order = i + 1));
                        updateField("statsCards", filtered);
                      }
                    };

                    const updateCardProp = (prop: string, val: any) => {
                      const copy = [...content.statsCards];
                      copy[idx] = { ...copy[idx], [prop]: val };
                      updateField("statsCards", copy);
                    };

                    return (
                      <div
                        key={card.id || idx}
                        className={`p-4 rounded-xl border transition-all ${
                          card.visible !== false
                            ? "bg-white/[0.03] border-white/10"
                            : "bg-white/[0.01] border-white/5 opacity-50"
                        }`}
                      >
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-[var(--site-accent)] font-bold">
                              #{idx + 1}
                            </span>
                            <span className="text-xs font-bold text-white">
                              {card.value || "Untitled"} · {card.title || "No Title"}
                            </span>
                            {card.visible === false && (
                              <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-semibold">
                                Hidden
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveCard(-1)}
                              className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
                              title="Move card up"
                            >
                              <ArrowUp size={14} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === content.statsCards.length - 1}
                              onClick={() => moveCard(1)}
                              className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent"
                              title="Move card down"
                            >
                              <ArrowDown size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={toggleCardVisibility}
                              className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10"
                              title={card.visible !== false ? "Hide card" : "Show card"}
                            >
                              {card.visible !== false ? <Eye size={14} /> : <EyeOff size={14} />}
                            </button>
                            <button
                              type="button"
                              onClick={deleteCard}
                              className="p-1 rounded text-red-400 hover:text-red-300 hover:bg-red-500/10"
                              title="Delete card"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                          <div className="sm:col-span-3">
                            <label className="block text-[11px] text-white/60 mb-1">Statistic Value</label>
                            <input
                              type="text"
                              value={card.value || ""}
                              onChange={(e) => updateCardProp("value", e.target.value)}
                              className="input-site text-xs font-mono font-bold"
                              placeholder="32nd, 6th, Top 1500..."
                            />
                          </div>
                          <div className="sm:col-span-6">
                            <label className="block text-[11px] text-white/60 mb-1">Category Title</label>
                            <input
                              type="text"
                              value={card.title || ""}
                              onChange={(e) => updateCardProp("title", e.target.value)}
                              className="input-site text-xs"
                              placeholder="NIRF University Category"
                            />
                          </div>
                          <div className="sm:col-span-3">
                            <label className="block text-[11px] text-white/60 mb-1">Emblem / Icon</label>
                            <select
                              value={card.icon || "award"}
                              onChange={(e) => updateCardProp("icon", e.target.value)}
                              className="input-site text-xs bg-[#0d131f] text-white"
                            >
                              <option value="award">Award / Trophy</option>
                              <option value="shield">Shield / Verified</option>
                              <option value="globe">Globe / International</option>
                              <option value="building">Building / Institution</option>
                            </select>
                          </div>
                          <div className="sm:col-span-12">
                            <label className="block text-[11px] text-white/60 mb-1">Description / Details</label>
                            <input
                              type="text"
                              value={card.description || ""}
                              onChange={(e) => updateCardProp("description", e.target.value)}
                              className="input-site text-xs"
                              placeholder="National Institutional Ranking Framework (NIRF) India Rankings 2025."
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 4. Research Infrastructure & Funding Card */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    Research Infrastructure &amp; Funding Block
                  </h3>
                  <label className="flex items-center gap-2 text-xs text-white/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={content.researchCard?.visible !== false}
                      onChange={(e) => {
                        const copy = { ...(content.researchCard || {}) };
                        copy.visible = e.target.checked;
                        updateField("researchCard", copy);
                      }}
                      className="rounded"
                    />
                    <span>Visible on Website</span>
                  </label>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">Heading</label>
                    <input
                      type="text"
                      value={content.researchCard?.title || ""}
                      onChange={(e) => {
                        const copy = { ...(content.researchCard || {}) };
                        copy.title = e.target.value;
                        updateField("researchCard", copy);
                      }}
                      className="input-site text-xs"
                      placeholder="Supported by Premier National Agencies & Global MoUs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">Paragraph Description</label>
                    <textarea
                      rows={3}
                      value={content.researchCard?.description || ""}
                      onChange={(e) => {
                        const copy = { ...(content.researchCard || {}) };
                        copy.description = e.target.value;
                        updateField("researchCard", copy);
                      }}
                      className="input-site text-xs leading-relaxed"
                      placeholder="CUSAT's research activities receive support and funding..."
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">Sponsoring Agencies / Tags (Comma separated)</label>
                    <input
                      type="text"
                      value={(content.researchCard?.tags || []).join(", ")}
                      onChange={(e) => {
                        const tags = e.target.value.split(",").map((s: string) => s.trim()).filter(Boolean);
                        const copy = { ...(content.researchCard || {}) };
                        copy.tags = tags;
                        updateField("researchCard", copy);
                      }}
                      className="input-site text-xs"
                      placeholder="UGC Sponsored, DST Funded, DBT Supported, MHRD Recognized, Global University MoUs"
                    />
                  </div>
                </div>
              </div>

              {/* 5. Recruiter & Talent Pipeline Card */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400" />
                    Recruiter &amp; Talent Pipeline Block
                  </h3>
                  <label className="flex items-center gap-2 text-xs text-white/70 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={content.recruiterCard?.visible !== false}
                      onChange={(e) => {
                        const copy = { ...(content.recruiterCard || {}) };
                        copy.visible = e.target.checked;
                        updateField("recruiterCard", copy);
                      }}
                      className="rounded"
                    />
                    <span>Visible on Website</span>
                  </label>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">Main Heading</label>
                    <input
                      type="text"
                      value={content.recruiterCard?.title || ""}
                      onChange={(e) => {
                        const copy = { ...(content.recruiterCard || {}) };
                        copy.title = e.target.value;
                        updateField("recruiterCard", copy);
                      }}
                      className="input-site text-xs font-semibold"
                      placeholder="Industry-Ready Graduates"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-white/60 mb-1">Paragraph Description</label>
                    <textarea
                      rows={4}
                      value={content.recruiterCard?.description || ""}
                      onChange={(e) => {
                        const copy = { ...(content.recruiterCard || {}) };
                        copy.description = e.target.value;
                        updateField("recruiterCard", copy);
                      }}
                      className="input-site text-xs leading-relaxed"
                      placeholder="For recruiters, CUSAT provides access to an exceptional talent pool..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-semibold text-white/80">Primary Action Button</label>
                        <label className="flex items-center gap-1.5 text-[10px] text-white/60 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={content.recruiterCard?.btnVisible !== false}
                            onChange={(e) => {
                              const copy = { ...(content.recruiterCard || {}) };
                              copy.btnVisible = e.target.checked;
                              updateField("recruiterCard", copy);
                            }}
                            className="rounded"
                          />
                          <span>Show Button</span>
                        </label>
                      </div>
                      <input
                        type="text"
                        value={content.recruiterCard?.btnText || ""}
                        onChange={(e) => {
                          const copy = { ...(content.recruiterCard || {}) };
                          copy.btnText = e.target.value;
                          updateField("recruiterCard", copy);
                        }}
                        className="input-site text-xs mb-1"
                        placeholder="Button Label (e.g. Read Full About Dossier)"
                      />
                      <input
                        type="text"
                        value={content.recruiterCard?.btnUrl || ""}
                        onChange={(e) => {
                          const copy = { ...(content.recruiterCard || {}) };
                          copy.btnUrl = e.target.value;
                          updateField("recruiterCard", copy);
                        }}
                        className="input-site text-xs font-mono"
                        placeholder="Button Link URL (e.g. /about)"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-semibold text-white/80">External Portal Link</label>
                        <label className="flex items-center gap-1.5 text-[10px] text-white/60 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={content.recruiterCard?.extVisible !== false}
                            onChange={(e) => {
                              const copy = { ...(content.recruiterCard || {}) };
                              copy.extVisible = e.target.checked;
                              updateField("recruiterCard", copy);
                            }}
                            className="rounded"
                          />
                          <span>Show Link</span>
                        </label>
                      </div>
                      <input
                        type="text"
                        value={content.recruiterCard?.extLabel || ""}
                        onChange={(e) => {
                          const copy = { ...(content.recruiterCard || {}) };
                          copy.extLabel = e.target.value;
                          updateField("recruiterCard", copy);
                        }}
                        className="input-site text-xs mb-1"
                        placeholder="Link Label (e.g. cusat.ac.in)"
                      />
                      <input
                        type="text"
                        value={content.recruiterCard?.extUrl || ""}
                        onChange={(e) => {
                          const copy = { ...(content.recruiterCard || {}) };
                          copy.extUrl = e.target.value;
                          updateField("recruiterCard", copy);
                        }}
                        className="input-site text-xs font-mono"
                        placeholder="Link URL (e.g. https://cusat.ac.in)"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {sectionKey === "vision_mission" && (
            <div className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Official Vision Statement
                </label>
                <textarea
                  rows={3}
                  value={content.vision || ""}
                  onChange={(e) => updateField("vision", e.target.value)}
                  className="input-site text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Strategic Mission Statement
                </label>
                <textarea
                  rows={3}
                  value={content.mission || ""}
                  onChange={(e) => updateField("mission", e.target.value)}
                  className="input-site text-sm"
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold text-white/80 block">
                  Pillars / Core Values
                </label>
                {(content.pillars || []).map((pillar: any, idx: number) => (
                  <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/8 space-y-2">
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={pillar.title || ""}
                        onChange={(e) => {
                          const next = [...content.pillars];
                          next[idx] = { ...pillar, title: e.target.value };
                          updateField("pillars", next);
                        }}
                        className="input-site text-sm font-semibold flex-1"
                        placeholder="Pillar Title"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = content.pillars.filter((_: any, i: number) => i !== idx);
                          updateField("pillars", next);
                        }}
                        className="p-2 ml-2 text-red-400 hover:bg-red-500/10 rounded-lg"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={pillar.description || ""}
                      onChange={(e) => {
                        const next = [...content.pillars];
                        next[idx] = { ...pillar, description: e.target.value };
                        updateField("pillars", next);
                      }}
                      className="input-site text-sm"
                      placeholder="Description"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateField("pillars", [
                      ...(content.pillars || []),
                      { title: "New Pillar", description: "" },
                    ])
                  }
                  className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5"
                >
                  <Plus size={13} /> Add Pillar
                </button>
              </div>
            </div>
          )}

          {sectionKey === "achievements" && (
            <div className="space-y-4">
              <label className="text-xs font-semibold text-white/80 block">
                Timeline Items & Historical Milestones
              </label>
              {(content.items || []).map((item: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/8 space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={item.year || ""}
                      onChange={(e) => {
                        const next = [...content.items];
                        next[idx] = { ...item, year: e.target.value };
                        updateField("items", next);
                      }}
                      className="input-site text-sm w-32 font-bold text-[var(--site-accent)]"
                      placeholder="Year / Era"
                    />
                    <input
                      type="text"
                      value={item.title || ""}
                      onChange={(e) => {
                        const next = [...content.items];
                        next[idx] = { ...item, title: e.target.value };
                        updateField("items", next);
                      }}
                      className="input-site text-sm font-semibold flex-1"
                      placeholder="Milestone Title"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = content.items.filter((_: any, i: number) => i !== idx);
                        updateField("items", next);
                      }}
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={item.description || ""}
                    onChange={(e) => {
                      const next = [...content.items];
                      next[idx] = { ...item, description: e.target.value };
                      updateField("items", next);
                    }}
                    className="input-site text-sm"
                    placeholder="Milestone description"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  updateField("items", [
                    ...(content.items || []),
                    { year: "2026", title: "New Milestone", description: "" },
                  ])
                }
                className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5"
              >
                <Plus size={13} /> Add Milestone
              </button>
            </div>
          )}

          {sectionKey === "programme" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Programme Name
                  </label>
                  <input
                    type="text"
                    value={content.degreeName || ""}
                    onChange={(e) => updateField("degreeName", e.target.value)}
                    className="input-site text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={content.duration || ""}
                    onChange={(e) => updateField("duration", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Batch Intake
                  </label>
                  <input
                    type="text"
                    value={content.intake || ""}
                    onChange={(e) => updateField("intake", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Eligibility Criteria
                  </label>
                  <input
                    type="text"
                    value={content.eligibility || ""}
                    onChange={(e) => updateField("eligibility", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Programme Overview
                </label>
                <textarea
                  rows={3}
                  value={content.description || ""}
                  onChange={(e) => updateField("description", e.target.value)}
                  className="input-site text-sm"
                />
              </div>
            </div>
          )}

          {sectionKey === "announcements" && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/8">
                <input
                  type="checkbox"
                  id="ann-enabled"
                  checked={!!content.enabled}
                  onChange={(e) => updateField("enabled", e.target.checked)}
                  className="w-4 h-4 rounded accent-[var(--site-accent)]"
                />
                <label htmlFor="ann-enabled" className="text-sm font-semibold text-white cursor-pointer">
                  Display Announcement Banner at the top of the homepage
                </label>
              </div>

              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Banner Tag / Badge
                </label>
                <input
                  type="text"
                  value={content.badge || ""}
                  onChange={(e) => updateField("badge", e.target.value)}
                  className="input-site text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Announcement Message
                </label>
                <textarea
                  rows={2}
                  value={content.message || ""}
                  onChange={(e) => updateField("message", e.target.value)}
                  className="input-site text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Link Text (Optional)
                  </label>
                  <input
                    type="text"
                    value={content.linkText || ""}
                    onChange={(e) => updateField("linkText", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Link URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={content.linkUrl || ""}
                    onChange={(e) => updateField("linkUrl", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {sectionKey === "footer" && (
            <div className="space-y-6">
              {/* Brand & Description */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Footer Brand &amp; Description
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Brand Title
                    </label>
                    <input
                      type="text"
                      value={content.brandTitle || ""}
                      onChange={(e) => updateField("brandTitle", e.target.value)}
                      className="input-site text-sm font-bold"
                      placeholder="CBS CUSAT"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Brand Subtitle
                    </label>
                    <input
                      type="text"
                      value={content.brandSubtitle || ""}
                      onChange={(e) => updateField("brandSubtitle", e.target.value)}
                      className="input-site text-sm"
                      placeholder="Academic Batch 2026–2028"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Footer Logo URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={content.logoUrl || ""}
                      onChange={(e) => updateField("logoUrl", e.target.value)}
                      className="input-site text-sm flex-1"
                      placeholder="/images/cbs-logo.png"
                    />
                    <label className="btn-outline text-xs py-2 px-3 cursor-pointer flex items-center gap-1.5 shrink-0">
                      <ImageIcon size={14} />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, "logoUrl")}
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Footer Institutional Paragraph
                  </label>
                  <textarea
                    rows={3}
                    value={content.description || ""}
                    onChange={(e) => updateField("description", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Contact Information
                </h3>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Official Postal Address
                  </label>
                  <input
                    type="text"
                    value={content.address || ""}
                    onChange={(e) => updateField("address", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Official Contact Email
                    </label>
                    <input
                      type="email"
                      value={content.email || ""}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Contact Phone
                    </label>
                    <input
                      type="text"
                      value={content.phone || ""}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Explore Navigation Column */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Quick Navigation Links
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      const links = [...(content.exploreLinks || [])];
                      links.push({
                        id: `f-${Date.now()}`,
                        label: "New Link",
                        href: "/",
                        visible: true,
                        order: links.length + 1,
                      });
                      updateField("exploreLinks", links);
                    }}
                    className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5"
                  >
                    <Plus size={13} /> Add Footer Link
                  </button>
                </div>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Column Heading
                  </label>
                  <input
                    type="text"
                    value={content.exploreHeading || ""}
                    onChange={(e) => updateField("exploreHeading", e.target.value)}
                    className="input-site text-sm"
                    placeholder="Explore Sections"
                  />
                </div>
                <div className="space-y-2.5">
                  {(content.exploreLinks || []).map((link: any, idx: number) => (
                    <div
                      key={link.id || idx}
                      className="p-3 rounded-xl bg-black/20 border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-white/50">#{idx + 1}</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => {
                              const next = [...(content.exploreLinks || [])];
                              [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                              next.forEach((item: any, i: number) => (item.order = i + 1));
                              updateField("exploreLinks", next);
                            }}
                            className="p-1 rounded hover:bg-white/10 text-white/60 disabled:opacity-30"
                          >
                            <ArrowUp size={13} />
                          </button>
                          <button
                            type="button"
                            disabled={idx === (content.exploreLinks || []).length - 1}
                            onClick={() => {
                              const next = [...(content.exploreLinks || [])];
                              [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                              next.forEach((item: any, i: number) => (item.order = i + 1));
                              updateField("exploreLinks", next);
                            }}
                            className="p-1 rounded hover:bg-white/10 text-white/60 disabled:opacity-30"
                          >
                            <ArrowDown size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...(content.exploreLinks || [])];
                              next[idx] = { ...link, visible: link.visible === false };
                              updateField("exploreLinks", next);
                            }}
                            className="p-1 rounded hover:bg-white/10 text-white/70"
                          >
                            {link.visible === false ? <EyeOff size={13} /> : <Eye size={13} />}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const next = (content.exploreLinks || []).filter(
                                (_: any, i: number) => i !== idx
                              );
                              next.forEach((item: any, i: number) => (item.order = i + 1));
                              updateField("exploreLinks", next);
                            }}
                            className="p-1 rounded hover:bg-red-500/20 text-red-400"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={link.label || ""}
                          onChange={(e) => {
                            const next = [...(content.exploreLinks || [])];
                            next[idx] = { ...link, label: e.target.value };
                            updateField("exploreLinks", next);
                          }}
                          className="input-site text-xs"
                          placeholder="Link Label"
                        />
                        <input
                          type="text"
                          value={link.href || ""}
                          onChange={(e) => {
                            const next = [...(content.exploreLinks || [])];
                            next[idx] = { ...link, href: e.target.value };
                            updateField("exploreLinks", next);
                          }}
                          className="input-site text-xs font-mono"
                          placeholder="/about or /#cusat"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Portals & Programme Card */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Portals &amp; Programme Box
                </h3>
                <div>
                  <label className="text-xs font-semibold text-white/70 block mb-1.5">
                    Portals Column Heading
                  </label>
                  <input
                    type="text"
                    value={content.portalsHeading || ""}
                    onChange={(e) => updateField("portalsHeading", e.target.value)}
                    className="input-site text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Official CBS Website Label
                    </label>
                    <input
                      type="text"
                      value={content.cbsWebsiteLabel || ""}
                      onChange={(e) => updateField("cbsWebsiteLabel", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Official CBS Website URL
                    </label>
                    <input
                      type="url"
                      value={content.cbsWebsiteUrl || ""}
                      onChange={(e) => updateField("cbsWebsiteUrl", e.target.value)}
                      className="input-site text-sm font-mono"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={content.cbsWebsiteVisible !== false}
                    onChange={(e) => updateField("cbsWebsiteVisible", e.target.checked)}
                  />
                  Show Official CBS Website Link
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      CUSAT Portal Label
                    </label>
                    <input
                      type="text"
                      value={content.cusatPortalLabel || ""}
                      onChange={(e) => updateField("cusatPortalLabel", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      CUSAT Portal URL
                    </label>
                    <input
                      type="url"
                      value={content.cusatPortalUrl || ""}
                      onChange={(e) => updateField("cusatPortalUrl", e.target.value)}
                      className="input-site text-sm font-mono"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={content.cusatPortalVisible !== false}
                    onChange={(e) => updateField("cusatPortalVisible", e.target.checked)}
                  />
                  Show CUSAT Portal Link
                </label>

                <div className="space-y-3 pt-2 border-t border-white/5">
                  <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={content.programmeCardVisible !== false}
                      onChange={(e) => updateField("programmeCardVisible", e.target.checked)}
                    />
                    Show Programme Highlight Box
                  </label>
                  <input
                    type="text"
                    value={content.programmeCardTitle || ""}
                    onChange={(e) => updateField("programmeCardTitle", e.target.value)}
                    className="input-site text-sm font-semibold"
                    placeholder="Programme Card Title"
                  />
                  <textarea
                    rows={2}
                    value={content.programmeCardDescription || ""}
                    onChange={(e) => updateField("programmeCardDescription", e.target.value)}
                    className="input-site text-sm"
                    placeholder="Programme Card Description"
                  />
                </div>
              </div>

              {/* Bottom Bar & Admin Link */}
              <div className="space-y-4 p-5 rounded-xl bg-white/[0.02] border border-white/5">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Copyright &amp; Bottom Bar
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Copyright Year
                    </label>
                    <input
                      type="text"
                      value={content.copyrightYear || ""}
                      onChange={(e) => updateField("copyrightYear", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Copyright Text
                    </label>
                    <input
                      type="text"
                      value={content.copyrightText || ""}
                      onChange={(e) => updateField("copyrightText", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Bottom Right Badge
                    </label>
                    <input
                      type="text"
                      value={content.bottomBadge || ""}
                      onChange={(e) => updateField("bottomBadge", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-white/70 block mb-1.5">
                      Admin Link Label
                    </label>
                    <input
                      type="text"
                      value={content.adminLinkLabel || ""}
                      onChange={(e) => updateField("adminLinkLabel", e.target.value)}
                      className="input-site text-sm"
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={content.adminLinkVisible !== false}
                    onChange={(e) => updateField("adminLinkVisible", e.target.checked)}
                  />
                  Show Admin Console Link in Footer
                </label>
              </div>
            </div>
          )}

          {sectionKey === "technical_skills" && (
            <TechnicalSkillsEditor
              content={content}
              onChange={setContent}
              onUploadImage={uploadAssetFile}
            />
          )}

          {sectionKey === "internship_experience" && (
            <InternshipExperienceEditor
              content={content}
              onChange={setContent}
              onUploadImage={uploadAssetFile}
            />
          )}

          {sectionKey === "faculty" && (
            <FacultyEditor
              content={content}
              onChange={setContent}
              onUploadImage={uploadAssetFile}
            />
          )}

          {/* Fallback for other sections (curriculum, research) - JSON/General editor */}
          {!["header", "hero", "about", "cusat", "vision_mission", "achievements", "programme", "announcements", "footer", "technical_skills", "internship_experience", "faculty"].includes(
            sectionKey
          ) && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Section Headline
                </label>
                <input
                  type="text"
                  value={content.title || ""}
                  onChange={(e) => updateField("title", e.target.value)}
                  className="input-site text-sm font-bold"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Lead Description
                </label>
                <textarea
                  rows={3}
                  value={content.description || ""}
                  onChange={(e) => updateField("description", e.target.value)}
                  className="input-site text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/70 block mb-1.5">
                  Data Records (JSON Format)
                </label>
                <textarea
                  rows={12}
                  value={JSON.stringify(content.semesters || content.areas || content.members || {}, null, 2)}
                  onChange={(e) => {
                    try {
                      const parsed = JSON.parse(e.target.value);
                      if (content.semesters) updateField("semesters", parsed);
                      else if (content.areas) updateField("areas", parsed);
                      else if (content.members) updateField("members", parsed);
                    } catch {}
                  }}
                  className="input-site text-xs font-mono"
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Interactive Preview */
        <div className="glass-card p-8 border-[var(--site-accent)]/20 relative overflow-hidden">
          <div className="text-[10px] uppercase font-bold tracking-wider text-[var(--site-accent)] mb-4 flex items-center gap-1.5">
            <Eye size={12} /> Live Preview Rendering
          </div>

          <div className="p-6 rounded-2xl bg-[#090d16] border border-white/10 space-y-4">
            {sectionKey === "technical_skills" ? (
              <TechnicalSkillsSection data={content} />
            ) : sectionKey === "internship_experience" ? (
              <InternshipExperienceSection data={content} />
            ) : (
              <>
                {content.badge && (
                  <span className="section-label">{content.badge}</span>
                )}
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                  {content.title || title}{" "}
                  {content.titleHighlight && (
                    <span className="text-[var(--site-accent)]">{content.titleHighlight}</span>
                  )}
                </h2>
                {content.subtitle && (
                  <p className="text-sm font-semibold text-white/70">{content.subtitle}</p>
                )}
                {content.description && (
                  <p className="text-sm text-white/60 leading-relaxed max-w-3xl">
                    {content.description}
                  </p>
                )}

                {content.primaryBtnText && (
                  <div className="pt-2 flex gap-3">
                    <span className="btn-primary text-xs py-2 px-4 cursor-default">
                      {content.primaryBtnText}
                    </span>
                    {content.secondaryBtnText && (
                      <span className="btn-outline text-xs py-2 px-4 cursor-default">
                        {content.secondaryBtnText}
                      </span>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

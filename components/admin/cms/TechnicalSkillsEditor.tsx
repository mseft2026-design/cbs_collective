"use client";

import { useState } from "react";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Loader2,
} from "lucide-react";
import type { TechnicalSkillsContent, TechnicalSkillItem } from "@/types/cms";

interface TechnicalSkillsEditorProps {
  content: TechnicalSkillsContent;
  onChange: (next: TechnicalSkillsContent) => void;
  onUploadImage: (file: File) => Promise<string>;
}

export function TechnicalSkillsEditor({
  content,
  onChange,
  onUploadImage,
}: TechnicalSkillsEditorProps) {
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const skills: TechnicalSkillItem[] = (content.skills || [])
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  function updateSkills(nextSkills: TechnicalSkillItem[]) {
    const normalized = nextSkills.map((s, idx) => ({ ...s, order: idx + 1 }));
    onChange({ ...content, skills: normalized });
  }

  function updateSkill(id: string, patch: Partial<TechnicalSkillItem>) {
    updateSkills(skills.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function moveSkill(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= skills.length) return;
    const copy = [...skills];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    updateSkills(copy);
  }

  function addSkill() {
    const newSkill: TechnicalSkillItem = {
      id: `skill-${Date.now()}`,
      name: "New Tool",
      logoUrl: "",
      description: "",
      invertInDark: false,
      isHidden: false,
      order: skills.length + 1,
    };
    updateSkills([...skills, newSkill]);
  }

  function removeSkill(id: string) {
    updateSkills(skills.filter((s) => s.id !== id));
  }

  async function handleLogoUpload(id: string, file?: File) {
    if (!file) return;
    setUploadingId(id);
    try {
      const url = await onUploadImage(file);
      updateSkill(id, { logoUrl: url });
    } finally {
      setUploadingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Section Heading & Subtitle */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-white/70 block mb-1.5">
            Section Heading
          </label>
          <input
            type="text"
            value={content.title || ""}
            onChange={(e) => onChange({ ...content, title: e.target.value })}
            placeholder="Technical Skills"
            className="input-site text-sm font-bold"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-white/70 block mb-1.5">
            Section Subtitle (Optional)
          </label>
          <input
            type="text"
            value={content.subtitle || ""}
            onChange={(e) => onChange({ ...content, subtitle: e.target.value })}
            placeholder="Optional subtitle"
            className="input-site text-sm"
          />
        </div>
      </div>

      {/* Skills List */}
      <div className="space-y-3 pt-2 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">
              Technical Skill Cards ({skills.length})
            </h3>
            <p className="text-[11px] text-white/50">
              Reorder, hide/restore, edit labels, or upload/replace individual logos.
            </p>
          </div>
          <button
            type="button"
            onClick={addSkill}
            className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
          >
            <Plus size={13} />
            <span>Add Skill</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skills.map((skill, idx) => (
            <div
              key={skill.id}
              className={`p-4 rounded-xl border transition-all space-y-3 ${
                skill.isHidden
                  ? "bg-white/[0.02] border-white/5 opacity-60"
                  : "bg-white/[0.04] border-white/10"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white/95 flex items-center justify-center p-1.5 shrink-0 overflow-hidden">
                    {skill.logoUrl ? (
                      <img
                        src={skill.logoUrl}
                        alt={skill.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : (
                      <ImageIcon size={16} className="text-slate-400" />
                    )}
                  </div>
                  <span className="text-xs font-bold text-white truncate">
                    #{idx + 1} · {skill.name || "Untitled"}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveSkill(idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSkill(idx, 1)}
                    disabled={idx === skills.length - 1}
                    className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSkill(skill.id, { isHidden: !skill.isHidden })}
                    className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
                    title={skill.isHidden ? "Restore Skill" : "Hide Skill"}
                  >
                    {skill.isHidden ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSkill(skill.id)}
                    className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15"
                    title="Remove Skill"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-white/60 block mb-1">
                    Tool Name
                  </label>
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
                    className="input-site text-xs py-1.5"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-white/60 block mb-1">
                    Description (Optional)
                  </label>
                  <input
                    type="text"
                    value={skill.description || ""}
                    onChange={(e) => updateSkill(skill.id, { description: e.target.value })}
                    placeholder="Optional short description"
                    className="input-site text-xs py-1.5"
                  />
                </div>

                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label className="text-[11px] font-semibold text-white/60 block mb-1">
                      Logo URL / Path
                    </label>
                    <input
                      type="text"
                      value={skill.logoUrl}
                      onChange={(e) => updateSkill(skill.id, { logoUrl: e.target.value })}
                      className="input-site text-xs py-1.5 font-mono"
                    />
                  </div>
                  <label className="btn-outline text-[11px] py-1.5 px-2.5 cursor-pointer flex items-center gap-1 shrink-0">
                    {uploadingId === skill.id ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <ImageIcon size={12} />
                    )}
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) => handleLogoUpload(skill.id, e.target.files?.[0])}
                    />
                  </label>
                </div>

                <label className="flex items-center gap-2 text-[11px] text-white/70 cursor-pointer pt-0.5">
                  <input
                    type="checkbox"
                    checked={Boolean(skill.invertInDark)}
                    onChange={(e) => updateSkill(skill.id, { invertInDark: e.target.checked })}
                  />
                  Invert monochrome dark logo in dark theme
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

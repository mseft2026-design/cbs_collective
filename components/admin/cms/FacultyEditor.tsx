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
  User,
} from "lucide-react";
import type { FacultyContent, FacultyItem } from "@/types/cms";

interface FacultyEditorProps {
  content: FacultyContent;
  onChange: (next: FacultyContent) => void;
  onUploadImage: (file: File) => Promise<string>;
}

export function FacultyEditor({
  content,
  onChange,
  onUploadImage,
}: FacultyEditorProps) {
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const members: FacultyItem[] = content.members || [];

  function updateMembers(next: FacultyItem[]) {
    onChange({ ...content, members: next });
  }

  function updateMember(id: string, patch: Partial<FacultyItem>) {
    updateMembers(members.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  }

  function moveMember(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= members.length) return;
    const copy = [...members];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    updateMembers(copy);
  }

  function addMember() {
    updateMembers([
      ...members,
      {
        id: `faculty-${Date.now()}`,
        name: "New Faculty Member",
        title: "Assistant Professor",
        department: "Centre for Budget Studies",
        photo: "",
        isHidden: false,
      },
    ]);
  }

  async function handlePhotoUpload(id: string, file?: File) {
    if (!file) return;
    setUploadingId(id);
    try {
      const url = await onUploadImage(file);
      updateMember(id, { photo: url });
    } finally {
      setUploadingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-white/70 block mb-1.5">
            Section Heading
          </label>
          <input
            type="text"
            value={content.title || ""}
            onChange={(e) => onChange({ ...content, title: e.target.value })}
            className="input-site text-sm font-bold"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-white/70 block mb-1.5">
            Section Description
          </label>
          <input
            type="text"
            value={content.description || ""}
            onChange={(e) => onChange({ ...content, description: e.target.value })}
            className="input-site text-sm"
          />
        </div>
      </div>

      <div className="space-y-4 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">
              Faculty Profiles ({members.length})
            </h3>
            <p className="text-[11px] text-white/50">
              Edit details, replace photographs, hide, restore, reorder, or remove profiles.
            </p>
          </div>
          <button
            type="button"
            onClick={addMember}
            className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
          >
            <Plus size={13} />
            <span>Add Faculty</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {members.map((fac, idx) => (
            <div
              key={fac.id || idx}
              className={`p-4 rounded-xl border space-y-3 ${
                fac.isHidden
                  ? "bg-white/[0.02] border-white/5 opacity-60"
                  : "bg-white/[0.04] border-white/10"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-14 rounded-lg bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                    {fac.photo ? (
                      <img
                        src={fac.photo}
                        alt={fac.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <User size={18} className="text-white/40" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      {fac.name || "Untitled"}
                    </div>
                    <div className="text-[11px] text-white/50 truncate">{fac.title}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveMember(idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                    title="Move Up"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveMember(idx, 1)}
                    disabled={idx === members.length - 1}
                    className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                    title="Move Down"
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateMember(fac.id, { isHidden: !fac.isHidden })}
                    className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
                    title={fac.isHidden ? "Restore Profile" : "Hide Profile"}
                  >
                    {fac.isHidden ? <EyeOff size={13} /> : <Eye size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateMembers(members.filter((m) => m.id !== fac.id))}
                    className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15"
                    title="Remove Profile"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="text-[11px] font-semibold text-white/60 block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fac.name}
                    onChange={(e) => updateMember(fac.id, { name: e.target.value })}
                    className="input-site text-xs py-1.5"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-white/60 block mb-1">
                      Designation
                    </label>
                    <input
                      type="text"
                      value={fac.title}
                      onChange={(e) => updateMember(fac.id, { title: e.target.value })}
                      className="input-site text-xs py-1.5"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-white/60 block mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      value={fac.department || ""}
                      onChange={(e) => updateMember(fac.id, { department: e.target.value })}
                      className="input-site text-xs py-1.5"
                    />
                  </div>
                </div>
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label className="text-[11px] font-semibold text-white/60 block mb-1">
                      Photo URL / Path
                    </label>
                    <input
                      type="text"
                      value={fac.photo || ""}
                      onChange={(e) => updateMember(fac.id, { photo: e.target.value })}
                      className="input-site text-xs py-1.5 font-mono"
                    />
                  </div>
                  <label className="btn-outline text-[11px] py-1.5 px-2.5 cursor-pointer flex items-center gap-1 shrink-0">
                    {uploadingId === fac.id ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <ImageIcon size={12} />
                    )}
                    <span>Replace Photo</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(fac.id, e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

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
import type {
  InternshipExperienceContent,
  InternshipCategoryItem,
  InternshipOrganisationItem,
  CapstoneProjectAreaItem,
} from "@/types/cms";

interface InternshipExperienceEditorProps {
  content: InternshipExperienceContent;
  onChange: (next: InternshipExperienceContent) => void;
  onUploadImage: (file: File) => Promise<string>;
}

const CAPSTONE_ICONS = [
  "TrendingUp",
  "ShieldCheck",
  "Calculator",
  "Cpu",
  "Sprout",
  "Umbrella",
];

export function InternshipExperienceEditor({
  content,
  onChange,
  onUploadImage,
}: InternshipExperienceEditorProps) {
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const categories: InternshipCategoryItem[] = (content.categories || [])
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const capstoneAreas: CapstoneProjectAreaItem[] = (content.capstoneAreas || [])
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  function updateCategories(next: InternshipCategoryItem[]) {
    onChange({
      ...content,
      categories: next.map((c, idx) => ({ ...c, order: idx + 1 })),
    });
  }

  function updateCategory(catId: string, patch: Partial<InternshipCategoryItem>) {
    updateCategories(categories.map((c) => (c.id === catId ? { ...c, ...patch } : c)));
  }

  function moveCategory(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= categories.length) return;
    const copy = [...categories];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    updateCategories(copy);
  }

  function addCategory() {
    updateCategories([
      ...categories,
      {
        id: `cat-${Date.now()}`,
        name: "New Category",
        order: categories.length + 1,
        organisations: [],
      },
    ]);
  }

  function removeCategory(catId: string) {
    updateCategories(categories.filter((c) => c.id !== catId));
  }

  function updateOrgs(catId: string, nextOrgs: InternshipOrganisationItem[]) {
    updateCategory(catId, {
      organisations: nextOrgs.map((o, idx) => ({ ...o, order: idx + 1 })),
    });
  }

  function moveOrg(cat: InternshipCategoryItem, index: number, dir: -1 | 1) {
    const orgs = (cat.organisations || []).slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const target = index + dir;
    if (target < 0 || target >= orgs.length) return;
    const [item] = orgs.splice(index, 1);
    orgs.splice(target, 0, item);
    updateOrgs(cat.id, orgs);
  }

  function addOrg(cat: InternshipCategoryItem) {
    const orgs = (cat.organisations || []).slice();
    orgs.push({
      id: `org-${Date.now()}`,
      name: "New Organisation",
      logoUrl: "",
      description: "",
      isHidden: false,
      order: orgs.length + 1,
    });
    updateOrgs(cat.id, orgs);
  }

  async function handleOrgLogoUpload(catId: string, orgId: string, file?: File) {
    if (!file) return;
    setUploadingKey(`${catId}:${orgId}`);
    try {
      const url = await onUploadImage(file);
      const cat = categories.find((c) => c.id === catId);
      if (!cat) return;
      updateOrgs(
        catId,
        (cat.organisations || []).map((o) => (o.id === orgId ? { ...o, logoUrl: url } : o))
      );
    } finally {
      setUploadingKey(null);
    }
  }

  function updateCapstoneAreas(next: CapstoneProjectAreaItem[]) {
    onChange({
      ...content,
      capstoneAreas: next.map((a, idx) => ({ ...a, order: idx + 1 })),
    });
  }

  function moveCapstone(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= capstoneAreas.length) return;
    const copy = [...capstoneAreas];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    updateCapstoneAreas(copy);
  }

  function addCapstoneArea() {
    updateCapstoneAreas([
      ...capstoneAreas,
      {
        id: `cap-${Date.now()}`,
        title: "New Capstone Area",
        icon: "TrendingUp",
        isHidden: false,
        order: capstoneAreas.length + 1,
      },
    ]);
  }

  return (
    <div className="space-y-8">
      {/* Heading & Subtitle */}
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
            Section Subtitle
          </label>
          <input
            type="text"
            value={content.subtitle || ""}
            onChange={(e) => onChange({ ...content, subtitle: e.target.value })}
            className="input-site text-sm"
          />
        </div>
      </div>

      {/* Categories & Organisations */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">
              Internship Categories &amp; Organisations ({categories.length})
            </h3>
            <p className="text-[11px] text-white/50">
              Edit category names, reorder groups, and manage organisation logos and names.
            </p>
          </div>
          <button
            type="button"
            onClick={addCategory}
            className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
          >
            <Plus size={13} />
            <span>Add Category</span>
          </button>
        </div>

        <div className="space-y-5">
          {categories.map((cat, catIdx) => {
            const orgs = (cat.organisations || [])
              .slice()
              .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

            return (
              <div
                key={cat.id}
                className={`p-5 rounded-2xl border space-y-4 ${
                  cat.isHidden
                    ? "bg-white/[0.02] border-white/5 opacity-60"
                    : "bg-white/[0.03] border-white/10"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 block mb-1">
                      Category Name
                    </label>
                    <input
                      type="text"
                      value={cat.name}
                      onChange={(e) => updateCategory(cat.id, { name: e.target.value })}
                      className="input-site text-xs font-bold py-1.5"
                    />
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveCategory(catIdx, -1)}
                      disabled={catIdx === 0}
                      className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                      title="Move Category Up"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveCategory(catIdx, 1)}
                      disabled={catIdx === categories.length - 1}
                      className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                      title="Move Category Down"
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateCategory(cat.id, { isHidden: !cat.isHidden })}
                      className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10"
                      title={cat.isHidden ? "Restore Category" : "Hide Category"}
                    >
                      {cat.isHidden ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeCategory(cat.id)}
                      className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/15"
                      title="Delete Category"
                    >
                      <Trash2 size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => addOrg(cat)}
                      className="btn-outline text-[11px] py-1.5 px-2.5 flex items-center gap-1 ml-1"
                    >
                      <Plus size={12} />
                      <span>Add Org</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {orgs.map((org, orgIdx) => (
                    <div
                      key={org.id}
                      className={`p-3.5 rounded-xl border space-y-2.5 ${
                        org.isHidden
                          ? "bg-white/[0.01] border-white/5 opacity-60"
                          : "bg-white/[0.03] border-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-9 h-9 rounded-lg bg-white/95 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                            {org.logoUrl ? (
                              <img
                                src={org.logoUrl}
                                alt={org.name}
                                className="max-h-full max-w-full object-contain"
                              />
                            ) : (
                              <ImageIcon size={14} className="text-slate-400" />
                            )}
                          </div>
                          <span className="text-xs font-semibold text-white truncate">
                            {org.name || "Untitled"}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => moveOrg(cat, orgIdx, -1)}
                            disabled={orgIdx === 0}
                            className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                          >
                            <ArrowUp size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveOrg(cat, orgIdx, 1)}
                            disabled={orgIdx === orgs.length - 1}
                            className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                          >
                            <ArrowDown size={12} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateOrgs(
                                cat.id,
                                orgs.map((o) =>
                                  o.id === org.id ? { ...o, isHidden: !o.isHidden } : o
                                )
                              )
                            }
                            className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10"
                            title={org.isHidden ? "Restore" : "Hide"}
                          >
                            {org.isHidden ? <EyeOff size={12} /> : <Eye size={12} />}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              updateOrgs(
                                cat.id,
                                orgs.filter((o) => o.id !== org.id)
                              )
                            }
                            className="p-1 rounded text-red-400 hover:bg-red-500/15"
                            title="Delete"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        value={org.name}
                        onChange={(e) =>
                          updateOrgs(
                            cat.id,
                            orgs.map((o) => (o.id === org.id ? { ...o, name: e.target.value } : o))
                          )
                        }
                        placeholder="Organisation Name"
                        className="input-site text-xs py-1.5"
                      />

                      <input
                        type="text"
                        value={org.description || ""}
                        onChange={(e) =>
                          updateOrgs(
                            cat.id,
                            orgs.map((o) =>
                              o.id === org.id ? { ...o, description: e.target.value } : o
                            )
                          )
                        }
                        placeholder="Optional description"
                        className="input-site text-xs py-1.5"
                      />

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={org.logoUrl || ""}
                          onChange={(e) =>
                            updateOrgs(
                              cat.id,
                              orgs.map((o) =>
                                o.id === org.id ? { ...o, logoUrl: e.target.value } : o
                              )
                            )
                          }
                          placeholder="Logo URL"
                          className="input-site text-[11px] py-1.5 font-mono flex-1"
                        />
                        <label className="btn-outline text-[11px] py-1.5 px-2.5 cursor-pointer flex items-center gap-1 shrink-0">
                          {uploadingKey === `${cat.id}:${org.id}` ? (
                            <Loader2 size={12} className="animate-spin" />
                          ) : (
                            <ImageIcon size={12} />
                          )}
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            className="hidden"
                            onChange={(e) =>
                              handleOrgLogoUpload(cat.id, org.id, e.target.files?.[0])
                            }
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Industry-Guided Capstone Projects */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex-1 min-w-[220px]">
            <label className="text-xs font-semibold text-white/70 block mb-1.5">
              Capstone Group Title
            </label>
            <input
              type="text"
              value={content.capstoneTitle || ""}
              onChange={(e) => onChange({ ...content, capstoneTitle: e.target.value })}
              className="input-site text-sm font-bold"
            />
          </div>

          <div className="flex items-center gap-2 pt-5">
            <button
              type="button"
              onClick={() => onChange({ ...content, capstoneHidden: !content.capstoneHidden })}
              className="btn-outline text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              {content.capstoneHidden ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{content.capstoneHidden ? "Restore Group" : "Hide Group"}</span>
            </button>
            <button
              type="button"
              onClick={addCapstoneArea}
              className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"
            >
              <Plus size={13} />
              <span>Add Area</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {capstoneAreas.map((area, idx) => (
            <div
              key={area.id}
              className={`p-3.5 rounded-xl border space-y-2.5 ${
                area.isHidden
                  ? "bg-white/[0.01] border-white/5 opacity-60"
                  : "bg-white/[0.03] border-white/10"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white truncate">
                  #{idx + 1} · {area.title}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveCapstone(idx, -1)}
                    disabled={idx === 0}
                    className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCapstone(idx, 1)}
                    disabled={idx === capstoneAreas.length - 1}
                    className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30"
                  >
                    <ArrowDown size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateCapstoneAreas(
                        capstoneAreas.map((a) =>
                          a.id === area.id ? { ...a, isHidden: !a.isHidden } : a
                        )
                      )
                    }
                    className="p-1 rounded text-white/60 hover:text-white hover:bg-white/10"
                  >
                    {area.isHidden ? <EyeOff size={12} /> : <Eye size={12} />}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateCapstoneAreas(capstoneAreas.filter((a) => a.id !== area.id))
                    }
                    className="p-1 rounded text-red-400 hover:bg-red-500/15"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={area.title}
                  onChange={(e) =>
                    updateCapstoneAreas(
                      capstoneAreas.map((a) =>
                        a.id === area.id ? { ...a, title: e.target.value } : a
                      )
                    )
                  }
                  placeholder="Area Title"
                  className="input-site text-xs py-1.5 col-span-2"
                />
                <select
                  value={area.icon || "TrendingUp"}
                  onChange={(e) =>
                    updateCapstoneAreas(
                      capstoneAreas.map((a) =>
                        a.id === area.id ? { ...a, icon: e.target.value } : a
                      )
                    )
                  }
                  className="input-site text-xs py-1.5"
                >
                  {CAPSTONE_ICONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={area.description || ""}
                onChange={(e) =>
                  updateCapstoneAreas(
                    capstoneAreas.map((a) =>
                      a.id === area.id ? { ...a, description: e.target.value } : a
                    )
                  )
                }
                placeholder="Optional description"
                className="input-site text-xs py-1.5"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Moon, Sun, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Website Themes — Admin Suite",
};

export default function AdminSettingsPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Website Appearance &amp; Dual Themes
        </h1>
        <p className="text-sm text-white/50 mt-1">
          CBS CUSAT now uses a streamlined, high-contrast dual theme system.
        </p>
      </div>

      <div className="glass-card p-8 border-white/10 rounded-2xl space-y-6">
        <div className="flex items-center gap-3 text-emerald-400 font-semibold text-sm">
          <CheckCircle2 size={18} />
          <span>Streamlined Dual Theme System Active</span>
        </div>

        <p className="text-sm text-white/70 leading-relaxed">
          To ensure maximum contrast, crystal-clear readability, and zero configuration conflicts, theme management is now unified into two dedicated high-contrast themes:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-5 rounded-xl bg-white/[0.04] border border-white/8 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Sun size={18} />
              <span>Light Theme</span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Clean white surfaces, deep blue (#07518A) navigation accents, and crisp charcoal text for daytime readability.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white/[0.04] border border-white/8 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-sm">
              <Moon size={18} />
              <span>Dark Theme</span>
            </div>
            <p className="text-xs text-white/60 leading-relaxed">
              Elevated slate surfaces (#1E293B), sky blue (#38BDF8) accents, and bright off-white text for night reading.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-white/8 flex items-center gap-4">
          <Link href="/admin/builder" className="btn-primary text-xs py-2.5 px-4 inline-flex items-center gap-2">
            <Layers size={14} /> Open Website Builder
          </Link>
          <Link href="/" target="_blank" className="btn-outline text-xs py-2.5 px-4">
            View Live Website
          </Link>
        </div>
      </div>
    </div>
  );
}

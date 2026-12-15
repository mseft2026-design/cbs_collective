import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, ExternalLink, Shield } from "lucide-react";
import { getSectionContent } from "@/lib/cms";
import type { FooterLinkItem } from "@/types/cms";

const DEFAULT_EXPLORE_LINKS: FooterLinkItem[] = [
  { id: "f-home", label: "Home", href: "/", visible: true, order: 1 },
  { id: "f-about", label: "About Centre (Dossier)", href: "/about", visible: true, order: 2 },
  { id: "f-cusat", label: "About CUSAT & Rankings", href: "/#cusat", visible: true, order: 3 },
  { id: "f-batch", label: "Our Batch (26 Students)", href: "/#our-batch", visible: true, order: 4 },
];

export async function Footer() {
  const footer = await getSectionContent("footer");
  const year = footer.copyrightYear || new Date().getFullYear();
  const logoUrl = footer.logoUrl || "/images/cbs-logo.png";
  const brandTitle = footer.brandTitle || "CBS CUSAT";
  const brandSubtitle = footer.brandSubtitle ?? "Academic Batch 2026–2028";
  const description =
    footer.description ??
    "Centre for Budget Studies, Cochin University of Science and Technology (CUSAT). Dedicated to public finance governance, fiscal federalism, state budget analysis, and fostering evidence-based economic research.";
  const exploreHeading = footer.exploreHeading || "Explore Sections";
  const exploreLinks = (footer.exploreLinks?.length ? footer.exploreLinks : DEFAULT_EXPLORE_LINKS)
    .filter((l) => l.visible !== false)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const portalsHeading = footer.portalsHeading || "Academic & University Portals";

  return (
    <footer
      className="bg-[var(--site-bg-alt)] border-t border-[var(--site-border)] text-[var(--site-text)] relative z-10"
      role="contentinfo"
    >
      {/* Accent hairline */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[var(--site-accent)] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* ── Brand & Identity (Cols 1-5) ─────────────────────────── */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
                <Image
                  src={logoUrl}
                  alt={`${brandTitle} Logo`}
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-[var(--site-text)] leading-tight tracking-tight">
                  {brandTitle}
                </h3>
                {brandSubtitle && (
                  <p className="text-[11px] text-[var(--site-accent)] font-semibold tracking-widest uppercase mt-0.5">
                    {brandSubtitle}
                  </p>
                )}
              </div>
            </div>

            {description && (
              <p className="text-sm text-[var(--site-text-muted)] leading-relaxed max-w-md pt-1">
                {description}
              </p>
            )}

            <div className="space-y-2 pt-2 text-xs text-[var(--site-text-muted)]">
              {footer.address && (
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 text-[var(--site-accent)] shrink-0" />
                  <span>{footer.address}</span>
                </div>
              )}
              {footer.email && (
                <div className="flex items-center gap-2.5">
                  <Mail size={15} className="text-[var(--site-accent)] shrink-0" />
                  <a href={`mailto:${footer.email}`} className="hover:text-[var(--site-accent)] transition-colors">
                    {footer.email}
                  </a>
                </div>
              )}
              {footer.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone size={15} className="text-[var(--site-accent)] shrink-0" />
                  <span>{footer.phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* ── Quick Navigation (Cols 6-8) ─────────────────────────── */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--site-accent)] mb-4">
              {exploreHeading}
            </h4>
            <ul className="space-y-2.5 text-xs">
              {exploreLinks.map((link) => (
                <li key={link.id || link.label}>
                  <Link
                    href={link.href}
                    className="text-[var(--site-text-muted)] hover:text-[var(--site-accent)] transition-colors block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Academic & University Portals (Cols 9-12) ───────────── */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--site-accent)] mb-4">
              {portalsHeading}
            </h4>
            <ul className="space-y-3 text-xs">
              {footer.cbsWebsiteVisible !== false && (
                <li>
                  <a
                    href={footer.cbsWebsiteUrl || "https://cbs.cusat.ac.in/"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--site-text)] hover:text-[var(--site-accent)] transition-colors flex items-center gap-1.5 group font-semibold"
                  >
                    <span>{footer.cbsWebsiteLabel || "Official Website — Centre for Budget Studies"}</span>
                    <ExternalLink size={12} className="text-[var(--site-accent)] group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </li>
              )}
              {footer.cusatPortalVisible !== false && (
                <li>
                  <a
                    href={footer.cusatPortalUrl || "https://cusat.ac.in"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--site-text-muted)] hover:text-[var(--site-accent)] transition-colors flex items-center gap-1.5 group"
                  >
                    <span>{footer.cusatPortalLabel || "CUSAT Official University Portal"}</span>
                    <ExternalLink size={12} className="text-[var(--site-text-subtle)] group-hover:text-[var(--site-accent)]" />
                  </a>
                </li>
              )}
              {footer.programmeCardVisible !== false && (
                <li className="pt-2">
                  <div className="p-3.5 rounded-xl bg-[var(--site-surface)] border border-[var(--site-border)] text-[var(--site-text-muted)] text-[11px] leading-relaxed shadow-xs">
                    <span className="font-semibold text-[var(--site-text)] block mb-0.5">
                      {footer.programmeCardTitle || "M.Sc. Budget Studies (Flagship Programme)"}
                    </span>
                    {footer.programmeCardDescription ||
                      "Advanced training in quantitative analysis, econometrics and financial technology at CBS, CUSAT."}
                  </div>
                </li>
              )}
              {footer.adminLinkVisible !== false && (
                <li className="pt-2">
                  <Link
                    href="/admin"
                    prefetch={false}
                    className="text-[var(--site-text-subtle)] hover:text-[var(--site-accent)] transition-colors inline-flex items-center gap-1.5 text-xs"
                  >
                    <Shield size={13} />
                    <span>{footer.adminLinkLabel || "Administrator Secure Suite"}</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* ── Bottom Bar ────────────────────────────────────────────── */}
        <div className="mt-14 pt-8 border-t border-[var(--site-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--site-text-subtle)]">
          <p>
            &copy; {year} {footer.copyrightText || "CBS CUSAT. Centre for Budget Studies, CUSAT. All rights reserved."}
          </p>
          {footer.bottomBadge && (
            <div className="flex items-center gap-4">
              <span className="text-[var(--site-accent)] font-semibold tracking-wider font-mono text-[11px]">
                {footer.bottomBadge}
              </span>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

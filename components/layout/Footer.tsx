import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, ExternalLink, Shield } from "lucide-react";
import { getSectionContent } from "@/lib/cms";

const EXPLORE_LINKS = [
  { id: "f-home", label: "Home", href: "/" },
  { id: "f-about", label: "About CBS", href: "/about" },
  { id: "f-cusat", label: "About CUSAT", href: "/#cusat" },
  { id: "f-programme", label: "Programme", href: "/#programme" },
  { id: "f-skills", label: "Skills", href: "/#technical-skills" },
  { id: "f-internships", label: "Internships", href: "/#internship-experience" },
  { id: "f-faculty", label: "Faculty", href: "/#faculty" },
  { id: "f-students", label: "Students", href: "/#our-batch" },
];

export async function Footer() {
  const footer = await getSectionContent("footer");
  const logoUrl = footer.logoUrl || "/images/cbs-logo.png";
  const brandTitle = footer.brandTitle || "CBS CUSAT";
  const email = footer.email || "cbs@cusat.ac.in";

  return (
    <footer
      className="bg-[var(--surface)] border-t border-[var(--border)] text-[var(--text)]"
      role="contentinfo"
    >
      <div className="container-site py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
          {/* Identity & Contact */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src={logoUrl}
                alt=""
                width={36}
                height={36}
                sizes="36px"
                className="w-9 h-9 object-contain"
                loading="lazy"
              />
              <div>
                <h3 className="font-semibold text-base text-[var(--ink)] leading-tight">
                  {brandTitle}
                </h3>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  Academic Batch 2026–2028
                </p>
              </div>
            </div>

            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Centre for Budget Studies, Cochin University of Science and Technology (CUSAT). Our student community for M.Sc. Econometrics and Financial Technology.
            </p>

            <div className="space-y-2 pt-1 text-xs text-[var(--muted)]">
              {footer.address && (
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 text-[var(--ink)] shrink-0" aria-hidden />
                  <span>{footer.address}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[var(--ink)] shrink-0" aria-hidden />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-[var(--ink)] underline underline-offset-2"
                >
                  {email}
                </a>
              </div>
              {footer.phone && (
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-[var(--ink)] shrink-0" aria-hidden />
                  <span>{footer.phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink)] mb-4">
              Sections
            </h4>
            <ul className="space-y-2 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programme & University Links */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--ink)] mb-4">
              Programme &amp; University
            </h4>

            <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
              <div className="text-sm font-semibold text-[var(--ink)]">
                M.Sc. Econometrics and Financial Technology
              </div>
              <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
                Two-year postgraduate programme at the Centre for Budget Studies, CUSAT.
              </p>
            </div>

            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={footer.cbsWebsiteUrl || "https://cbs.cusat.ac.in/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  <span>Centre for Budget Studies Website</span>
                  <ExternalLink size={12} aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={footer.cusatPortalUrl || "https://cusat.ac.in"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  <span>CUSAT University Portal</span>
                  <ExternalLink size={12} aria-hidden />
                </a>
              </li>
              {footer.adminLinkVisible !== false && (
                <li className="pt-2 border-t border-[var(--border)]">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    <Shield size={13} aria-hidden />
                    <span>Admin Portal</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Governance & Privacy Line */}
        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--muted)]">
          <div className="space-y-1">
            <p>
              Maintained by CBS Academic Batch 2026–2028 · Contact:{" "}
              <a href={`mailto:${email}`} className="underline underline-offset-2 hover:text-[var(--ink)]">
                {email}
              </a>{" "}
              · Last updated: December 2026
            </p>
            <p>
              Privacy note: Student profiles and CVs are published with student consent for academic and recruitment review.
            </p>
          </div>
          <p className="shrink-0">&copy; {footer.copyrightYear || "2026"} CBS CUSAT</p>
        </div>
      </div>
    </footer>
  );
}

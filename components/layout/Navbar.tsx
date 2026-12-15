"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Shield, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASINGS, SPRINGS } from "@/lib/motion";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import type { HeaderContent, HeaderNavLink } from "@/types/cms";

const DEFAULT_NAV_LINKS: HeaderNavLink[] = [
  { id: "nav-home", label: "Home", href: "/", sectionId: "", visible: true, order: 1 },
  { id: "nav-about", label: "About CBS", href: "/about", sectionId: "about", visible: true, order: 2 },
  { id: "nav-cusat", label: "About CUSAT", href: "/#cusat", sectionId: "cusat", visible: true, order: 3 },
  { id: "nav-programme", label: "Programme", href: "/#programme", sectionId: "programme", visible: true, order: 4 },
  { id: "nav-skills", label: "Technical Skills", href: "/#technical-skills", sectionId: "technical-skills", visible: true, order: 5 },
  { id: "nav-internships", label: "Internship Experience", href: "/#internship-experience", sectionId: "internship-experience", visible: true, order: 6 },
  { id: "nav-faculty", label: "Faculty & Leadership", href: "/#faculty", sectionId: "faculty", visible: true, order: 7 },
  { id: "nav-batch", label: "Our Batch", href: "/#our-batch", sectionId: "our-batch", visible: true, order: 8 },
];

// Mobile menu overlay variants
const overlayVariants = {
  hidden: { opacity: 0, clipPath: "inset(0% 0% 100% 0%)" },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.42, ease: EASINGS.expo },
  },
  exit: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0.3, ease: EASINGS.smoothOut },
  },
};

// Staggered mobile nav items
const mobileItemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASINGS.smoothOut } },
  exit: { opacity: 0, x: -10, transition: { duration: 0.15 } },
};

const mobileContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
  exit: { transition: { staggerChildren: 0.02 } },
};

export function Navbar({ header }: { header?: HeaderContent }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const logoUrl = header?.logoUrl || "/images/cbs-logo.png";
  const brandTitle = header?.brandTitle || "CBS CUSAT";
  const brandSubtitle = header?.brandSubtitle || "Academic Batch 2026–2028 · CUSAT";
  const navLinks = (header?.navLinks?.length ? header.navLinks : DEFAULT_NAV_LINKS)
    .filter((l) => l.visible !== false)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const ctaText = header?.ctaText || "Meet Students";
  const ctaUrl = header?.ctaUrl || "/#our-batch";
  const ctaVisible = header?.ctaVisible !== false;
  const showAdminLink = header?.showAdminLink !== false;

  // Scroll detection: header morph + progress bar
  useEffect(() => {
    function handleScroll() {
      const sy = window.scrollY;
      setScrolled(sy > 20);
      if (sy < 200 && pathname === "/") {
        setActiveSection("");
      }
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? sy / docH : 0);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Section tracking via IntersectionObserver
  useEffect(() => {
    if (pathname !== "/") return;
    const sectionIds = [
      "hero",
      "stats",
      "about-centre",
      "cusat",
      "programme",
      "technical-skills",
      "internship-experience",
      "vision-mission",
      "milestones",
      "faculty",
      "our-batch",
    ];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(id);
          });
        },
        { rootMargin: "-25% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, [pathname]);

  // Initial hash scroll handling
  useEffect(() => {
    if (pathname === "/" && typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.replace("#", "");
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveSection(id);
        }
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Close drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Smooth scroll helper
  const scrollToSection = (targetId: string) => {
    setMobileMenuOpen(false);

    if (pathname === "/") {
      if (!targetId || targetId === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.pushState(null, "", "/");
        setActiveSection("");
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", `/#${targetId}`);
        setActiveSection(targetId);
      }
    } else {
      window.location.href = targetId ? `/#${targetId}` : "/";
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[var(--site-header-bg)] backdrop-blur-2xl border-b border-[var(--site-header-border)] shadow-md py-2.5"
          : "bg-[var(--site-header-bg)]/80 backdrop-blur-md border-b border-[var(--site-border)] py-4"
      )}
    >
      {/* Scroll-progress hairline */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[var(--site-accent)] via-[var(--site-highlight)] to-[var(--site-accent)] origin-left"
        style={{ scaleX: scrollProgress, transformOrigin: "left" }}
        transition={{ duration: 0.05 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* ── LEFT: CBS Identity ─────────────────────────────────── */}
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollToSection("");
              }
            }}
            className="flex items-center gap-3 group shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--site-accent)]"
            aria-label="CBS CUSAT Homepage"
          >
            <motion.div
              className="relative w-10 h-10 shrink-0 flex items-center justify-center"
              whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
              transition={SPRINGS.card}
            >
              <Image
                src={logoUrl}
                alt={`${brandTitle} Logo`}
                width={40}
                height={40}
                className="w-full h-full object-contain"
                priority
              />
            </motion.div>

            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg text-[var(--site-text)] tracking-tight leading-none group-hover:text-[var(--site-accent)] transition-colors duration-300">
                {brandTitle}
              </span>
              {brandSubtitle && (
                <span className="text-[10px] sm:text-[11px] font-semibold text-[var(--site-accent)] tracking-widest uppercase mt-1 leading-none">
                  {brandSubtitle}
                </span>
              )}
            </div>
          </Link>

          {/* ── CENTRE: Desktop Navigation with Gliding Active Pill ─────── */}
          <nav
            aria-label="Main Navigation"
            className="hidden xl:flex items-center space-x-0.5 bg-[var(--site-surface)] p-1 rounded-xl border border-[var(--site-border)]"
          >
            {navLinks.map((link) => {
              const isHome = link.href === "/";
              const isAbout = link.href === "/about";
              const isCurrent = isAbout
                ? pathname === "/about"
                : isHome
                ? pathname === "/" && !activeSection
                : pathname === "/" && activeSection === link.sectionId;

              return (
                <Link
                  key={link.id || link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith("/#") && pathname === "/") {
                      e.preventDefault();
                      scrollToSection(link.sectionId);
                    } else if (isHome && pathname === "/") {
                      e.preventDefault();
                      scrollToSection("");
                    }
                  }}
                  className={cn(
                    "relative px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[var(--site-accent)]",
                    isCurrent
                      ? "text-[var(--site-text)]"
                      : "text-[var(--site-text-muted)] hover:text-[var(--site-text)]"
                  )}
                >
                  {/* Gliding active pill */}
                  {isCurrent && (
                    <motion.div
                      layoutId="navPill"
                      className="absolute inset-0 bg-[var(--site-surface-hover)] rounded-lg border border-[var(--site-border)] -z-10 shadow-xs"
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    />
                  )}
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* ── RIGHT: Desktop CTAs + Theme Switcher ──────────────── */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Functional Theme Switcher Toggle */}
            <ThemeToggle />

            {ctaVisible && (
              <Link
                href={ctaUrl}
                onClick={(e) => {
                  if (ctaUrl.startsWith("/#") && pathname === "/") {
                    e.preventDefault();
                    scrollToSection(ctaUrl.replace("/#", ""));
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[var(--site-btn-primary-text)] bg-[var(--site-btn-primary-bg)] hover:opacity-90 transition-opacity duration-200"
              >
                <span>{ctaText}</span>
                <ArrowUpRight size={13} className="stroke-[2.5]" />
              </Link>
            )}

            {showAdminLink && (
              <Link
                href="/admin"
                prefetch={false}
                className="p-2.5 rounded-lg text-[var(--site-text-muted)] hover:text-[var(--site-accent)] hover:bg-[var(--site-surface-hover)] transition-colors border border-[var(--site-border)]"
                title="Administrator Console"
                aria-label="Administrator Console"
              >
                <Shield size={16} />
              </Link>
            )}
          </div>

          {/* ── MOBILE: Theme Switcher & Hamburger ───────────────── */}
          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            {ctaVisible && (
              <Link
                href={ctaUrl}
                onClick={(e) => {
                  if (ctaUrl.startsWith("/#") && pathname === "/") {
                    e.preventDefault();
                    scrollToSection(ctaUrl.replace("/#", ""));
                  }
                }}
                className="text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-md text-[var(--site-btn-primary-text)] bg-[var(--site-btn-primary-bg)]"
              >
                {ctaText}
              </Link>
            )}
            <motion.button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[var(--site-text)] hover:bg-[var(--site-surface-hover)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--site-accent)] border border-[var(--site-border)]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle menu"
              whileTap={{ scale: 0.9 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* ── MOBILE: Clip-path animated drawer ──────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="xl:hidden fixed inset-x-0 top-[calc(100%)] max-h-[calc(100vh-60px)] overflow-y-auto no-scrollbar bg-[var(--site-header-bg)] backdrop-blur-2xl border-b border-[var(--site-border)] shadow-2xl"
            id="mobile-nav"
          >
            <motion.div
              className="p-6 space-y-4 pb-8"
              variants={mobileContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Theme Mode Toggle in Drawer */}
              <motion.div
                variants={mobileItemVariants}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--site-surface)] border border-[var(--site-border)]"
              >
                <div>
                  <div className="text-xs font-bold text-[var(--site-text)]">Appearance</div>
                  <div className="text-[11px] text-[var(--site-text-muted)]">Switch between Light &amp; Dark theme</div>
                </div>
                <ThemeToggle showLabel />
              </motion.div>

              {/* Primary Pages */}
              <div className="space-y-1">
                <div className="px-3 pb-1 text-[10px] uppercase font-bold tracking-wider text-[var(--site-text-muted)]">
                  Navigation
                </div>
                {navLinks.map((link, idx) => {
                  const isHome = link.href === "/";
                  const isAbout = link.href === "/about";
                  const isCurrent = isAbout
                    ? pathname === "/about"
                    : isHome
                    ? pathname === "/" && !activeSection
                    : pathname === "/" && activeSection === link.sectionId;

                  return (
                    <motion.div key={link.id || link.href} variants={mobileItemVariants}>
                      <Link
                        href={link.href}
                        onClick={(e) => {
                          if (link.href.startsWith("/#") && pathname === "/") {
                            e.preventDefault();
                            scrollToSection(link.sectionId);
                          } else if (isHome && pathname === "/") {
                            e.preventDefault();
                            scrollToSection("");
                          } else {
                            setMobileMenuOpen(false);
                          }
                        }}
                        className={cn(
                          "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                          isCurrent
                            ? "text-[var(--site-accent)] bg-[var(--site-surface-hover)] border border-[var(--site-border)]"
                            : "text-[var(--site-text-muted)] hover:text-[var(--site-text)] hover:bg-[var(--site-surface)]"
                        )}
                      >
                        <span>{link.label}</span>
                        <span className="text-[var(--site-text-subtle)] text-xs font-mono">0{idx + 1}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <motion.div
                variants={mobileItemVariants}
                className="pt-4 border-t border-[var(--site-border)] flex flex-col gap-2.5"
              >
                {ctaVisible && (
                  <Link
                    href={ctaUrl}
                    onClick={(e) => {
                      if (ctaUrl.startsWith("/#") && pathname === "/") {
                        e.preventDefault();
                        scrollToSection(ctaUrl.replace("/#", ""));
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[var(--site-btn-primary-text)] bg-[var(--site-btn-primary-bg)]"
                  >
                    <span>{ctaText}</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}

                {showAdminLink && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[var(--site-text-muted)] hover:text-[var(--site-text)] py-2.5 rounded-xl hover:bg-[var(--site-surface)] transition-colors border border-[var(--site-border)]"
                  >
                    <Shield size={14} />
                    <span>Admin Dashboard Portal</span>
                  </Link>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

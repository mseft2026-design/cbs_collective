"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { Menu, X, Shield } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import type { HeaderContent, HeaderNavLink } from "@/types/cms";

const DEFAULT_NAV_LINKS: HeaderNavLink[] = [
  { id: "nav-home", label: "Home", href: "/", sectionId: "", visible: true, order: 1 },
  { id: "nav-about", label: "About CBS", href: "/about", sectionId: "about", visible: true, order: 2 },
  { id: "nav-cusat", label: "About CUSAT", href: "/#cusat", sectionId: "cusat", visible: true, order: 3 },
  { id: "nav-programme", label: "Programme", href: "/#programme", sectionId: "programme", visible: true, order: 4 },
  { id: "nav-skills", label: "Skills", href: "/#technical-skills", sectionId: "technical-skills", visible: true, order: 5 },
  { id: "nav-internships", label: "Internships", href: "/#internship-experience", sectionId: "internship-experience", visible: true, order: 6 },
  { id: "nav-faculty", label: "Faculty", href: "/#faculty", sectionId: "faculty", visible: true, order: 7 },
  { id: "nav-students", label: "Students", href: "/#our-batch", sectionId: "our-batch", visible: true, order: 8 },
];

const SCROLL_SPY_IDS = [
  "cusat",
  "programme",
  "technical-skills",
  "internship-experience",
  "faculty",
  "our-batch",
] as const;

export function Navbar({ header }: { header?: HeaderContent }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const isClickScrollingRef = useRef(false);
  const scrollLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const logoUrl = header?.logoUrl || "/images/cbs-logo.png";
  const brandTitle = header?.brandTitle || "CBS CUSAT";
  const navLinks = DEFAULT_NAV_LINKS;
  const ctaText = "Meet the students";
  const ctaUrl = "/#our-batch";
  const showAdminLink = header?.showAdminLink !== false;

  const lockScrollSpyBriefly = useCallback(() => {
    isClickScrollingRef.current = true;
    if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
    scrollLockTimerRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 850);
  }, []);

  // Scroll-position based spy against actual <section> bounds (never 0px anchor divs)
  useEffect(() => {
    if (pathname !== "/") return;

    let rafId = 0;

    const updateActiveFromScroll = () => {
      if (isClickScrollingRef.current) return;

      if (window.scrollY < 140) {
        setActiveSection((prev) => (prev === "" ? prev : ""));
        return;
      }

      // Trigger line sits just below the 64px sticky header
      const triggerY = 160;
      let current = "";

      for (const id of SCROLL_SPY_IDS) {
        const anchor = document.getElementById(id);
        const sectionEl = anchor?.closest("section") || anchor;
        if (!sectionEl) continue;
        const rect = sectionEl.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveFromScroll();
      });
    };

    const handleScrollEnd = () => {
      isClickScrollingRef.current = false;
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
      updateActiveFromScroll();
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollLockTimerRef.current) clearTimeout(scrollLockTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
    };
  }, [pathname]);

  // Smooth scroll to section on initial hash load (e.g. from /about -> /#cusat)
  useEffect(() => {
    if (pathname !== "/" || typeof window === "undefined" || !window.location.hash) return;
    const targetId = window.location.hash.replace("#", "");
    if (!targetId) return;

    const timer = setTimeout(() => {
      const anchor = document.getElementById(targetId);
      const sectionEl = anchor?.closest("section") || anchor;
      if (sectionEl) {
        lockScrollSpyBriefly();
        setActiveSection(targetId);
        const targetY = Math.max(0, sectionEl.getBoundingClientRect().top + window.scrollY - 76);
        window.scrollTo({ top: targetY, behavior: shouldReduceMotion ? "auto" : "smooth" });
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [pathname, lockScrollSpyBriefly, shouldReduceMotion]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const scrollToSection = (targetId: string) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      lockScrollSpyBriefly();
      if (!targetId || targetId === "hero") {
        setActiveSection("");
        window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
        window.history.pushState(null, "", "/");
        return;
      }
      const anchor = document.getElementById(targetId);
      const sectionEl = anchor?.closest("section") || anchor;
      if (sectionEl) {
        setActiveSection(targetId);
        const targetY = Math.max(0, sectionEl.getBoundingClientRect().top + window.scrollY - 76);
        window.scrollTo({ top: targetY, behavior: shouldReduceMotion ? "auto" : "smooth" });
        window.history.pushState(null, "", `/#${targetId}`);
      }
    } else {
      window.location.href = targetId ? `/#${targetId}` : "/";
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--surface)]/95 backdrop-blur-md border-b border-[var(--border)] transition-colors duration-200">
      <div className="container-site">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                scrollToSection("");
              }
            }}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <Image
              src={logoUrl}
              alt=""
              width={36}
              height={36}
              sizes="36px"
              className="w-9 h-9 object-contain transition-transform duration-200 group-hover:scale-105"
              loading="lazy"
            />
            <span className="font-semibold text-base text-[var(--ink)] tracking-tight">
              {brandTitle}
            </span>
          </Link>

          <nav aria-label="Main Navigation" className="relative z-0 hidden xl:flex items-center gap-0.5">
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
                  key={link.id}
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
                    "relative px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-150",
                    isCurrent
                      ? "text-[var(--ink)] font-semibold"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  )}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32, mass: 0.8 }
                      }
                      className="absolute inset-0 rounded-md bg-[var(--bg)] border border-[var(--border)] z-0 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <ThemeToggle />

            <Link
              href={ctaUrl}
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  scrollToSection("our-batch");
                }
              }}
              className="btn-primary text-xs py-2 px-3.5 whitespace-nowrap"
            >
              {ctaText}
            </Link>

            {showAdminLink && (
              <Link
                href="/admin"
                className="btn-outline text-xs py-2 px-3 whitespace-nowrap"
                aria-label="Admin Portal"
              >
                <Shield size={13} aria-hidden />
                <span>Admin</span>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--bg)]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth scroll progress indicator */}
      {!shouldReduceMotion && (
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)] origin-left pointer-events-none"
          style={{ scaleX }}
          aria-hidden="true"
        />
      )}

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]"
          >
            <nav aria-label="Mobile Navigation" className="container-site py-4 flex flex-col gap-1">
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
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith("/#") && pathname === "/") {
                        e.preventDefault();
                        scrollToSection(link.sectionId);
                      } else if (link.href === "/" && pathname === "/") {
                        e.preventDefault();
                        scrollToSection("");
                      } else {
                        setMobileMenuOpen(false);
                      }
                    }}
                    className={cn(
                      "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                      isCurrent
                        ? "bg-[var(--bg)] text-[var(--ink)] font-semibold border border-[var(--border)]"
                        : "text-[var(--text)] hover:bg-[var(--bg)]"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[var(--border)] flex flex-col gap-2">
                <Link
                  href={ctaUrl}
                  onClick={(e) => {
                    if (pathname === "/") {
                      e.preventDefault();
                      scrollToSection("our-batch");
                    } else {
                      setMobileMenuOpen(false);
                    }
                  }}
                  className="btn-primary w-full text-center"
                >
                  {ctaText}
                </Link>
                {showAdminLink && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-outline w-full text-center"
                  >
                    <Shield size={14} aria-hidden />
                    <span>Admin Portal</span>
                  </Link>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
